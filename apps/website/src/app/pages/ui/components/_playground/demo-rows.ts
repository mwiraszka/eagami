import type { SelectOption } from '@eagami/ui';

import { type Signal, linkedSignal } from '@angular/core';

export type DemoRow<T extends object> = T & { readonly id: number };

/** One control a row editor shows for each row, bound to the row's `key`. */
export interface DemoRowField<T extends object> {
  key: Extract<keyof T, string>;
  label: string;
  /** Defaults to a text input. */
  control?: 'text' | 'checkbox' | 'select';
  /** The choices of a `select` control. */
  options?: SelectOption[];
  /** Lets the control take the room the others leave. */
  wide?: boolean;
  /** Lets one row at most be ticked, so ticking a `checkbox` clears the others. */
  exclusive?: boolean;
}

/** Select choices whose labels are the values a component's input takes. */
export function valueOptions(values: readonly string[]): SelectOption[] {
  return values.map(value => ({ value, label: value }));
}

/**
 * The editable list behind a demo, shown and changed through
 * `web-demo-rows-editor`. It starts from sample rows, and goes back to them on
 * reset or when a change of language translates them.
 */
export class DemoRows<T extends object> {
  private nextId = 1;
  private readonly rows = linkedSignal(() => this.seeded());

  readonly items: Signal<readonly DemoRow<T>[]> = this.rows.asReadonly();

  /**
   * @param seed The sample rows a visitor starts with.
   * @param blank The row the add button appends, given the id it takes.
   */
  constructor(
    private readonly seed: () => readonly T[],
    private readonly blank: (id: number) => T,
  ) {}

  add(row?: T): void {
    this.rows.update(rows => {
      const id = this.nextId++;
      return [...rows, { ...(row ?? this.blank(id)), id }];
    });
  }

  update(id: number, patch: Partial<T>): void {
    this.rows.update(rows =>
      rows.map(row => (row.id === id ? { ...row, ...patch } : row)),
    );
  }

  /** Ticks `key` on the row with `id` and clears it on every other row. */
  updateOnly(id: number, key: Extract<keyof T, string>): void {
    this.rows.update(rows => rows.map(row => ({ ...row, [key]: row.id === id })));
  }

  remove(id: number): void {
    this.rows.update(rows => rows.filter(row => row.id !== id));
  }

  reset(): void {
    this.rows.set(this.seeded());
  }

  private seeded(): readonly DemoRow<T>[] {
    const rows = this.seed();
    this.nextId = rows.length + 1;
    return rows.map((row, index) => ({ ...row, id: index + 1 }));
  }
}
