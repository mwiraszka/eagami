import { type Signal, linkedSignal, signal } from '@angular/core';

import { clamp } from './chart';

/** Pointer travel in px before a press becomes a pan rather than a tap. */
const DRAG_THRESHOLD = 4;

/** Height in px of one line of a wheel event measured in lines. */
const WHEEL_LINE_PX = 16;

// How strongly a pinch or Ctrl + wheel scales a window, per pixel of wheel delta
const ZOOM_RATE = 0.01;

/** The stretch of an x scale a chart shows, out of all it could. */
export interface ChartDomain {
  /** First and last positions on the x scale. */
  first: number;
  last: number;
  /** Positions at the plot's left and right edges. */
  start: number;
  end: number;
  /** Width of the visible window, set only when the data outgrows it. */
  span: number | null;
}

export interface ChartPanZoomOptions {
  /** Width of the window a chart opens on, or `null` to show everything. */
  visibleXSpan: Signal<number | null>;
  /** Reads the signals that send a panned window back to the latest data. */
  resetOn: () => void;
  domain: () => ChartDomain;
  plot: () => { left: number; plotWidth: number };
  /** Room in px kept free at each side of a windowed plot. */
  edgeInset?: number;
  /** Narrowest a window zooms to; `Infinity` when there is nothing to zoom in on. */
  minSpan: () => number;
  clearActive: () => void;
  rangeChange: (range: { start: number; end: number }) => void;
}

/** Pans and zooms the visible window of a chart by drag, wheel, and trackpad pinch. */
export class ChartPanZoom {
  // The right edge of a panned window; `null` pins it to the latest data
  private readonly panEnd = linkedSignal<number | null>(() => {
    this.options.resetOn();
    this.options.visibleXSpan();
    return null;
  });
  // Width of a windowed view, which a pinch widens or narrows from `visibleXSpan`
  private readonly zoomSpan = linkedSignal<number | null>(() =>
    this.options.visibleXSpan(),
  );
  private readonly dragging = signal(false);
  private readonly edgeInset: number;
  private gestureSpan: number | null = null;
  private drag: { pointerId: number; x: number; end: number; moved: boolean } | null =
    null;
  private suppressClick = false;

  /** Width the window is zoomed to, whether or not the data outgrows it. */
  readonly span = this.zoomSpan.asReadonly();
  /** Whether a drag is panning the window. */
  readonly panning = this.dragging.asReadonly();

  constructor(private readonly options: ChartPanZoomOptions) {
    this.edgeInset = options.edgeInset ?? 0;
  }

  /** The stretch in view of an x scale running from `first` to `last`. */
  domainOf(first: number, last: number): ChartDomain {
    const span = this.zoomSpan();
    if (span == null || !(span > 0) || last - first <= span) {
      return { first, last, start: first, end: last, span: null };
    }
    const end = clamp(this.panEnd() ?? last, first + span, last);
    return { first, last, start: end - span, end, span };
  }

  /** Readies a press on a windowed plot to become a pan. */
  press(event: PointerEvent): void {
    this.suppressClick = false;
    const domain = this.options.domain();
    if (domain.span != null && event.button === 0) {
      this.drag = {
        pointerId: event.pointerId,
        x: event.clientX,
        end: domain.end,
        moved: false,
      };
    }
  }

  /** Pans with a dragged pointer, returning whether the move was part of a pan. */
  move(event: PointerEvent): boolean {
    // A press released outside the chart never reported its pointerup
    if (this.drag && event.buttons === 0) {
      this.endDrag();
    }
    const drag = this.drag;
    if (!drag || drag.pointerId !== event.pointerId) {
      return false;
    }
    const dx = event.clientX - drag.x;
    if (!drag.moved && Math.abs(dx) < DRAG_THRESHOLD) {
      return false;
    }
    if (!drag.moved) {
      drag.moved = true;
      this.dragging.set(true);
      this.options.clearActive();
      (event.currentTarget as Element).setPointerCapture?.(event.pointerId);
    }
    this.panTo(drag.end - dx * this.unitsPerPx());
    return true;
  }

  /** Ends a press, returning whether it had become a pan. */
  release(event: PointerEvent): boolean {
    if (this.drag?.pointerId !== event.pointerId) {
      return false;
    }
    const panned = this.drag.moved;
    this.suppressClick = panned;
    this.endDrag();
    return panned;
  }

