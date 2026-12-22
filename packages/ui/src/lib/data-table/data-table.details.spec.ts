import { Component, signal } from '@angular/core';
import { type ComponentFixture, TestBed } from '@angular/core/testing';

import {
  type DataTableColumn,
  DataTableComponent,
  type DataTableSortState,
} from './data-table.component';

interface Book {
  id: number;
  title: string;
  pages: number;
  blurb: string;
}

const COLUMNS: DataTableColumn<Book>[] = [
  { key: 'title', label: 'Title', sortable: true },
  { key: 'pages', label: 'Pages', sortable: true },
];

const BOOKS: Book[] = [
  { id: 1, title: 'Moss and Stone', pages: 320, blurb: 'A walk across the moors.' },
  { id: 2, title: 'Night Garden', pages: 180, blurb: 'Flowers that open after dark.' },
  { id: 3, title: 'Tide Tables', pages: 240, blurb: 'A year on a small island.' },
];

@Component({
  imports: [DataTableComponent],
  template: `
    <ea-data-table
      trackBy="id"
      [columns]="columns"
      [data]="data"
      [selectable]="selectable()"
      [navigable]="navigable()"
      [loading]="loading()"
      [striped]="true"
      [expandOne]="expandOne()"
      [(expanded)]="expanded"
      [(sort)]="sort">
      <ng-template
        #rowDetail
        let-book>
        <p class="blurb">{{ book.blurb }}</p>
      </ng-template>
    </ea-data-table>
  `,
})
class HostComponent {
  readonly columns = COLUMNS;
  readonly data = BOOKS;
  readonly selectable = signal(false);
  readonly navigable = signal(false);
  readonly loading = signal(false);
  readonly expandOne = signal(false);
  readonly expanded = signal<readonly (string | number)[]>([]);
  readonly sort = signal<DataTableSortState>({ column: '', direction: null });
}

