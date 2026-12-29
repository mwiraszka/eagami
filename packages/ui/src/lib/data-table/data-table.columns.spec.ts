import { axe } from 'vitest-axe';

import { Component, signal } from '@angular/core';
import { type ComponentFixture, TestBed } from '@angular/core/testing';

import {
  type DataTableColumn,
  DataTableComponent,
  type DataTableWidths,
} from './data-table.component';

interface Row {
  id: number;
  name: string;
  age: number;
  city: string;
}

const DATA: Row[] = [
  { id: 1, name: 'Alice', age: 30, city: 'Oslo' },
  { id: 2, name: 'Bob', age: 25, city: 'Lima' },
];

const COLUMN_WIDTH = 100;

@Component({
  imports: [DataTableComponent],
  template: `
    <ea-data-table
      aria-label="People"
      trackBy="id"
      [columns]="columns()"
      [data]="data"
      [resizable]="resizable()"
      [selectable]="selectable()"
      [navigable]="navigable()"
      [(widths)]="widths" />
  `,
})
class HostComponent {
  readonly data = DATA;
  readonly columns = signal<DataTableColumn<Row>[]>([
    { key: 'id', label: 'ID', sortable: true },
    { key: 'name', label: 'Name' },
    { key: 'age', label: 'Age', minWidth: 80 },
    { key: 'city', label: 'City', resizable: false },
  ]);
  readonly resizable = signal(false);
  readonly selectable = signal(false);
  readonly navigable = signal(false);
  readonly widths = signal<DataTableWidths>({});

  pin(pins: Partial<Record<string, 'start' | 'end'>>): void {
    this.columns.update(columns => columns.map(col => ({ ...col, pin: pins[col.key] })));
  }
}