  /** Whether a click only ends a pan, which holds for one click after each pan. */
  takeSuppressedClick(): boolean {
    const suppressed = this.suppressClick;
    this.suppressClick = false;
    return suppressed;
  }

  // The browser took the press over, most often to scroll the page
  onPointerCancel(event: PointerEvent): void {
    if (this.drag?.pointerId === event.pointerId) {
      this.endDrag();
    }
    this.options.clearActive();
  }

  // Trackpads report horizontal swipes as deltaX; a mouse wheel pans only with Shift
  onWheel(event: WheelEvent): void {
    const domain = this.options.domain();
    // Chromium and Firefox report a trackpad pinch as a wheel with Ctrl held
    if (event.ctrlKey && event.deltaY && this.options.visibleXSpan() != null) {
      event.preventDefault();
      this.zoomTo(
        (domain.end - domain.start) * Math.exp(event.deltaY * ZOOM_RATE),
        event.clientX,
        event.currentTarget,
      );
      return;
    }
    if (domain.span == null) {
      return;
    }
    const horizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY);
    const delta = horizontal ? event.deltaX : event.shiftKey ? event.deltaY : 0;
    if (!delta) {
      return;
    }
    event.preventDefault();
    const unit =
      event.deltaMode === WheelEvent.DOM_DELTA_LINE
        ? WHEEL_LINE_PX
        : event.deltaMode === WheelEvent.DOM_DELTA_PAGE
          ? this.options.plot().plotWidth
          : 1;
    this.options.clearActive();
    this.panTo(domain.end + delta * unit * this.unitsPerPx());
  }

  // Safari reports a trackpad pinch as gesture events, scaled from where the pinch began
  onGestureStart(event: Event): void {
    if (this.options.visibleXSpan() == null) {
      return;
    }
    event.preventDefault();
    const { start, end } = this.options.domain();
    this.gestureSpan = end - start;
  }

  onGestureChange(event: Event): void {
    if (this.gestureSpan == null || !('scale' in event) || !('clientX' in event)) {
      return;
    }
    const { scale, clientX } = event;
    if (typeof scale !== 'number' || typeof clientX !== 'number' || !(scale > 0)) {
      return;
    }
    event.preventDefault();
    this.zoomTo(this.gestureSpan / scale, clientX, event.currentTarget);
  }

  onGestureEnd(): void {
    this.gestureSpan = null;
  }

  /** Pans a window just far enough to bring the stretch from `from` to `to` into view. */
  reveal(from: number, to = from): void {
    const { start, end, span } = this.options.domain();
    if (span == null) {
      return;
    }
    if (from < start) {
      this.panTo(from + span);
    } else if (to > end) {
      this.panTo(to);
    }
  }

  // Rescales the window to `span`, keeping the x position under the pointer in place
  private zoomTo(span: number, clientX: number, target: EventTarget | null): void {
    const domain = this.options.domain();
    const full = domain.last - domain.first;
    const floor = this.options.minSpan();
    if (!(full > 0) || floor === Infinity || !(target instanceof Element)) {
      return;
    }
    const next = clamp(span, Math.min(floor, full), full);
    const inset = domain.span != null ? this.edgeInset : 0;
    const { left, plotWidth } = this.options.plot();
    const offset = clientX - target.getBoundingClientRect().left - left - inset;
    const ratio = clamp(offset / Math.max(1, plotWidth - 2 * inset), 0, 1);
    const anchor = domain.start + ratio * (domain.end - domain.start);
    const end = clamp(anchor + (1 - ratio) * next, domain.first + next, domain.last);
    this.options.clearActive();
    this.zoomSpan.set(next);
    this.panEnd.set(end);
    this.options.rangeChange({ start: end - next, end });
  }

  private unitsPerPx(): number {
    const span = this.options.domain().span ?? 0;
    return span / Math.max(1, this.options.plot().plotWidth - 2 * this.edgeInset);
  }

  private panTo(end: number): void {
    const { first, last, span, end: shown } = this.options.domain();
    if (span == null) {
      return;
    }
    const next = clamp(end, first + span, last);
    if (next === shown) {
      return;
    }
    this.panEnd.set(next);
    this.options.rangeChange({ start: next - span, end: next });
  }

  private endDrag(): void {
    this.drag = null;
    this.dragging.set(false);
  }
}
