import { DOCUMENT, DestroyRef, inject, signal } from '@angular/core';

// Pixels a press may wander and still count as a click rather than a drag
const CLICK_SLOP = 3;

interface EdgeDragConfig {
  /** Which way the edge moves; `x` by default. */
  axis?: () => 'x' | 'y';
  /** The edge has been picked up. */
  start: () => void;
  /** The edge is `delta` px from where it was picked up. */
  move: (delta: number) => void;
  /** The edge has been let go of, where it is or back where it was. */
  end?: (kept: boolean) => void;
}

/**
 * Moves an edge between two areas with the pointer, for a `separator` that resizes
 * them. The edge can be dragged; or, as WCAG asks of anything that can be, moved without
 * dragging: a click picks it up, and the next click anywhere places it. Escape puts it
 * back while it moves. Create it in an injection context of the separator's element, and
 * hand it that element's `pointerdown` and `click` events.
 */
export class EdgeDrag {
  private readonly document = inject(DOCUMENT);

  /** Whether the edge is being moved. */
  readonly active = signal(false);

  private from: number | null = null;
  private dragged = false;
  private listeners: AbortController | null = null;

  constructor(private readonly config: EdgeDragConfig) {
    inject(DestroyRef).onDestroy(() => this.release());
  }

  onPointerDown(event: PointerEvent): void {
    // With the edge already picked up, this is the press of the click that places it
    if (event.button !== 0 || this.from !== null) {
      return;
    }
    event.preventDefault();
    if (event.currentTarget instanceof HTMLElement) {
      event.currentTarget.focus({ preventScroll: true });
      event.currentTarget.setPointerCapture?.(event.pointerId);
    }
    this.from = this.along(event);
    this.dragged = false;
    this.active.set(true);
    this.config.start();
    this.listeners = new AbortController();
    const { signal } = this.listeners;
    this.document.addEventListener('pointermove', e => this.onMove(e), { signal });
    this.document.addEventListener('pointerup', () => this.onUp(), { signal });
    this.document.addEventListener('pointercancel', () => this.finish(false), { signal });
    this.document.addEventListener('keydown', e => this.onKeyWhileMoving(e), {
      signal,
      capture: true,
    });
  }

  // A click that never became a drag leaves the edge picked up for the next one to place
  onClick(event: MouseEvent): void {
    event.stopPropagation();
    if (this.from === null || !this.listeners) {
      return;
    }
    this.document.addEventListener('click', e => this.place(e), {
      signal: this.listeners.signal,
      capture: true,
    });
  }

  private along(event: MouseEvent): number {
    return this.config.axis?.() === 'y' ? event.clientY : event.clientX;
  }

  private onMove(event: PointerEvent): void {
    const delta = this.along(event) - (this.from ?? 0);
    if (Math.abs(delta) > CLICK_SLOP) {
      this.dragged = event.buttons > 0 || this.dragged;
      this.config.move(delta);
    }
  }

  private onUp(): void {
    if (this.dragged) {
      this.finish(true);
    }
  }

  private place(event: MouseEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.config.move(this.along(event) - (this.from ?? 0));
    this.finish(true);
  }

  private onKeyWhileMoving(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      this.finish(false);
    } else {
      this.finish(true);
    }
  }

  private finish(keep: boolean): void {
    if (!keep) {
      this.config.move(0);
    }
    this.release();
    this.config.end?.(keep);
  }

  private release(): void {
    this.listeners?.abort();
    this.listeners = null;
    this.from = null;
    this.active.set(false);
  }
}