describe('DataTableComponent columns', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;
  let viewWidth: number;

  function headers(): HTMLElement[] {
    return Array.from(fixture.nativeElement.querySelectorAll('th'));
  }

  function firstRow(): HTMLElement[] {
    return Array.from(fixture.nativeElement.querySelectorAll('tbody tr:first-child td'));
  }

  function handles(): HTMLElement[] {
    return Array.from(fixture.nativeElement.querySelectorAll('[role="separator"]'));
  }

  function insets(side: 'start' | 'end'): string[] {
    return firstRow().map(cell => cell.style.getPropertyValue(`inset-inline-${side}`));
  }

  async function settle(): Promise<void> {
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  }

  function pointer(
    target: EventTarget,
    type: string,
    clientX: number,
    buttons = 1,
  ): void {
    target.dispatchEvent(
      new PointerEvent(type, { bubbles: true, cancelable: true, clientX, buttons }),
    );
    fixture.detectChanges();
  }

  function clickAt(target: EventTarget, clientX: number): MouseEvent {
    const event = new MouseEvent('click', { bubbles: true, cancelable: true, clientX });
    target.dispatchEvent(event);
    fixture.detectChanges();
    return event;
  }

  function press(target: EventTarget, key: string, init: KeyboardEventInit = {}): void {
    target.dispatchEvent(
      new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, ...init }),
    );
    fixture.detectChanges();
  }

  beforeEach(() => {
    viewWidth = 1000;
    vi.spyOn(HTMLTableCellElement.prototype, 'getBoundingClientRect').mockImplementation(
      () => new DOMRect(0, 0, COLUMN_WIDTH, 40),
    );
    vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockImplementation(
      () => viewWidth,
    );
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    document.body.appendChild(fixture.nativeElement);
  });

  afterEach(() => {
    vi.restoreAllMocks();
    fixture.nativeElement.remove();
    fixture.destroy();
  });

  describe('pinned', () => {
    it('stacks the pinned columns in from each edge, header and body alike', async () => {
      host.pin({ id: 'start', name: 'start', city: 'end' });
      await settle();

      const header = headers().map(cell =>
        cell.style.getPropertyValue('inset-inline-start'),
      );

      expect(insets('start')).toEqual(['0px', '100px', '', '']);
      expect(insets('end')).toEqual(['', '', '', '0px']);
      expect(header).toEqual(insets('start'));
      expect(
        firstRow().map(cell => cell.matches('.ea-data-table__cell--pinned')),
      ).toEqual([true, true, false, true]);
    });

    it('takes the selection boxes along with the columns at the start', async () => {
      host.selectable.set(true);
      host.pin({ id: 'start' });
      await settle();

      expect(insets('start')).toEqual(['0px', '100px', '', '', '']);
    });

    it('leaves the selection boxes alone with nothing pinned at the start', async () => {
      host.selectable.set(true);
      host.pin({ city: 'end' });
      await settle();

      expect(insets('start')).toEqual(['', '', '', '', '']);
    });

    it('keeps focused cells clear of the pinned columns', async () => {
      host.pin({ id: 'start', city: 'end' });
      await settle();

      const scroll: HTMLElement = fixture.nativeElement.querySelector(
        '.ea-data-table__scroll',
      );

      expect(scroll.style.scrollPadding).toBe('0px 100px 0px 100px');
    });

    it('lets go of the columns when they would fill a narrow table', async () => {
      viewWidth = 320;
      host.pin({ id: 'start', name: 'start' });
      await settle();

      expect(insets('start')).toEqual(['', '', '', '']);
    });
  });

  describe('resizable', () => {
    beforeEach(async () => {
      host.resizable.set(true);
      await settle();
    });

    it('gives each column but those opted out a named handle with its width', async () => {
      const results = await axe(fixture.nativeElement as HTMLElement);

      expect(handles().map(handle => handle.getAttribute('aria-label'))).toEqual([
        'Resize ID',
        'Resize Name',
        'Resize Age',
      ]);
      expect(handles()[2].getAttribute('aria-valuenow')).toBe('100');
      expect(handles()[2].getAttribute('aria-valuemin')).toBe('80');
      expect(results).toHaveNoViolations();
    });

    it('keeps the handle out of the header cell’s name', () => {
      const names = headers().map(cell => {
        const id = cell.getAttribute('aria-labelledby');
        return id ? document.getElementById(id)?.textContent?.trim() : null;
      });

      expect(names).toEqual(['ID', 'Name', 'Age', null]);
    });

    it('follows a drag, holding the other columns where they are', () => {
      pointer(handles()[1], 'pointerdown', 200);
      pointer(document, 'pointermove', 250);
      const during = host.widths();
      pointer(document, 'pointerup', 250, 0);
      pointer(document, 'pointermove', 400, 0);

      expect(during).toEqual({ id: 100, name: 150, age: 100, city: 100 });
      expect(host.widths()).toEqual(during);
      expect(firstRow()[1].style.width).toBe('150px');
    });

    it('stops at the narrowest a column may be', () => {
      pointer(handles()[2], 'pointerdown', 300);
      pointer(document, 'pointermove', 100);
      pointer(document, 'pointerup', 100, 0);

      expect(host.widths()['age']).toBe(80);
    });

    it('moves the edge with two clicks in place of a drag', () => {
      pointer(handles()[1], 'pointerdown', 200);
      pointer(document, 'pointerup', 200, 0);
      clickAt(handles()[1], 200);
      const pickedUp = host.widths();
      const placing = clickAt(headers()[0].querySelector('button')!, 260);
      clickAt(document.body, 500);

      expect(pickedUp).toEqual({});
      expect(placing.defaultPrevented).toBe(true);
      expect(host.widths()['name']).toBe(160);
      expect(headers()[0].hasAttribute('aria-sort')).toBe(false);
    });

    it('puts the edge back on Escape', () => {
      pointer(handles()[1], 'pointerdown', 200);
      pointer(document, 'pointermove', 300);
      press(handles()[1], 'Escape');
      pointer(document, 'pointermove', 400);

      expect(host.widths()['name']).toBe(100);
    });

    it('resizes with the arrow keys, by more with Shift, and to the narrowest with Home', () => {
      press(handles()[1], 'ArrowRight');
      const right = host.widths()['name'];
      press(handles()[1], 'ArrowLeft', { shiftKey: true });
      const left = host.widths()['name'];
      press(handles()[1], 'Home');

      expect([right, left, host.widths()['name']]).toEqual([108, 68, 64]);
    });

    it('swaps the arrow keys in a right-to-left table and on a column pinned at the end', async () => {
      host.pin({ age: 'end' });
      await settle();
      handles()[1].style.direction = 'rtl';

      press(handles()[1], 'ArrowRight');
      press(handles()[2], 'ArrowRight');

      expect(host.widths()['name']).toBe(92);
      expect(host.widths()['age']).toBe(92);
    });

    it('makes the active header cell’s handle the only one to tab to in a grid', async () => {
      host.navigable.set(true);
      await settle();
      const before = handles().map(handle => handle.tabIndex);

      headers()[0].focus();
      press(headers()[0], 'ArrowRight');
      press(handles()[1], 'ArrowRight');

      expect(before).toEqual([0, -1, -1]);
      expect(handles().map(handle => handle.tabIndex)).toEqual([-1, 0, -1]);
      expect(host.widths()['name']).toBe(108);
      expect(document.activeElement).toBe(headers()[1]);
    });
  });

  it('holds the columns at the widths it is given', async () => {
    host.widths.set({ id: 60, name: 300 });
    await settle();
    const table: HTMLElement = fixture.nativeElement.querySelector('.ea-data-table');

    expect(firstRow().map(cell => cell.style.width)).toEqual(['60px', '300px', '', '']);
    expect(table.classList).toContain('ea-data-table--part-sized');
    expect(handles()).toEqual([]);
  });
});
