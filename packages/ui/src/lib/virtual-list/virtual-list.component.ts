import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  type TemplateRef,
  afterRenderEffect,
  computed,
  contentChild,
  effect,
  inject,
  input,
  linkedSignal,
  output,
  signal,
  untracked,
  viewChild,
  viewChildren,
} from '@angular/core';

/**
 * Context object passed to each `<ng-template #item>` projection inside an
 * `<ea-virtual-list>`. Mirrors `let-item="$implicit"` + `let-index="index"`.
 */
export interface VirtualListItemContext<T = unknown> {
  $implicit: T;
  index: number;
}

// Position of the last offset that is not past `value`, in offsets sorted ascending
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

/**
 * `<ea-virtual-list>` is a low-level windowed-rendering primitive: it only
 * mounts the items currently in the visible viewport (plus a small overscan)
 * so that lists of tens of thousands of rows scroll smoothly.
 *
 * Every row is `itemHeight` tall, or with `variableHeight` as tall as its content:
 * rows are then measured as they render, and `itemHeight` stands in for those not
 * seen yet, so the closer it is to a typical row the steadier the scrollbar.
 *
 * Usage:
 * ```html
 * <ea-virtual-list
 *   [items]="rows"
 *   [itemHeight]="40"
 *   [viewportHeight]="400">
 *   <ng-template #item let-row let-i="index">
 *     <div class="row">{{ i }}: {{ row.label }}</div>
 *   </ng-template>
 * </ea-virtual-list>
 * ```
 *
 * The component intentionally stays role-agnostic: the consumer wraps the
 * projected item with whatever ARIA the use case calls for (`role="listitem"`,
 * `role="option"`, `role="row"`, etc.) and applies `aria-setsize` /
 * `aria-posinset` using the projected `index` if needed.
 */
@Component({
  selector: 'ea-virtual-list',
  templateUrl: './virtual-list.component.html',
  styleUrl: './virtual-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet],
})
export class VirtualListComponent {
  private readonly hostEl = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  // A composite consumer (a role on the host, e.g. listbox or grid) manages
  // keyboard interaction and scrolling itself, and a focusable generic inside
  // it would break the pattern. Without one, the viewport must take focus so
  // keyboard users can scroll it.
  private readonly hostRole = this.hostEl.getAttribute('role');

  protected readonly viewportTabindex = this.hostRole === null ? 0 : null;

  readonly items = input.required<readonly unknown[]>();

  /** Pixel height of each item, or a typical one with `variableHeight`. Must be > 0. */
  readonly itemHeight = input.required<number>();

  /** Lets each row be as tall as its content instead of `itemHeight`. */
  readonly variableHeight = input<boolean>(false);

  /** Pixel height of the scrolling viewport. Must be > 0. */
  readonly viewportHeight = input.required<number>();

  /**
   * Extra rows rendered above and below the visible window. A small buffer
   * (3-5) hides the edge of the window during fast scrolls; larger values
   * trade memory for smoothness.
   */
  readonly overscan = input<number>(3);

  /**
   * Accessible name for the scrollable viewport. When set, the viewport gets
   * `role="region"` with this label so keyboard and screen-reader users can
   * identify it. An `ea-virtual-list` given a role of its own (e.g.
   * `role="listbox"`) takes the name itself instead.
   */
  readonly ariaLabel = input<string | undefined>(undefined, { alias: 'aria-label' });

  /** @deprecated Use `aria-label`, which wins when both are set. */
  readonly legacyAriaLabel = input<string | undefined>(undefined, { alias: 'ariaLabel' });

  /** Index of the first row currently visible at the top of the viewport. */
  readonly scrollIndexChange = output<number>();

  /** Template applied to each rendered item, projected via `<ng-template #item>`. */
  protected readonly itemTemplate =
    contentChild.required<TemplateRef<VirtualListItemContext>>('item');

  protected readonly viewportEl = viewChild<ElementRef<HTMLElement>>('viewport');

  private readonly itemEls = viewChildren<ElementRef<HTMLElement>>('itemEl');

  private readonly scrollTop = signal<number>(0);

  // Heights of the rows measured so far, kept for the items a new list still holds
  private readonly heights = linkedSignal<
    readonly unknown[],
    { items: readonly unknown[]; byIndex: ReadonlyMap<number, number> }
  >({
    source: this.items,
    computation: (items, previous) => {
      const kept = [...(previous?.value.byIndex ?? [])].filter(
        ([index]) => index < items.length && items[index] === previous?.source[index],
      );
      return { items, byIndex: new Map(kept) };
    },
  });

  /** Where each row starts, and after them all where the last ends; null while rows share one height. */
  private readonly offsets = computed(() => {
    if (!this.variableHeight()) {
      return null;
    }
    const count = this.items().length;
    const estimate = this.itemHeight();
    const { byIndex } = this.heights();
    const offsets = new Float64Array(count + 1);
    for (let i = 0; i < count; i++) {
      offsets[i + 1] = offsets[i] + (byIndex.get(i) ?? estimate);
    }
    return offsets;
  });

  // The row to hold in place, and how far past its start the view begins, while the
  // heights of the rows around it are still coming in
  private anchor: { index: number; past: number } | null = null;
  // The row `scrollToIndex` went to, held at the top until the user scrolls
  private goal: number | null = null;
  private lastSetTop = 0;

