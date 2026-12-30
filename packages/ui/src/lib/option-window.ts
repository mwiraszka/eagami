import {
  DOCUMENT,
  DestroyRef,
  type ElementRef,
  Injector,
  type Signal,
  afterNextRender,
  afterRenderEffect,
  computed,
  inject,
  linkedSignal,
  signal,
  untracked,
} from '@angular/core';

import { type SelectOption } from './select-option';
import { type IndexedOption, type RenderedGroup } from './select-option-list';

/** Lists of up to this many options are drawn in full. */
export const WINDOW_THRESHOLD = 100;

/** Rows drawn past each edge of the visible ones. */
const OVERSCAN = 6;

// Stand-ins until the first rows drawn have been measured
const DEFAULT_ROW_HEIGHT = 36;
const DEFAULT_VIEW_HEIGHT = 240;

/** An option to draw, below `gap` px left for the rows skipped before it. */
export interface WindowedOption extends IndexedOption {
  gap: number;
}

/** The part of a group to draw, below `gap` px left for the rows skipped before it. */
export interface WindowedGroup {
  /** The group's position among all of them. */
  key: number;
  label: string | undefined;
  /** The label, unless the heading is among the rows skipped. */
  heading: string | undefined;
  rule: boolean;
  gap: number;
  options: WindowedOption[];
}

interface OptionWindowView {
  groups: WindowedGroup[];
  /** Px left for the rows before the first one drawn. */
  head: number;
  /** Px left for the rows after the last one drawn. */
  tail: number;
}

/** The row the view is placed by, and how far past the row's end the view begins. */
interface Anchor {
  index: number;
  past: number;
  /** Whether it was read from the list, rather than assumed for options just given. */
  placed: boolean;
}

interface OptionWindowConfig {
  groups: Signal<readonly RenderedGroup[]>;
  /** Index of the keyboard-focused option, which is always drawn. */
  focused: Signal<number>;
  open: Signal<boolean>;
  /** The scrolling list. */
  list: Signal<ElementRef<HTMLElement> | undefined>;
  /** The element that takes up `head`, in the list whenever it is windowed. */
  start: Signal<ElementRef<HTMLElement> | undefined>;
  /** DOM id of an option's row. */
  rowId: (index: number) => string;
}

function lastAtMost(offsets: Float64Array, value: number): number {
  let low = 0;
  let high = offsets.length - 1;
  while (low < high) {
    const middle = Math.ceil((low + high) / 2);
    if (offsets[middle] <= value) {
      low = middle;
    } else {
      high = middle - 1;
    }
  }
  return low;
}

function weight({ label, description = '' }: SelectOption): number {
  return Math.max(label.length, description.length * 0.875);
}

/**
 * Draws only the rows of a long select-like list that are in view. Rows can differ in
 * height: each is measured once drawn, and the rest are taken to be as tall as the
 * measured ones like them. A row's height includes the heading or rule above it.
 * Create it in an injection context.
 */
export class OptionWindow {
  private readonly document = inject(DOCUMENT);
  private readonly injector = inject(Injector);

  private readonly viewHeight = signal(DEFAULT_VIEW_HEIGHT);

  // Which rows stand equally tall unless their text wraps
  private readonly kinds = computed(() =>
    this.config.groups().flatMap(({ label, rule, options }) =>
      options.map(({ option }, i) => {
        const lead = i > 0 ? '' : label ? 'heading' : rule ? 'rule' : '';
        return `${option.description ? 'described' : 'plain'} ${lead}`;
      }),
    ),
  );

  readonly count = computed(() => this.kinds().length);
  readonly windowed = computed(() => this.count() > WINDOW_THRESHOLD);

  /** The option with the most text, which holds the list's width as its rows change. */
  readonly widest = computed(() => {
    if (!this.windowed()) {
      return null;
    }
    return this.config
      .groups()
      .flatMap(group => group.options.map(({ option }) => option))
      .reduce((widest, option) => (weight(option) > weight(widest) ? option : widest));
  });

  private readonly kindHeights = signal<ReadonlyMap<string, number>>(new Map());
  private readonly rowHeights = linkedSignal<
    readonly string[],
    ReadonlyMap<number, number>
  >({ source: this.kinds, computation: () => new Map() });

