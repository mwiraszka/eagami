import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  ElementRef,
  afterRenderEffect,
  computed,
  inject,
  input,
  output,
  signal,
  untracked,
} from '@angular/core';

import { EagamiI18nService } from '../i18n/i18n.service';
import { scrollParent, scrollView } from '../scroll-parent';
import { type EaSize } from '../sizes';
import { uniqueId } from '../unique-id';

/** Visual size of the table of contents. */
export type TableOfContentsSize = EaSize;

/** A heading listed, with those of the sections inside its own. */
interface TocEntry {
  id: string;
  label: string;
  level: number;
  href: string;
  children: TocEntry[];
}

interface TocHeading {
  element: HTMLElement;
  id: string;
  label: string;
  level: number;
}

// How far below the top of the view a heading counts as reached, in px
const REACHED = 16;

// What the user does to scroll, as opposed to the scrolling a click on a link starts
const SCROLL_GESTURES = ['wheel', 'touchmove', 'keydown', 'pointerdown'];

function sameHeadings(a: readonly TocHeading[], b: readonly TocHeading[]): boolean {
  return (
    a.length === b.length &&
    a.every(
      (heading, i) =>
        heading.element === b[i].element &&
        heading.id === b[i].id &&
        heading.label === b[i].label &&
        heading.level === b[i].level,
    )
  );
}

/**
 * Lists the headings of a page or an article as links, nested by level, and marks the
 * one whose section is in view. A link scrolls to its heading and moves focus there, and
 * leaves its address in the browser's address bar. Headings are read from `target` once
 * it renders and kept up with as they change; those without an `id` are given one.
 */
@Component({
  selector: 'ea-table-of-contents',
  imports: [NgTemplateOutlet],
  templateUrl: './table-of-contents.component.html',
  styleUrl: './table-of-contents.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // The name belongs on the inner nav that forwards it, not on the host element
  host: {
    '[attr.aria-label]': 'null',
    '[attr.aria-labelledby]': 'null',
  },
})
export class TableOfContentsComponent {
  private readonly document = inject(DOCUMENT);
  private readonly i18n = inject(EagamiI18nService);

  /** The element holding the headings; the page's `main` by default. */
  readonly target = input<HTMLElement | ElementRef<HTMLElement> | undefined>(undefined);
  /** Highest heading level listed, 2 for `h2`. */
  readonly minLevel = input<number>(2);
  /** Lowest heading level listed, 3 for `h3`. */
  readonly maxLevel = input<number>(3);
  /** Height in px of what covers the top of the view, such as a sticky header, for headings to stop below. */
  readonly offset = input<number>(0);
  readonly size = input<TableOfContentsSize>('md');
  /** Title shown above the links, falling back to the active locale's translation; an empty string shows none. */
  readonly heading = input<string | undefined>(undefined);
  /** Accessible name of the navigation, in place of its title. */
  readonly ariaLabel = input<string | undefined>(undefined, { alias: 'aria-label' });
  /** Space-separated ids of the elements whose text names the navigation. */
  readonly ariaLabelledby = input<string | undefined>(undefined, {
    alias: 'aria-labelledby',
  });

  /** Fires with the `id` of the heading whose section comes into view, or `null` above the first. */
  readonly activeChange = output<string | null>();

  protected readonly headingId = uniqueId('ea-table-of-contents');
  protected readonly title = computed(
    () => this.heading() ?? this.i18n.messages().tableOfContents.heading,
  );
  protected readonly labelledBy = computed(
    () =>
      this.ariaLabelledby() ||
      (!this.ariaLabel() && this.title() ? this.headingId : null),
  );
  protected readonly navLabel = computed(() =>
    this.labelledBy()
      ? null
      : this.ariaLabel() || this.i18n.messages().tableOfContents.heading,
  );

  private readonly headings = signal<readonly TocHeading[]>([], { equal: sameHeadings });
  protected readonly activeId = signal<string | null>(null);

  // The heading a click went to, marked until the user scrolls on: one near the end of
  // the page may never get as far as the top
  private chosenId: string | null = null;

  protected readonly entries = computed<TocEntry[]>(() => {
    const { pathname, search } = this.document.location;
    const roots: TocEntry[] = [];
    const open: TocEntry[] = [];
    for (const { id, label, level } of this.headings()) {
      // In full, as a bare fragment is taken from the page's `<base>`
      const href = `${pathname}${search}#${encodeURIComponent(id)}`;
      const entry: TocEntry = { id, label, level, href, children: [] };
      while (open.length > 0 && open[open.length - 1].level >= level) {
        open.pop();
      }
      (open.at(-1)?.children ?? roots).push(entry);
      open.push(entry);
    }
    return roots;
  });

