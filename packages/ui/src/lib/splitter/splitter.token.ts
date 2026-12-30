import { InjectionToken, type Signal } from '@angular/core';

/** What an `ea-splitter-pane` reads from the splitter around it, and tells it. */
export interface SplitterContext {
  readonly panes: Signal<readonly object[]>;
  readonly sizes: Signal<readonly number[]>;
  readonly orientation: Signal<'horizontal' | 'vertical'>;
  readonly disabled: Signal<boolean>;
  /** The least and most the pane before the handle can take, in percent. */
  limits(index: number): { min: number; max: number };
  /** Takes the sizes as they are, for `drag` to move the handle after a pane from. */
  startDrag(): void;
  drag(index: number, delta: number): void;
  endDrag(): void;
  step(index: number, by: number): void;
  toEdge(index: number, edge: 'min' | 'max'): void;
  toggle(index: number): void;
}

export const EA_SPLITTER = new InjectionToken<SplitterContext>('EA_SPLITTER');
