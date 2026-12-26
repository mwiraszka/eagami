import { signal } from '@angular/core';

import { DemoRows, valueOptions } from './demo-rows';

interface Tree {
  name: string;
  evergreen: boolean;
}

describe('DemoRows', () => {
  const samples = signal<Tree[]>([]);

  function setup(): DemoRows<Tree> {
    return new DemoRows<Tree>(samples, id => ({ name: `Tree ${id}`, evergreen: false }));
  }

  beforeEach(() => {
    samples.set([
      { name: 'Oak', evergreen: false },
      { name: 'Pine', evergreen: true },
    ]);
  });

  it('numbers the sample rows', () => {
    expect(setup().items()).toEqual([
      { id: 1, name: 'Oak', evergreen: false },
      { id: 2, name: 'Pine', evergreen: true },
    ]);
  });

  it('appends a blank row, or the one given', () => {
    const rows = setup();
    rows.items();

    rows.add();
    rows.add({ name: 'Yew', evergreen: true });

    expect(rows.items().slice(2)).toEqual([
      { id: 3, name: 'Tree 3', evergreen: false },
      { id: 4, name: 'Yew', evergreen: true },
    ]);
  });

  it('numbers a row added before the samples were ever read', () => {
    const rows = setup();

    rows.add();

    expect(rows.items().map(row => row.id)).toEqual([1, 2, 3]);
  });

  it('never reuses the id of a removed row', () => {
    const rows = setup();
    rows.add();
    rows.remove(3);

    rows.add();

    expect(rows.items().map(row => row.id)).toEqual([1, 2, 4]);
  });

  it('changes only the row it is given', () => {
    const rows = setup();

    rows.update(2, { name: 'Larch' });

    expect(rows.items().map(row => row.name)).toEqual(['Oak', 'Larch']);
  });

  it('ticks one row at most when a field is exclusive', () => {
    const rows = setup();

    rows.updateOnly(1, 'evergreen');

    expect(rows.items().map(row => row.evergreen)).toEqual([true, false]);
  });

  it('goes back to the samples on reset', () => {
    const rows = setup();
    rows.remove(1);
    rows.add();

    rows.reset();
    rows.add();

    expect(rows.items().map(row => [row.id, row.name])).toEqual([
      [1, 'Oak'],
      [2, 'Pine'],
      [3, 'Tree 3'],
    ]);
  });

  it('follows the samples when they are translated', () => {
    const rows = setup();
    rows.update(1, { name: 'Elm' });

    samples.set([{ name: 'Chêne', evergreen: false }]);

    expect(rows.items()).toEqual([{ id: 1, name: 'Chêne', evergreen: false }]);
  });
});

describe('valueOptions', () => {
  it('labels each choice with its value', () => {
    expect(valueOptions(['sm', 'md'])).toEqual([
      { value: 'sm', label: 'sm' },
      { value: 'md', label: 'md' },
    ]);
  });
});
