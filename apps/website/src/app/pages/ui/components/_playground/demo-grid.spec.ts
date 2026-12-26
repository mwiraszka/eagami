import { signal } from '@angular/core';

import {
  DemoGrid,
  type DemoGridColumnSeed,
  type DemoGridConfig,
  type DemoGridRowSeed,
  cellNumber,
} from './demo-grid';

interface Samples {
  columns: DemoGridColumnSeed[];
  rows: DemoGridRowSeed[];
}

describe('DemoGrid', () => {
  const samples = signal<Samples>({ columns: [], rows: [] });

  function setup(config: Partial<DemoGridConfig<DemoGridColumnSeed>> = {}): DemoGrid {
    return new DemoGrid({
      seed: samples,
      newColumn: position => ({ label: `Day ${position}` }),
      newRow: (rows, columnCount) => ({
        label: `Trail ${rows.length + 1}`,
        cells: Array.from({ length: columnCount }, () => '0'),
      }),
      ...config,
    });
  }

  const cells = (grid: DemoGrid) => grid.rows().map(row => row.cells);
  const columnLabels = (grid: DemoGrid) => grid.columns().map(column => column.label);
  const rowLabels = (grid: DemoGrid) => grid.rows().map(row => row.label);

  beforeEach(() => {
    samples.set({
      columns: [{ label: 'Mon' }, { label: 'Tue' }, { label: 'Wed' }],
      rows: [
        { label: 'Lake', cells: ['1', '2', '3'] },
        { label: 'Ridge', cells: ['4', '5', '6'] },
      ],
    });
  });

  it('numbers the sample columns and rows', () => {
    const grid = setup();

    expect(grid.columns().map(column => column.id)).toEqual([1, 2, 3]);
    expect(grid.rows().map(row => row.id)).toEqual([1, 2]);
  });

  it('adds a column with a blank cell in every row', () => {
    const grid = setup();

    grid.addColumn();

    expect(columnLabels(grid)).toEqual(['Mon', 'Tue', 'Wed', 'Day 4']);
    expect(cells(grid)).toEqual([
      ['1', '2', '3', ''],
      ['4', '5', '6', ''],
    ]);
  });

  it('fills the cells of a new column from their rows when told how', () => {
    const grid = setup({ newCell: row => row.label });

    grid.addColumn();

    expect(cells(grid).map(row => row[3])).toEqual(['Lake', 'Ridge']);
  });

  it('removes a column along with its cells', () => {
    const grid = setup();

    grid.removeColumn(1);

    expect(columnLabels(grid)).toEqual(['Mon', 'Wed']);
    expect(cells(grid)).toEqual([
      ['1', '3'],
      ['4', '6'],
    ]);
  });

  it('adds a row as wide as the columns there are', () => {
    const grid = setup();
    grid.removeColumn(0);

    grid.addRow();

    expect(rowLabels(grid)).toEqual(['Lake', 'Ridge', 'Trail 3']);
    expect(cells(grid)[2]).toEqual(['0', '0']);
  });

  it('gives added rows and columns ids of their own', () => {
    const grid = setup();

    grid.addRow();
    grid.addColumn();
    grid.addRow();

    expect(grid.rows().map(row => row.id)).toEqual([1, 2, 4, 6]);
    expect(grid.columns().map(column => column.id)).toEqual([1, 2, 3, 5]);
  });

  it('edits one column, row or cell at a time', () => {
    const grid = setup();

    grid.updateColumn(2, { label: 'Tuesday' });
    grid.renameRow(2, 'Summit');
    grid.updateCell(1, 2, '9');

    expect(columnLabels(grid)).toEqual(['Mon', 'Tuesday', 'Wed']);
    expect(rowLabels(grid)).toEqual(['Lake', 'Summit']);
    expect(cells(grid)).toEqual([
      ['1', '2', '9'],
      ['4', '5', '6'],
    ]);
  });

  it('removes a row', () => {
    const grid = setup();

    grid.removeRow(1);

    expect(rowLabels(grid)).toEqual(['Ridge']);
  });

  it('goes back to the samples on reset', () => {
    const grid = setup();
    grid.removeRow(1);
    grid.addColumn();

    grid.reset();

    expect(columnLabels(grid)).toEqual(['Mon', 'Tue', 'Wed']);
    expect(rowLabels(grid)).toEqual(['Lake', 'Ridge']);
  });

  it('follows the samples when they are translated', () => {
    const grid = setup();
    grid.renameRow(1, 'Summit');

    samples.set({ columns: [{ label: 'Lun' }], rows: [{ label: 'Lac', cells: ['1'] }] });

    expect(columnLabels(grid)).toEqual(['Lun']);
    expect(rowLabels(grid)).toEqual(['Lac']);
  });
});

describe('cellNumber', () => {
  it.each([
    ['12', 12],
    [' -1.5 ', -1.5],
    ['0', 0],
  ])('reads %j as a number', (text, value) => {
    expect(cellNumber(text)).toBe(value);
  });

  it.each(['', '  ', '-', '1a', 'Infinity', undefined])('reads %j as blank', text => {
    expect(cellNumber(text)).toBeNull();
  });
});