describe('DataTableComponent row details', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;

  function element(): HTMLElement {
    return fixture.nativeElement;
  }

  function toggles(): HTMLButtonElement[] {
    return Array.from(element().querySelectorAll('.ea-data-table__toggle'));
  }

  function bodyRows(): HTMLTableRowElement[] {
    return Array.from(element().querySelectorAll('.ea-data-table__body tr'));
  }

  function rowText(): string[] {
    return bodyRows().map(row =>
      row.classList.contains('ea-data-table__row--detail')
        ? `detail: ${row.textContent?.trim()}`
        : (row.querySelector('td:nth-child(2)')?.textContent?.trim() ?? ''),
    );
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HostComponent],
    }).compileComponents();
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    document.body.appendChild(element());
    fixture.detectChanges();
  });

  afterEach(() => {
    element().remove();
    fixture.destroy();
  });

  it('leads each row with a collapsed toggle named after the row', () => {
    const [first] = toggles();

    expect(toggles()).toHaveLength(3);
    expect(first.getAttribute('aria-expanded')).toBe('false');
    expect(first.getAttribute('aria-label')).toBe('Details for Moss and Stone');
    expect(first.hasAttribute('aria-controls')).toBe(false);
  });

  it('heads the toggle column with a hidden label', () => {
    const header = element().querySelector('th.ea-data-table__cell--toggle');

    expect(header?.textContent?.trim()).toBe('Details');
  });

  it('opens a row’s detail below it and reports it through expanded', () => {
    toggles()[1].click();
    fixture.detectChanges();

    const detail = bodyRows()[2];

    expect(rowText()).toEqual([
      'Moss and Stone',
      'Night Garden',
      'detail: Flowers that open after dark.',
      'Tide Tables',
    ]);
    expect(host.expanded()).toEqual([2]);
    expect(toggles()[1].getAttribute('aria-expanded')).toBe('true');
    expect(toggles()[1].getAttribute('aria-controls')).toBe(detail.id);
    expect(detail.querySelector('td')?.getAttribute('colspan')).toBe('3');
  });

  it('closes an open detail when its toggle is pressed again', () => {
    toggles()[0].click();
    fixture.detectChanges();

    toggles()[0].click();
    fixture.detectChanges();

    expect(host.expanded()).toEqual([]);
    expect(element().querySelector('.ea-data-table__row--detail')).toBeNull();
  });

  it('opens the details named by expanded', () => {
    host.expanded.set([1, 3]);
    fixture.detectChanges();

    expect(element().querySelectorAll('.ea-data-table__row--detail')).toHaveLength(2);
  });

  it('keeps several details open, or one when expandOne is set', () => {
    toggles()[0].click();
    toggles()[2].click();
    fixture.detectChanges();
    const several = host.expanded();

    host.expandOne.set(true);
    fixture.detectChanges();
    toggles()[1].click();
    fixture.detectChanges();

    expect(several).toEqual([1, 3]);
    expect(host.expanded()).toEqual([2]);
  });

  it('keeps a detail with its row when the table is sorted', () => {
    toggles()[0].click();
    fixture.detectChanges();

    host.sort.set({ column: 'pages', direction: 'asc' });
    fixture.detectChanges();

    expect(rowText()).toEqual([
      'Night Garden',
      'Tide Tables',
      'Moss and Stone',
      'detail: A walk across the moors.',
    ]);
  });

  it('shows no details while loading, leaving room for the toggle column', () => {
    host.expanded.set([1]);
    host.loading.set(true);
    fixture.detectChanges();

    const placeholder = element().querySelector('.ea-data-table__row--placeholder');

    expect(element().querySelector('.ea-data-table__row--detail')).toBeNull();
    expect(placeholder?.querySelectorAll('td')).toHaveLength(3);
  });

  it('stripes a detail with its row', () => {
    host.expanded.set([2]);
    fixture.detectChanges();

    const striped = bodyRows().map(row =>
      row.classList.contains('ea-data-table__row--even'),
    );

    expect(striped).toEqual([false, true, true, false]);
  });

  it('puts the selection boxes after the toggles', () => {
    host.selectable.set(true);
    fixture.detectChanges();

    const firstRowCells = Array.from(bodyRows()[0].children).map(cell => cell.className);

    expect(firstRowCells[0]).toContain('ea-data-table__cell--toggle');
    expect(firstRowCells[1]).toContain('ea-data-table__cell--select');
  });

  describe('in grid keyboard mode', () => {
    function press(key: string): void {
      element()
        .querySelector('table')!
        .dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
      fixture.detectChanges();
    }

    function focused(): string | null {
      return document.activeElement?.getAttribute('data-ea-cell') ?? null;
    }

    beforeEach(() => {
      host.navigable.set(true);
      host.expanded.set([1]);
      fixture.detectChanges();
    });

    it('steps from a row onto its detail and on to the next row', () => {
      element().querySelector<HTMLElement>('[data-ea-cell="1-2"]')!.focus();

      press('ArrowDown');
      const onDetail = focused();
      press('ArrowDown');

      expect(onDetail).toBe('2-detail');
      expect(focused()).toBe('3-2');
    });

    it('makes the toggle the first cell of its row', () => {
      const toggle = element().querySelector('[data-ea-cell="1-0"]');

      expect(toggle?.classList).toContain('ea-data-table__toggle');
    });
  });
});

@Component({
  imports: [DataTableComponent],
  template: `
    <ea-data-table
      [columns]="columns"
      [data]="data">
      <ng-template #rowDetail>Detail</ng-template>
    </ea-data-table>
  `,
})
class UntrackedHostComponent {
  readonly columns = COLUMNS;
  readonly data = BOOKS;
}

describe('DataTableComponent row details without trackBy', () => {
  it('asks for trackBy, which keys the expanded rows', () => {
    const fixture = TestBed.createComponent(UntrackedHostComponent);

    expect(() => fixture.detectChanges()).toThrow(/trackBy/);
  });
});
