import { Injectable, type Type, signal } from '@angular/core';

import { type EaStatusVariant } from '../variants';

/** Semantic colour scheme of a toast. */
export type ToastVariant = EaStatusVariant;

/** One run of a toast's title or message. */
export interface ToastSegment {
  text: string;
  /** Drawn at full strength, for the part the reader is meant to catch. */
  strong?: boolean;
}

/**
 * A toast's title or message: a plain string, or segments so the parts worth
 * catching (a name, a count) can be emphasized. Segments are bound as text and
 * rendered in order with nothing between them, so they read as one sentence.
 */
export type ToastText = string | readonly ToastSegment[];

/** A button on a toast that acts on what the toast reports, such as Undo. */
export interface ToastAction {
  /** Text of the button. */
  label: string;
  /** Called when the button is pressed, once the toast is dismissed. */
  onClick: () => void;
}

/** A single live toast notification rendered by `ea-toast`. */
export interface Toast {
  id: number;
  message: ToastText;
  /** Heading shown above the message; the message steps back when set. */
  title?: ToastText;
  variant: ToastVariant;
  duration: number;
  /** Icon component rendered in place of the variant's own; `null` renders none. */
  icon?: Type<unknown> | null;
  /** Button shown after the message. */
  action?: ToastAction;
}

/** How long a toast stays up, in milliseconds. */
const DEFAULT_DURATION = 4000;
/** An action needs time to be read, decided on and reached by keyboard. */
const DEFAULT_ACTION_DURATION = 10_000;

/** Optional configuration for a toast; defaults to `default` variant and 4s duration. */
export interface ToastOptions {
  /** Heading shown above the message; the message steps back when set. */
  title?: ToastText;
  variant?: ToastVariant;
  /** Milliseconds until the toast goes by itself, `0` for never; 4s by default, 10s with an `action`. */
  duration?: number;
  /** Any icon component to render in place of the variant's own; `null` for no icon. */
  icon?: Type<unknown> | null;
  /** A button that acts on what the toast reports, such as Undo, and dismisses the toast. */
  action?: ToastAction;
}

/**
 * Application-wide notification service. Use the convenience methods
 * (`success`, `error`, `warning`, `info`) to push a toast, or call
 * {@link show} for full control. A single `<ea-toast />` outlet must be
 * present in the app for toasts to appear.
 */
@Injectable({ providedIn: 'root' })
export class ToastService {
  private nextId = 0;
  private readonly timers = new Map<
    number,
    { handle: ReturnType<typeof setTimeout> | null; startedAt: number; remaining: number }
  >();
  private paused = false;

  readonly toasts = signal<Toast[]>([]);

  /** Shows a toast and returns its id; pass `duration: 0` to disable auto-dismiss. */
  show(message: ToastText, options: ToastOptions = {}): number {
    const id = this.nextId++;
    const toast: Toast = {
      id,
      message,
      title: options.title,
      variant: options.variant ?? 'default',
      duration:
        options.duration ?? (options.action ? DEFAULT_ACTION_DURATION : DEFAULT_DURATION),
      icon: options.icon,
      action: options.action,
    };

    this.toasts.update(list => [...list, toast]);

    if (toast.duration > 0) {
      const entry = {
        handle: null as ReturnType<typeof setTimeout> | null,
        startedAt: Date.now(),
        remaining: toast.duration,
      };
      if (!this.paused) {
        entry.handle = setTimeout(() => this.dismiss(id), toast.duration);
      }
      this.timers.set(id, entry);
    }

    return id;
  }

  /**
   * Suspends every auto-dismiss countdown, keeping the time each toast has
   * left. The `<ea-toast />` outlet calls this while the pointer or keyboard
   * focus is on the stack so users get time to read or reach the dismiss
   * button.
   */
  pause(): void {
    if (this.paused) {
      return;
    }
    this.paused = true;
    for (const entry of this.timers.values()) {
      if (entry.handle !== null) {
        clearTimeout(entry.handle);
        entry.handle = null;
        entry.remaining = Math.max(0, entry.remaining - (Date.now() - entry.startedAt));
      }
    }
  }

  /** Resumes auto-dismiss countdowns suspended by {@link pause}. */
  resume(): void {
    if (!this.paused) {
      return;
    }
    this.paused = false;
    for (const [id, entry] of this.timers) {
      entry.startedAt = Date.now();
      entry.handle = setTimeout(() => this.dismiss(id), entry.remaining);
    }
  }

  /** Shows a `success` toast and returns its id. */
  success(message: ToastText, duration?: number): number {
    return this.show(message, { variant: 'success', duration });
  }

  /** Shows an `error` toast and returns its id. */
  error(message: ToastText, duration?: number): number {
    return this.show(message, { variant: 'error', duration });
  }

  /** Shows a `warning` toast and returns its id. */
  warning(message: ToastText, duration?: number): number {
    return this.show(message, { variant: 'warning', duration });
  }

  /** Shows an `info` toast and returns its id. */
  info(message: ToastText, duration?: number): number {
    return this.show(message, { variant: 'info', duration });
  }

  /** Removes the toast with the given id, if it is still active. */
  dismiss(id: number): void {
    const entry = this.timers.get(id);
    if (entry?.handle != null) {
      clearTimeout(entry.handle);
    }
    this.timers.delete(id);
    this.toasts.update(list => list.filter(t => t.id !== id));
  }

  /** Removes all currently visible toasts. */
  clear(): void {
    for (const entry of this.timers.values()) {
      if (entry.handle !== null) {
        clearTimeout(entry.handle);
      }
    }
    this.timers.clear();
    this.toasts.set([]);
  }
}
