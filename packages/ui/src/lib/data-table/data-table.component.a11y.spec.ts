import { axe } from 'vitest-axe';

import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { type DataTableColumn, DataTableComponent } from './data-table.component';

interface TestRow {
  id: number;
  name: string;
  age: number;
}

const TEST_COLUMNS: DataTableColumn<TestRow>[] = [
  { key: 'id', label: 'ID', sortable: true, width: '60px' },
  { key: 'name', label: 'Name', sortable: true },
  { key: 'age', label: 'Age', sortable: true, align: 'right' },
];

const TEST_DATA: TestRow[] = [
  { id: 1, name: 'Alice', age: 30 },
  { id: 2, name: 'Bob', age: 25 },
  { id: 3, name: 'Charlie', age: 35 },
];

@Component({
  imports: [DataTableComponent],
  template: `
    <ea-data-table
      [columns]="columns"
      [data]="data"
      [sizingRows]="sizingRows"
      [rowHref]="rowHref"
      [clickable]="clickable"
      [navigable]="navigable"
      [loading]="loading"
      [trackBy]="trackBy"
      [selectable]="selectable"
      [selection]="selection" />
  `,
})
class HostComponent {
  columns: DataTableColumn<TestRow>[] = TEST_COLUMNS;
  data: TestRow[] = TEST_DATA;
  sizingRows: TestRow[] = [];
  rowHref: ((row: TestRow) => string | null) | undefined = undefined;
  clickable = false;
  navigable = false;
  loading = false;
  trackBy: keyof TestRow = 'id';
  selectable = false;
  selection: number[] = [];
}

describe('DataTableComponent a11y', () => {
  async function render(setup?: (host: HostComponent) => void) {
    await TestBed.configureTestingModule({
      imports: [HostComponent],
    }).compileComponents();
    const fixture = TestBed.createComponent(HostComponent);
    setup?.(fixture.componentInstance);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }

  it('has no detectable violations with rows of data', async () => {
    const el = await render();

    const results = await axe(el);

    expect(results).toHaveNoViolations();
  });

  it('has no detectable violations in the empty state', async () => {
    const el = await render(host => (host.data = []));

    const results = await axe(el);

    expect(results).toHaveNoViolations();
  });

  it('has no detectable violations as a navigable grid', async () => {
    const el = await render(host => (host.navigable = true));

    const results = await axe(el);

    expect(results).toHaveNoViolations();
  });

  it('has no detectable violations with row links', async () => {
    const el = await render(host => {
      host.rowHref = row => `/rows/${row.id}`;
      host.clickable = true;
    });

    const results = await axe(el);

    expect(results).toHaveNoViolations();
  });

  it('has no detectable violations while loading', async () => {
    const el = await render(host => {
      host.loading = true;
      host.sizingRows = TEST_DATA;
    });

    const results = await axe(el);

    expect(results).toHaveNoViolations();
  });

  it('has no detectable violations while loading as a navigable grid', async () => {
    const el = await render(host => {
      host.loading = true;
      host.navigable = true;
    });

    const results = await axe(el);

    expect(results).toHaveNoViolations();
  });

  it('has no detectable violations with some rows selected', async () => {
    const el = await render(host => {
      host.selectable = true;
      host.selection = [2];
    });

    const results = await axe(el);

    expect(results).toHaveNoViolations();
  });

  it('has no detectable violations with rows selected in a navigable grid', async () => {
    const el = await render(host => {
      host.selectable = true;
      host.selection = [1, 2, 3];
      host.navigable = true;
      host.clickable = true;
    });

    const results = await axe(el);

    expect(results).toHaveNoViolations();
  });

  it('has no detectable violations with nothing to select', async () => {
    const el = await render(host => {
      host.selectable = true;
      host.data = [];
    });

    const results = await axe(el);

    expect(results).toHaveNoViolations();
  });

  it('has no detectable violations while loading with selection', async () => {
    const el = await render(host => {
      host.selectable = true;
      host.loading = true;
      host.sizingRows = TEST_DATA;
    });

    const results = await axe(el);

    expect(results).toHaveNoViolations();
  });

  it('has no detectable violations with sizing rows', async () => {
    const el = await render(host => {
      host.sizingRows = [
        { id: 999, name: 'Bartholomew Montgomery-Fitzgerald', age: 100 },
      ];
      host.navigable = true;
    });

    const results = await axe(el);

    expect(results).toHaveNoViolations();
  });
});

@Component({
  imports: [DataTableComponent],
  template: `
    <ea-data-table
      trackBy="id"
      [columns]="columns"
      [data]="data"
      [navigable]="navigable"
      [selectable]="true"
      [expanded]="[2]">
      <ng-template
        #rowDetail
        let-row>
        {{ row.name }} joined last spring.
      </ng-template>
    </ea-data-table>
  `,
})
class DetailHostComponent {
  columns = TEST_COLUMNS;
  data = TEST_DATA;
  navigable = false;
}

describe('DataTableComponent a11y with row details', () => {
  it.each([false, true])(
    'has no detectable violations with a detail open, navigable %s',
    async navigable => {
      const fixture = TestBed.createComponent(DetailHostComponent);
      fixture.componentInstance.navigable = navigable;
      fixture.detectChanges();

      const results = await axe(fixture.nativeElement as HTMLElement);

      expect(results).toHaveNoViolations();
    },
  );
});