  protected readonly regionLabel = computed(
    () =>
      (this.hostRole === null ? this.ariaLabel() : undefined) ?? this.legacyAriaLabel(),
  );

  protected readonly totalHeight = computed(
    () => this.offsets()?.at(-1) ?? this.items().length * this.itemHeight(),
  );

  protected readonly viewportStyle = computed(() => ({
    height: `${this.viewportHeight()}px`,
  }));

  protected readonly spacerStyle = computed(() => ({
    height: `${this.totalHeight()}px`,
  }));

  protected readonly visibleRange = computed(() => {
    const height = this.itemHeight();
    const total = this.items().length;
    if (height <= 0 || total === 0) {
      return { start: 0, end: 0 };
    }

    const buffer = Math.max(0, this.overscan());
    const bottom = this.scrollTop() + this.viewportHeight();
    const offsets = this.offsets();
    const firstVisible = this.rowAt(this.scrollTop());
    const lastVisible = offsets
      ? lastAtMost(offsets, bottom) + 1
      : Math.ceil(bottom / height);
    return {
      start: Math.max(0, firstVisible - buffer),
      end: Math.min(total, lastVisible + buffer),
    };
  });

  protected readonly visibleItems = computed(() => {
    const { start, end } = this.visibleRange();
    const items = this.items();
    const out: Array<{ index: number; item: unknown }> = [];
    for (let i = start; i < end; i++) {
      out.push({ index: i, item: items[i] });
    }
    return out;
  });

  constructor() {
    afterRenderEffect({
      write: () => {
        const offsets = this.offsets();
        const viewport = this.viewportEl()?.nativeElement;
        const hold = this.goal === null ? this.anchor : { index: this.goal, past: 0 };
        this.anchor = null;
        if (offsets && viewport && hold) {
          this.setScrollTop(viewport, offsets[hold.index] + hold.past);
        }
      },
      read: () => {
        this.visibleItems();
        untracked(() => this.measure());
      },
    });

    // Rows can change height after they render, as an image loads or the list narrows
    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(() => this.measure());
      afterRenderEffect(onCleanup => {
        if (this.variableHeight()) {
          this.itemEls().forEach(({ nativeElement }) => observer.observe(nativeElement));
          onCleanup(() => observer.disconnect());
        }
      });
    }

    if (this.hostRole === null) {
      this.hostEl.removeAttribute('aria-label');
      return;
    }
    // A host binding would also wipe a name the consumer sets with [attr.aria-label]
    effect(onCleanup => {
      const label = this.ariaLabel();
      if (label !== undefined) {
        this.hostEl.setAttribute('aria-label', label);
        onCleanup(() => this.hostEl.removeAttribute('aria-label'));
      }
    });
  }

  protected itemStyle(index: number): Record<string, string> {
    return {
      position: 'absolute',
      top: `${this.offsetOf(index)}px`,
      left: '0',
      right: '0',
      ...(!this.variableHeight() && { height: `${this.itemHeight()}px` }),
    };
  }

  private offsetOf(index: number): number {
    return this.offsets()?.[index] ?? index * this.itemHeight();
  }

  private rowAt(top: number): number {
    const offsets = this.offsets();
    return offsets
      ? Math.min(lastAtMost(offsets, top), Math.max(0, this.items().length - 1))
      : Math.floor(top / this.itemHeight());
  }

  // Takes the heights of the rows in the DOM, and has the row at the top of the view
  // held where it is when those above it turn out taller or shorter
  private measure(): void {
    if (!this.variableHeight()) {
      return;
    }
    const { items, byIndex } = this.heights();
    const measured = new Map(byIndex);
    this.itemEls().forEach(({ nativeElement }) => {
      const { height } = nativeElement.getBoundingClientRect();
      if (height > 0) {
        // From the element, as the range can have moved on from the rows still drawn
        measured.set(Number(nativeElement.dataset['index']), height);
      }
    });
    const changed = [...measured].some(
      ([index, height]) => Math.abs(height - (byIndex.get(index) ?? 0)) > 0.5,
    );
    if (!changed) {
      return;
    }
    const index = this.rowAt(this.scrollTop());
    this.anchor ??= { index, past: this.scrollTop() - this.offsetOf(index) };
    this.heights.set({ items, byIndex: measured });
  }

  private setScrollTop(viewport: HTMLElement, top: number): void {
    viewport.scrollTop = top;
    this.lastSetTop = viewport.scrollTop;
    this.scrollTop.set(viewport.scrollTop);
  }

  protected onScroll(event: Event): void {
    const top = (event.target as HTMLElement).scrollTop;
    if (Math.abs(top - this.lastSetTop) > 1) {
      this.goal = null;
    }
    this.scrollTop.set(top);
    this.scrollIndexChange.emit(this.rowAt(top));
  }

  /**
   * Programmatically scroll the viewport so that the row at `index` is the
   * top-most visible row. Out-of-range values are clamped to the list bounds.
   */
  scrollToIndex(index: number): void {
    const el = this.viewportEl()?.nativeElement;
    if (!el) {
      return;
    }
    const clamped = Math.max(0, Math.min(this.items().length - 1, index));
    if (this.variableHeight()) {
      this.goal = clamped;
    }
    this.setScrollTop(el, this.offsetOf(clamped));
  }
}