  /** Where each row starts, in px from the first, and after them all where the last ends. */
  private readonly offsets = computed(() => {
    const kinds = this.kinds();
    const kindHeights = this.kindHeights();
    const rowHeights = this.rowHeights();
    const offsets = new Float64Array(kinds.length + 1);
    kinds.forEach((kind, i) => {
      offsets[i + 1] =
        offsets[i] + (rowHeights.get(i) ?? kindHeights.get(kind) ?? DEFAULT_ROW_HEIGHT);
    });
    return offsets;
  });

  private readonly anchor = linkedSignal<readonly string[], Anchor>({
    source: this.kinds,
    computation: () => ({ index: 0, past: -DEFAULT_ROW_HEIGHT, placed: false }),
  });

  // The offsets behind the rows now in the DOM, which measuring them can put out of date
  private drawnOffsets = new Float64Array(1);

  private readonly range = computed(
    () => {
      const count = this.count();
      if (!this.windowed()) {
        return { from: 0, to: count };
      }
      const offsets = this.offsets();
      const { index, past } = this.anchor();
      const top = offsets[index + 1] + past;
      return {
        from: Math.max(0, Math.min(lastAtMost(offsets, top), count - 1) - OVERSCAN),
        to: Math.min(count, lastAtMost(offsets, top + this.viewHeight()) + 1 + OVERSCAN),
      };
    },
    { equal: (a, b) => a.from === b.from && a.to === b.to },
  );

  readonly view = computed<OptionWindowView>(() => {
    const groups = this.config.groups();
    if (!this.windowed()) {
      return {
        groups: groups.map((group, key) => ({
          key,
          label: group.label,
          heading: group.label,
          rule: group.rule,
          gap: 0,
          options: group.options.map(entry => ({ ...entry, gap: 0 })),
        })),
        head: 0,
        tail: 0,
      };
    }

    const { from, to } = this.range();
    const offsets = this.offsets();
    const focused = this.config.focused();
    const stretches = [{ from, to }];
    if (focused >= 0 && focused < from) {
      stretches.unshift({ from: focused, to: focused + 1 });
    } else if (focused >= to && focused < this.count()) {
      stretches.push({ from: focused, to: focused + 1 });
    }

    const drawn: WindowedGroup[] = [];
    let next = 0;
    for (const stretch of stretches) {
      groups.forEach(({ label, rule, options }, key) => {
        const first = options[0].index;
        const start = Math.max(stretch.from, first);
        const end = Math.min(stretch.to, first + options.length);
        if (start >= end) {
          return;
        }
        const gap = offsets[start] - offsets[next];
        const rows = options
          .slice(start - first, end - first)
          .map(entry => ({ ...entry, gap: 0 }));
        const last = drawn.at(-1);
        if (last?.key === key) {
          rows[0].gap = gap;
          last.options.push(...rows);
        } else {
          drawn.push({
            key,
            label,
            heading: start === first ? label : undefined,
            rule: rule && start === first,
            gap,
            options: rows,
          });
        }
        next = end;
      });
    }
    const head = drawn[0].gap;
    drawn[0].gap = 0;
    return { groups: drawn, head, tail: offsets[this.count()] - offsets[next] };
  });

  constructor(private readonly config: OptionWindowConfig) {
    const observer =
      typeof ResizeObserver === 'undefined'
        ? null
        : new ResizeObserver(() => this.measure());
    inject(DestroyRef).onDestroy(() => observer?.disconnect());

    afterRenderEffect(onCleanup => {
      const list = this.config.list()?.nativeElement;
      if (!list || !observer || !this.windowed() || !this.config.open()) {
        return;
      }
      observer.observe(list);
      onCleanup(() => {
        observer.disconnect();
        // The component's size, and so its rows', can change by the next opening
        this.anchor.update(anchor => ({ ...anchor, placed: false }));
        this.kindHeights.set(new Map());
        this.rowHeights.set(new Map());
      });
    });

    afterRenderEffect({
      earlyRead: () => {
        this.view();
        this.drawnOffsets = this.offsets();
      },
      mixedReadWrite: () => {
        this.view();
        if (this.windowed() && this.config.open()) {
          untracked(() => this.measure());
        }
      },
    });
  }

