import {
  DOCUMENT,
  DestroyRef,
  Directive,
  ElementRef,
  inject,
  input,
  output,
  signal,
} from '@angular/core';

import { isRtl } from '../direction';

// Pixels a press may wander and still count as a click rather than a drag
const CLICK_SLOP = 3;

const KEY_STEP = 8;
const KEY_STEP_LARGE = 40;

/**
 * Edge of a `<ea-data-table>` column that resizes it. Drag it; or click it, then click
 * where the edge should go; or focus it and press the arrow keys, with Shift for larger
 * steps, or Home for the narrowest. Escape puts the edge back while it is moving.
 */
@Directive({
  selector: '[eaDataTableResizeHandle]',
  host: {
    role: 'separator',
    'aria-orientation': 'vertical',
    '[attr.aria-valuenow]': 'rounded()',
    '[attr.aria-valuemin]': 'min()',
    '[attr.aria-valuemax]': 'max()',
    '[class.ea-data-table__resize--active]': 'active()',
    '(pointerdown)': 'onPointerDown($event)',
    '(click)': 'onClick($event)',
    '(keydown)': 'onKeydown($event)',
  },
})
export class DataTableResizeHandleDirective {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly document = inject(DOCUMENT);

  /** Width of the column now, in px. */
  readonly width = input.required<number>({ alias: 'eaDataTableResizeHandle' });
  readonly min = input.required<number>();
  readonly max = input.required<number>();
  /** The handle is on the column's leading edge, so moving it forwards narrows the column. */
  readonly leading = input<boolean>(false);

  readonly resized = output<number>();

  protected readonly active = signal(false);

  // Where the edge was picked up, and how wide the column was then
  private from: { x: number; width: number } | null = null;
  private dragged = false;
  private listeners: AbortController | null = null;

  constructor() {
    inject(DestroyRef).onDestroy(() => this.release());
  }

  protected rounded(): number {
    return Math.round(this.width());
  }

  protected onPointerDown(event: PointerEvent): void {
    // With the edge already picked up, this is the press of the click that places it
    if (event.button !== 0 || this.from) {
      return;
    }
    event.preventDefault();
    this.el.focus({ preventScroll: true });
    this.el.setPointerCapture?.(event.pointerId);
    this.from = { x: event.clientX, width: this.width() };
    this.dragged = false;
    this.active.set(true);
    this.listeners = new AbortController();
    const { signal } = this.listeners;
    this.document.addEventListener('pointermove', e => this.onMove(e), { signal });
    this.document.addEventListener('pointerup', () => this.onUp(), { signal });
    this.document.addEventListener('pointercancel', () => this.cancel(), { signal });
    this.document.addEventListener('keydown', e => this.onKeyWhileMoving(e), {
      signal,
      capture: true,
    });
  }

  // A click that never became a drag leaves the edge picked up for the next one to place
  protected onClick(event: MouseEvent): void {
    event.stopPropagation();
    if (!this.from || !this.listeners) {
      return;
    }
    this.document.addEventListener('click', e => this.place(e), {
      signal: this.listeners.signal,
      capture: true,
    });
  }

  protected onKeydown(event: KeyboardEvent): void {
    const step = event.shiftKey ? KEY_STEP_LARGE : KEY_STEP;
    let width: number;
    if (event.key === 'ArrowRight') {
      width = this.width() + step * this.direction();
    } else if (event.key === 'ArrowLeft') {
      width = this.width() - step * this.direction();
    } else if (event.key === 'Home') {
      width = this.min();
    } else {
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    this.resized.emit(width);
  }

  private direction(): 1 | -1 {
    return isRtl(this.el) === this.leading() ? 1 : -1;
  }

  private moveTo(x: number): void {
    if (this.from) {
      this.resized.emit(this.from.width + (x - this.from.x) * this.direction());
    }
  }

  private onMove(event: PointerEvent): void {
    if (this.from && Math.abs(event.clientX - this.from.x) > CLICK_SLOP) {
      this.dragged = event.buttons > 0 || this.dragged;
      this.moveTo(event.clientX);
    }
  }

  private onUp(): void {
    if (this.dragged) {
      this.release();
    }
  }

  private place(event: MouseEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.moveTo(event.clientX);
    this.release();
  }

  private onKeyWhileMoving(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      this.cancel();
    } else {
      this.release();
    }
  }

  private cancel(): void {
    const from = this.from;
    this.release();
    if (from) {
      this.resized.emit(from.width);
    }
  }

  private release(): void {
    this.listeners?.abort();
    this.listeners = null;
    this.from = null;
    this.active.set(false);
  }
}
