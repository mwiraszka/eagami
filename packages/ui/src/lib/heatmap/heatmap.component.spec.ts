import { type ComponentFixture, TestBed } from '@angular/core/testing';

import { type HeatmapCellEvent, HeatmapComponent } from './heatmap.component';

const ROWS = ['2023', '2024', '2025'];
const COLUMNS = ['Q1', 'Q2', 'Q3', 'Q4'];
const VALUES: (number | null)[][] = [
  [1, -2, 3, 4],
  [-4, 0, 2, NaN],
  [2, null, 1],
];

describe('HeatmapComponent', () => {
  let fixture: ComponentFixture<HeatmapComponent>;
  let el: HTMLElement;

  function query<T extends Element>(selector: string): T | null {
    return el.querySelector<T>(selector);
  }

  function queryAll(selector: string): Element[] {
    return Array.from(el.querySelectorAll(selector));
  }

  function plot(): HTMLElement {
    return query<HTMLElement>('.ea-heatmap__plot')!;
  }

  function cells(): SVGRectElement[] {
    return queryAll('.ea-heatmap__cell') as SVGRectElement[];
  }

  function mixes(): string[] {
    return cells().map(cell => cell.style.getPropertyValue('--ea-heatmap-mix'));
  }

  function attr(element: Element, name: string): number {
    return Number(element.getAttribute(name));
  }

  function texts(selector: string): (string | undefined)[] {
    return queryAll(selector).map(node => node.textContent?.trim());
  }

  function live(): string | undefined {
    return query('.ea-heatmap__live')?.textContent?.trim();
  }

  function press(key: string, init: KeyboardEventInit = {}): KeyboardEvent {
    const event = new KeyboardEvent('keydown', {
      key,
      bubbles: true,
      cancelable: true,
      ...init,
    });
    plot().dispatchEvent(event);
    fixture.detectChanges();
    return event;
  }

  function set(name: string, value: unknown): void {
    fixture.componentRef.setInput(name, value);
    fixture.detectChanges();
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeatmapComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(HeatmapComponent);
    fixture.componentRef.setInput('rows', ROWS);
    fixture.componentRef.setInput('columns', COLUMNS);
    fixture.componentRef.setInput('values', VALUES);
    fixture.detectChanges();
    el = fixture.nativeElement;

    // happy-dom cannot hit-test, so report the tooltip anchor as the topmost element
    // rather than letting the tooltip's occlusion check hide every bubble
    document.elementFromPoint = () => el.querySelector('.ea-heatmap__anchor');
  });

  afterEach(() => {
    document.querySelectorAll('.ea-tooltip').forEach(tip => tip.remove());
  });

  describe('Rendering', () => {
    it('draws a cell for every value and leaves missing ones empty', () => {
      expect(cells()).toHaveLength(9);
    });

    it('lays the cells out in rows and columns of equal size', () => {
      const [first, second, , , rowTwo] = cells();

      expect(attr(second, 'y')).toBe(attr(first, 'y'));
      expect(attr(second, 'x') - attr(first, 'x')).toBeCloseTo(attr(first, 'width'));
      expect(attr(rowTwo, 'x')).toBe(attr(first, 'x'));
      expect(attr(rowTwo, 'y') - attr(first, 'y')).toBeCloseTo(attr(first, 'height'));
    });

    it('places each value along a sequential scale from the lowest to the highest', () => {
      expect(mixes()).toEqual([
        '62.5%',
        '25%',
        '87.5%',
        '100%',
        '0%',
        '50%',
        '75%',
        '75%',
        '62.5%',
      ]);
      expect(queryAll('.ea-heatmap__cell--below')).toHaveLength(0);
    });

    it('runs a diverging scale out from the midpoint, marking values below it', () => {
      set('scale', 'diverging');

      expect(mixes()).toEqual([
        '25%',
        '50%',
        '75%',
        '100%',
        '100%',
        '0%',
        '50%',
        '50%',
        '25%',
      ]);
      expect(
        cells().map(cell => cell.classList.contains('ea-heatmap__cell--below')),
      ).toEqual([false, true, false, false, true, false, false, false, false]);
      expect(query('.ea-heatmap')!.classList).toContain('ea-heatmap--diverging');
    });

    it('reaches as far either side of a custom midpoint as the farther end', () => {
      set('scale', 'diverging');
      set('midpoint', 2);

      expect(mixes().slice(0, 4)).toEqual(['16.7%', '66.7%', '16.7%', '33.3%']);
    });

    it('clamps values beyond a fixed min and max to the ends of the scale', () => {
      set('min', 0);
      set('max', 2);

      expect(mixes().slice(0, 4)).toEqual(['50%', '0%', '100%', '100%']);
    });

    it('labels the legend with the ends of the scale, and its midpoint when diverging', () => {
      expect(texts('.ea-heatmap__legend-stop')).toEqual(['-4', '4']);
      expect(query('.ea-heatmap__legend')?.getAttribute('aria-hidden')).toBe('true');

      set('scale', 'diverging');

      expect(texts('.ea-heatmap__legend-stop')).toEqual(['-4', '0', '4']);
    });

    it('omits the legend when showLegend is false', () => {
      set('showLegend', false);

      expect(query('.ea-heatmap__legend')).toBeNull();
    });

    it('prints each value in its cell when showValues is true', () => {
      expect(queryAll('.ea-heatmap__value')).toHaveLength(0);

      set('showValues', true);

      expect(texts('.ea-heatmap__value')).toEqual([
        '1',
        '-2',
        '3',
        '4',
        '-4',
        '0',
        '2',
        '2',
        '1',
      ]);
    });

    it('places each printed value on the scale with its cell, so its text contrasts', () => {
      set('showValues', true);
      set('scale', 'diverging');

      const values = queryAll('.ea-heatmap__value') as unknown as SVGTextElement[];

      expect(
        values.map(value => value.style.getPropertyValue('--ea-heatmap-mix')),
      ).toEqual(mixes());
      expect(
        values.map(value => value.classList.contains('ea-heatmap__value--below')),
      ).toEqual([false, true, false, false, true, false, false, false, false]);
    });

    it('prints no value in a cell too small to hold it', () => {
      set('showValues', true);
      set('height', 60);

      expect(queryAll('.ea-heatmap__value')).toHaveLength(0);
    });

    it('labels every row and column', () => {
      expect(texts('.ea-heatmap__axis')).toEqual([...ROWS, ...COLUMNS]);
    });

    it('thins crowded column labels', () => {
      const columns = Array.from({ length: 60 }, (_, i) => `Week ${i + 1}`);
      set('columns', columns);
      set(
        'values',
        ROWS.map(() => columns.map((_, i) => i)),
      );

      const labels = queryAll('.ea-heatmap__axis[text-anchor="middle"]');
      expect(labels.length).toBeGreaterThan(1);
      expect(labels.length).toBeLessThan(60);
    });

    it('turns the column labels with xLabelOrientation', () => {
      set('xLabelOrientation', 'vertical');

      const label = queryAll('.ea-heatmap__axis').find(
        t => t.textContent?.trim() === 'Q1',
      )!;
      expect(label.getAttribute('transform')).toContain('rotate(-90');
    });

    it('applies custom scale colors', () => {
      set('color', 'var(--color-chart-3)');
      set('lowColor', 'var(--color-chart-2)');
      set('highColor', 'var(--color-chart-1)');
      const root = query<HTMLElement>('.ea-heatmap')!;

      expect(root.style.getPropertyValue('--ea-heatmap-color')).toBe(
        'var(--color-chart-3)',
      );
      expect(root.style.getPropertyValue('--ea-heatmap-low-color')).toBe(
        'var(--color-chart-2)',
      );
      expect(root.style.getPropertyValue('--ea-heatmap-high-color')).toBe(
        'var(--color-chart-1)',
      );
    });

    it('applies the size and animation classes', () => {
      set('size', 'lg');
      set('animation', 'cascade');
      const root = query('.ea-heatmap')!;

      expect(root.classList).toContain('ea-heatmap--lg');
      expect(root.classList).toContain('ea-heatmap--animate-cascade');
    });

    it('sweeps the cascade in from the top-left corner', () => {
      const delays = cells().map(cell =>
        parseFloat(cell.style.getPropertyValue('--ea-chart-delay')),
      );

      expect(delays[0]).toBe(0);
      expect(delays[1]).toBeCloseTo(delays[4]);
      expect(delays[8]).toBeGreaterThan(delays[1]);
    });

    it('uses custom formatting', () => {
      set('formatValue', (value: number) => `${value}%`);
      press('ArrowRight');

      expect(live()).toBe('2023, Q1: 1%');
      expect(texts('.ea-heatmap__legend-stop')).toEqual(['-4%', '4%']);
    });
  });

  describe('Empty state', () => {
    it('shows the localized no-data message when no cell has a value', () => {
      set('values', [[null, NaN]]);
      const empty = query('.ea-heatmap__empty')!;

      expect(empty.textContent?.trim()).toBe('No data');
      expect(empty.getAttribute('role')).toBe('img');
      expect(empty.getAttribute('aria-label')).toBe('Heatmap');
      expect(plot()).toBeNull();
    });
  });

  describe('ARIA', () => {
    it('exposes the plot as a focusable group named "Heatmap" by default', () => {
      expect(plot().getAttribute('role')).toBe('group');
      expect(plot().getAttribute('tabindex')).toBe('0');
      expect(plot().getAttribute('aria-label')).toBe('Heatmap');
    });

    it('takes its name from aria-label', () => {
      set('aria-label', 'Quarterly returns');

      expect(plot().getAttribute('aria-label')).toBe('Quarterly returns');
    });

    it('prefers aria-labelledby over aria-label', () => {
      set('aria-label', 'Quarterly returns');

      set('aria-labelledby', 'returns-title');

      expect(plot().getAttribute('aria-labelledby')).toBe('returns-title');
      expect(plot().hasAttribute('aria-label')).toBe(false);
    });

    it('carries every value in the data table, with a dash for an empty cell', () => {
      const headers = queryAll('.ea-heatmap__table thead tr > *').map(cell =>
        cell.textContent?.trim(),
      );
      const rows = queryAll('.ea-heatmap__table tbody tr').map(row =>
        Array.from(row.children).map(cell => cell.textContent?.trim()),
      );

      expect(headers).toEqual(['', 'Q1', 'Q2', 'Q3', 'Q4']);
      expect(rows).toEqual([
        ['2023', '1', '-2', '3', '4'],
        ['2024', '-4', '0', '2', '–'],
        ['2025', '2', '–', '1', '–'],
      ]);
      expect(queryAll('.ea-heatmap__table tbody th[scope="row"]')).toHaveLength(3);
    });
  });

  describe('Keyboard', () => {
    it('highlights the top-left cell on focus', () => {
      plot().dispatchEvent(new FocusEvent('focus'));
      fixture.detectChanges();

      expect(live()).toBe('2023, Q1: 1');
    });

    it('moves across and down the grid with the arrows, stopping at the edges', () => {
      press('ArrowRight');
      for (let i = 0; i < 5; i++) {
        press('ArrowRight');
      }

      expect(live()).toBe('2023, Q4: 4');

      for (let i = 0; i < 3; i++) {
        press('ArrowDown');
      }

      expect(live()).toBe('2025, Q4: No data');

      press('ArrowLeft');
      press('ArrowUp');

      expect(live()).toBe('2024, Q3: 2');
    });

    it('jumps to the ends of the row with Home and End, and the corners with Ctrl', () => {
      press('ArrowDown');
      press('ArrowDown');
      press('End');

      expect(live()).toBe('2024, Q4: No data');

      press('Home');

      expect(live()).toBe('2024, Q1: -4');

      press('End', { ctrlKey: true });

      expect(live()).toBe('2025, Q4: No data');

      press('Home', { ctrlKey: true });

      expect(live()).toBe('2023, Q1: 1');
    });

    it('outlines the highlighted cell', () => {
      expect(query('.ea-heatmap__marker')).toBeNull();

      press('ArrowRight');
      press('ArrowDown');
      const marker = query('.ea-heatmap__marker')!;
      const cell = cells()[4];

      expect(attr(marker, 'x')).toBeCloseTo(attr(cell, 'x') + 1);
      expect(attr(marker, 'y')).toBeCloseTo(attr(cell, 'y') + 1);
    });

    it('shows the row as the tooltip title and the column with its value', () => {
      press('ArrowRight');
      press('ArrowRight');

      expect(
        document.querySelector('.ea-heatmap__tooltip-title')?.textContent?.trim(),
      ).toBe('2023');
      expect(
        document.querySelector('.ea-heatmap__tooltip-name')?.textContent?.trim(),
      ).toBe('Q2');
      expect(
        document.querySelector('.ea-heatmap__tooltip-value')?.textContent?.trim(),
      ).toBe('-2');
    });

    it('clears the highlight on Escape', () => {
      press('ArrowRight');
      press('Escape');

      expect(live()).toBe('');
      expect(query('.ea-heatmap__marker')).toBeNull();
      expect(document.querySelector('.ea-tooltip')).toBeNull();
    });

    it('ignores unrelated keys', () => {
      press('ArrowRight');
      const event = press('a');

      expect(event.defaultPrevented).toBe(false);
      expect(live()).toBe('2023, Q1: 1');
    });
  });

  describe('Outputs', () => {
    it('emits cellClick for the highlighted cell on Enter, empty or not', () => {
      const clicks: HeatmapCellEvent[] = [];
      fixture.componentInstance.cellClick.subscribe(e => clicks.push(e));
      press('ArrowRight');
      press('ArrowRight');

      press('Enter');
      press('End', { ctrlKey: true });
      press(' ');

      expect(clicks).toEqual([
        { row: 0, column: 1, rowLabel: '2023', columnLabel: 'Q2', value: -2 },
        { row: 2, column: 3, rowLabel: '2025', columnLabel: 'Q4', value: null },
      ]);
    });

    it('emits activeCellChange as the highlight moves and clears', () => {
      const changes: (HeatmapCellEvent | null)[] = [];
      fixture.componentInstance.activeCellChange.subscribe(e => changes.push(e));

      press('ArrowRight');
      press('ArrowDown');
      press('Escape');

      expect(changes.map(c => (c ? `${c.rowLabel} ${c.columnLabel}` : null))).toEqual([
        '2023 Q1',
        '2024 Q1',
        null,
      ]);
    });
  });

  describe('Pointer', () => {
    function svg(): SVGSVGElement {
      return query<SVGSVGElement>('.ea-heatmap__svg')!;
    }

    function pointer(type: string, x: number, y: number): void {
      svg().dispatchEvent(
        new MouseEvent(type, { clientX: x, clientY: y, bubbles: true }),
      );
      fixture.detectChanges();
    }

    function center(i: number): [number, number] {
      const cell = cells()[i];
      return [
        attr(cell, 'x') + attr(cell, 'width') / 2,
        attr(cell, 'y') + attr(cell, 'height') / 2,
      ];
    }

    it('highlights the cell under the pointer', () => {
      pointer('pointermove', ...center(7));

      expect(live()).toBe('2025, Q1: 2');
    });

    it('highlights nothing outside the grid', () => {
      pointer('pointermove', 0, 0);

      expect(live()).toBe('');
    });

    it('emits cellClick on click and clears on pointerleave', () => {
      const clicks: HeatmapCellEvent[] = [];
      fixture.componentInstance.cellClick.subscribe(e => clicks.push(e));
      pointer('pointerdown', ...center(3));

      svg().dispatchEvent(new MouseEvent('click', { bubbles: true }));
      pointer('pointerleave', 0, 0);

      expect(clicks.map(c => c.value)).toEqual([4]);
      expect(live()).toBe('');
    });
  });
});
