import {
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChildren,
  forwardRef,
  input,
  model,
  output,
} from '@angular/core';

import { SplitterPaneComponent } from './splitter-pane.component';
import { EA_SPLITTER, type SplitterContext } from './splitter.token';

/** Whether the panes sit side by side or one above the other. */
export type SplitterOrientation = 'horizontal' | 'vertical';

/**
 * Divides its room between two or more `ea-splitter-pane`s, with a handle between each
 * two that resizes them. A handle can be dragged; or clicked, then clicked where it
 * should go; or focused and moved with the arrow keys, with Shift for larger steps, Home
 * and End for as far as it goes, and Enter to close or reopen a `collapsible` pane. The
 * splitter fills its container, which gives a vertical one its height.
 */
@Component({
  selector: 'ea-splitter',
  template: `<ng-content />`,
  styleUrl: './splitter.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.ea-splitter--vertical]': "orientation() === 'vertical'" },
  providers: [{ provide: EA_SPLITTER, useExisting: forwardRef(() => SplitterComponent) }],
})
export class SplitterComponent implements SplitterContext {
  readonly orientation = input<SplitterOrientation>('horizontal');
  /** Holds the panes at the sizes they have. */
  readonly disabled = input<boolean>(false);

  /**
   * How much of the splitter each pane takes, in percent, two-way bindable via
   * `[(paneSizes)]` to save and restore them. The panes share it equally while this does
   * not list one size for each.
   */
  readonly paneSizes = model<readonly number[]>([]);

  /** Fires with the panes' sizes once the user has finished moving a handle. */
  readonly changed = output<readonly number[]>();

  readonly panes = contentChildren(SplitterPaneComponent);

  // Adding up to 100 whatever is given
  readonly sizes = computed<readonly number[]>(() => {
    const count = this.panes().length;
    const given = this.paneSizes();
    const total = given.reduce((sum, size) => sum + size, 0);
    return given.length === count && total > 0
      ? given.map(size => (size / total) * 100)
      : Array.from({ length: count }, () => 100 / count);
  });

  private dragged: { sizes: readonly number[]; length: number } | null = null;

  // What a collapsed pane opens to again
  private readonly openSizes = new Map<object, number>();

  // Range of the pane before the handle, closed panes aside
  private range(index: number): { min: number; max: number; total: number } {
    const [before, after] = this.panes().slice(index, index + 2);
    const total = this.sizes()[index] + (this.sizes()[index + 1] ?? 0);
    if (!before || !after) {
      return { min: 0, max: total, total };
    }
    const min = Math.max(before.minSize(), total - after.maxSize());
    const max = Math.min(before.maxSize(), total - after.minSize());
    // Two panes too small for both their limits stay as they are
    return min > max
      ? { min: this.sizes()[index], max: this.sizes()[index], total }
      : { min, max, total };
  }

  limits(index: number): { min: number; max: number } {
    const { min, max, total } = this.range(index);
    const [before, after] = this.panes().slice(index, index + 2);
    return {
      min: before?.collapsible() ? 0 : min,
      max: after?.collapsible() ? total : max,
    };
  }

  startDrag(): void {
    const length = this.panes().reduce((sum, pane) => sum + pane.length(), 0);
    this.dragged = { sizes: this.sizes(), length };
  }

  drag(index: number, delta: number): void {
    if (this.dragged && this.dragged.length > 0) {
      const size = this.dragged.sizes[index] + (delta / this.dragged.length) * 100;
      this.resize(
        index,
        delta === 0 ? this.dragged.sizes[index] : this.settle(index, size),
      );
    }
  }

  endDrag(): void {
    const before = this.dragged?.sizes;
    this.dragged = null;
    if (before?.some((size, i) => size !== this.sizes()[i])) {
      this.changed.emit(this.sizes());
    }
  }

  step(index: number, by: number): void {
    const { min, max, total } = this.range(index);
    const size = this.sizes()[index];
    let next = Math.min(Math.max(size + by, min), max);
    // A closed pane opens to its smallest, and closes again only on Enter
    if ((size === 0 && by < 0) || (size === total && by > 0)) {
      next = size;
    }
    this.resizeOnce(index, next);
  }

  toEdge(index: number, edge: 'min' | 'max'): void {
    this.resizeOnce(index, this.range(index)[edge]);
  }

  toggle(index: number): void {
    const [before, after] = this.panes().slice(index, index + 2);
    const { min, max, total } = this.range(index);
    const size = this.sizes()[index];
    const clamp = (value: number): number => Math.min(Math.max(value, min), max);
    if (before?.collapsible()) {
      this.resizeOnce(index, size === 0 ? clamp(this.openSizes.get(before) ?? min) : 0);
    } else if (after?.collapsible()) {
      const open = total - (this.openSizes.get(after) ?? after.minSize());
      this.resizeOnce(index, size === total ? clamp(open) : total);
    }
  }

  // Keeps a dragged size within the panes' limits, or closes one dragged far past them
  private settle(index: number, size: number): number {
    const [before, after] = this.panes().slice(index, index + 2);
    const { min, max, total } = this.range(index);
    if (before.collapsible() && size < before.minSize() / 2) {
      return 0;
    }
    if (after.collapsible() && total - size < after.minSize() / 2) {
      return total;
    }
    return Math.min(Math.max(size, min), max);
  }

  private resizeOnce(index: number, size: number): void {
    if (size !== this.sizes()[index]) {
      this.resize(index, size);
      this.changed.emit(this.sizes());
    }
  }

  private resize(index: number, size: number): void {
    const sizes = this.sizes();
    const { total } = this.range(index);
    const next = [...sizes];
    next[index] = size;
    next[index + 1] = total - size;
    for (const i of [index, index + 1]) {
      if (next[i] === 0 && sizes[i] > 0) {
        this.openSizes.set(this.panes()[i], this.dragged?.sizes[i] ?? sizes[i]);
      }
    }
    this.paneSizes.set(next);
  }
}