  /** Follows the list as it scrolls. */
  onScroll(): void {
    this.place();
  }

  /** Scrolls an option into view, once it has been drawn if it is not yet. */
  reveal(index: number): void {
    const scroll = (row: HTMLElement | null): void => {
      if (row) {
        row.scrollIntoView({ block: 'nearest' });
        this.place(index);
      }
    };
    const row = this.row(index);
    if (row) {
      scroll(row);
    } else {
      afterNextRender(() => scroll(this.row(index)), { injector: this.injector });
    }
  }

  /** Reads where the list is scrolled to, against the row at the top of the view by default. */
  private place(row?: number): void {
    const list = this.config.list()?.nativeElement;
    const start = this.config.start()?.nativeElement;
    // A list not laid out yet has no scroll position to read
    if (!list?.getClientRects().length || !start || !this.windowed()) {
      return;
    }
    const top = this.viewTop(list, start);
    const offsets = this.drawnOffsets;
    const index = Math.min(row ?? lastAtMost(offsets, top), this.count() - 1);
    const drawn = this.row(index)?.getBoundingClientRect().bottom;
    const end =
      drawn === undefined
        ? offsets[index + 1]
        : drawn - start.getBoundingClientRect().top;
    this.anchor.set({ index, past: top - end, placed: true });
    this.viewHeight.set(list.clientHeight || DEFAULT_VIEW_HEIGHT);
  }

  private row(index: number): HTMLElement | null {
    return this.document.getElementById(this.config.rowId(index));
  }

  private viewTop(list: HTMLElement, start: HTMLElement): number {
    return (
      list.getBoundingClientRect().top +
      list.clientTop -
      start.getBoundingClientRect().top
    );
  }

  /**
   * Takes the heights of the rows drawn, and keeps the row the view is placed by where
   * it was when those above it turn out taller or shorter than they were taken to be.
   */
  private measure(): void {
    const list = this.config.list()?.nativeElement;
    const start = this.config.start()?.nativeElement;
    if (!list || !start) {
      return;
    }
    const kinds = this.kinds();
    const rowHeights = new Map(this.rowHeights());
    const kindHeights = new Map(this.kindHeights());
    const anchor = this.anchor();
    const origin = start.getBoundingClientRect().top;
    let anchorEnd: number | null = null;
    let changed = false;
    let bottom = start.getBoundingClientRect().bottom;

    for (const group of this.view().groups) {
      group.options.forEach(({ index, gap }, i) => {
        const row = this.row(index);
        if (!row) {
          return;
        }
        const top = bottom + gap + (i === 0 ? group.gap : 0);
        bottom = row.getBoundingClientRect().bottom;
        const height = bottom - top;
        if (index === anchor.index) {
          anchorEnd = bottom - origin;
        }
        if (height <= 0) {
          return;
        }
        if (Math.abs(height - (rowHeights.get(index) ?? 0)) > 0.5) {
          rowHeights.set(index, height);
          changed = true;
        }
        // The shortest of a kind is one whose text did not wrap
        if (height < (kindHeights.get(kinds[index]) ?? Infinity) - 0.5) {
          kindHeights.set(kinds[index], height);
          changed = true;
        }
      });
    }

    if (changed) {
      this.rowHeights.set(rowHeights);
      this.kindHeights.set(kindHeights);
    }
    this.viewHeight.set(list.clientHeight || DEFAULT_VIEW_HEIGHT);

    const shift =
      anchor.placed && anchorEnd !== null
        ? anchorEnd + anchor.past - this.viewTop(list, start)
        : 0;
    if (Math.abs(shift) > 1) {
      list.scrollTop += shift;
    }
    // Near either end the list may have no room to scroll that far
    const target = anchorEnd === null ? null : anchorEnd + anchor.past;
    if (
      !anchor.placed ||
      target === null ||
      Math.abs(target - this.viewTop(list, start)) > 1
    ) {
      this.place();
    }
  }
}
