import { type Signal, computed, linkedSignal } from '@angular/core';

export interface DemoGridColumnSeed {
  label: string;
}

export interface DemoGridRowSeed {
  label: string;
  /** One text per column, in column order. */
  cells: readonly string[];
}

export type DemoGridColumn<C extends DemoGridColumnSeed> = C & { readonly id: number };
export type DemoGridRow = DemoGridRowSeed & { readonly id: number };

interface DemoGridState<C extends DemoGridColumnSeed> {
  columns: readonly DemoGridColumn<C>[];
  rows: readonly DemoGridRow[];
}

export interface DemoGridConfig<C extends DemoGridColumnSeed> {
  /** The sample columns and rows a visitor starts with. */
  seed: () => { columns: readonly C[]; rows: readonly DemoGridRowSeed[] };
  /** The column the add button appends, given its 1-based position. */
  newColumn: (position: number) => C;
  /** The row the add button appends, given those already there. */
  newRow: (rows: readonly DemoGridRow[], columnCount: number) => DemoGridRowSeed;
  /** The text a new column gives each row; blank by default. */
  newCell?: (row: DemoGridRow) => string;
}

/** The number a cell holds, or `null` while it is blank or not a number yet. */
export function cellNumber(text: string | undefined): number | null {
  const value = Number(text);
  return text?.trim() && Number.isFinite(value) ? value : null;
}

/**
 * The editable table behind a demo, shown and changed through
 * `web-demo-grid-editor`. Cells hold the text as typed, for the demo to read as
 * it needs. It starts from sample data, and goes back to it on reset or when a
 * change of language translates it.
 */
export class DemoGrid<C extends DemoGridColumnSeed = DemoGridColumnSeed> {
  private nextId = 1;
  private readonly state = linkedSignal(() => this.seeded());

  readonly columns: Signal<readonly DemoGridColumn<C>[]> = computed(
    () => this.state().columns,
  );
  readonly rows: Signal<readonly DemoGridRow[]> = computed(() => this.state().rows);

  constructor(private readonly config: DemoGridConfig<C>) {}

  addColumn(): void {
    this.state.update(({ columns, rows }) => ({
      columns: [
        ...columns,
        { ...this.config.newColumn(columns.length + 1), id: this.nextId++ },
      ],
      rows: rows.map(row => ({
        ...row,
        cells: [...row.cells, this.config.newCell?.(row) ?? ''],
      })),
    }));
  }

  updateColumn(id: number, patch: Partial<C>): void {
    this.state.update(state => ({
      ...state,
      columns: state.columns.map(column =>
        column.id === id ? { ...column, ...patch } : column,
      ),
    }));
  }

  removeColumn(index: number): void {
    this.state.update(({ columns, rows }) => ({
      columns: columns.filter((_, c) => c !== index),
      rows: rows.map(row => ({ ...row, cells: row.cells.filter((_, c) => c !== index) })),
    }));
  }

  addRow(): void {
    this.state.update(state => ({
      ...state,
      rows: [
        ...state.rows,
        { ...this.config.newRow(state.rows, state.columns.length), id: this.nextId++ },
      ],
    }));
  }

  renameRow(id: number, label: string): void {
    this.state.update(state => ({
      ...state,
      rows: state.rows.map(row => (row.id === id ? { ...row, label } : row)),
    }));
  }

  updateCell(rowId: number, index: number, text: string): void {
    this.state.update(state => ({
      ...state,
      rows: state.rows.map(row =>
        row.id === rowId
          ? { ...row, cells: row.cells.map((cell, c) => (c === index ? text : cell)) }
          : row,
      ),
    }));
  }

  removeRow(id: number): void {
    this.state.update(state => ({
      ...state,
      rows: state.rows.filter(row => row.id !== id),
    }));
  }

  reset(): void {
    this.state.set(this.seeded());
  }

  private seeded(): DemoGridState<C> {
    const { columns, rows } = this.config.seed();
    this.nextId = Math.max(columns.length, rows.length) + 1;
    return {
      columns: columns.map((column, index) => ({ ...column, id: index + 1 })),
      rows: rows.map((row, index) => ({ ...row, id: index + 1 })),
    };
  }
}