  constructor() {
    afterRenderEffect(onCleanup => {
      const root = this.root();
      if (!root) {
        return;
      }
      this.minLevel();
      this.maxLevel();
      this.offset();
      untracked(() => this.collect(root));

      let frame = 0;
      const refresh = (): void => {
        frame ||= requestAnimationFrame(() => {
          frame = 0;
          this.collect(root);
        });
      };
      const listeners = new AbortController();
      const { signal } = listeners;
      const release = (): void => void (this.chosenId = null);
      this.document.addEventListener('scroll', refresh, {
        signal,
        capture: true,
        passive: true,
      });
      this.document.defaultView?.addEventListener('resize', refresh, { signal });
      SCROLL_GESTURES.forEach(gesture =>
        this.document.addEventListener(gesture, release, {
          signal,
          capture: true,
          passive: true,
        }),
      );
      const observer = new MutationObserver(refresh);
      observer.observe(root, { childList: true, subtree: true, characterData: true });
      onCleanup(() => {
        listeners.abort();
        observer.disconnect();
        cancelAnimationFrame(frame);
      });
    });
  }

  protected goTo(event: MouseEvent, entry: TocEntry): void {
    const modified = event.ctrlKey || event.metaKey || event.shiftKey || event.altKey;
    const heading = this.headings().find(({ id }) => id === entry.id)?.element;
    if (event.button !== 0 || modified || !heading) {
      return;
    }
    event.preventDefault();
    const view = this.document.defaultView;
    // The router keeps its own state there, which a new address must not lose
    view?.history.replaceState(view.history.state, '', entry.href);

    const scroller = scrollParent(heading.parentElement, this.document);
    const calm = view?.matchMedia('(prefers-reduced-motion: reduce)').matches ?? true;
    scroller.scrollTo({
      top:
        scroller.scrollTop +
        heading.getBoundingClientRect().top -
        scrollView(scroller).top -
        this.offset(),
      behavior: calm ? 'instant' : 'smooth',
    });
    // So that Tab and a screen reader carry on from the section
    if (!heading.hasAttribute('tabindex')) {
      heading.setAttribute('tabindex', '-1');
    }
    heading.focus({ preventScroll: true });
    this.chosenId = entry.id;
    this.setActive(entry.id);
  }

  private root(): HTMLElement | null {
    const target = this.target();
    if (target) {
      return target instanceof ElementRef ? target.nativeElement : target;
    }
    return this.document.querySelector('main') ?? this.document.body;
  }

  private collect(root: HTMLElement): void {
    const levels = [1, 2, 3, 4, 5, 6].filter(
      level => level >= this.minLevel() && level <= this.maxLevel(),
    );
    const found =
      levels.length === 0
        ? []
        : Array.from(
            root.querySelectorAll<HTMLElement>(levels.map(level => `h${level}`).join()),
          );
    this.headings.set(
      found
        .map(element => ({
          element,
          label: element.textContent?.trim() ?? '',
          level: Number(element.tagName[1]),
        }))
        .filter(({ element, label }) => label && element.getClientRects().length > 0)
        .map(heading => ({ ...heading, id: this.idOf(heading.element, heading.label) })),
    );
    this.follow(root);
  }

  private idOf(element: HTMLElement, label: string): string {
    if (!element.id) {
      const base =
        label
          .toLowerCase()
          .replace(/[^\p{L}\p{N}\p{M}]+/gu, '-')
          .replace(/^-|-$/g, '') || 'section';
      let id = base;
      for (let n = 2; this.document.getElementById(id); n++) {
        id = `${base}-${n}`;
      }
      element.id = id;
    }
    return element.id;
  }

  // Marks the last heading to have reached the top of the view, or the last of all once
  // there is nothing left to scroll
  private follow(root: HTMLElement): void {
    const headings = this.headings();
    if (this.chosenId !== null && headings.some(({ id }) => id === this.chosenId)) {
      this.setActive(this.chosenId);
      return;
    }
    const scroller = scrollParent(root, this.document);
    const line = scrollView(scroller).top + this.offset() + REACHED;
    const atEnd =
      scroller.scrollTop > 0 &&
      scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 1;
    const reached = atEnd
      ? headings
      : headings.filter(({ element }) => element.getBoundingClientRect().top <= line);
    this.setActive(reached.at(-1)?.id ?? null);
  }

  private setActive(id: string | null): void {
    if (id !== this.activeId()) {
      this.activeId.set(id);
      this.activeChange.emit(id);
    }
  }
}
