import { type ComponentFixture, TestBed } from '@angular/core/testing';

import {
  ScatterChartComponent,
  type ScatterChartPointEvent,
  type ScatterChartSeries,
} from './scatter-chart.component';

const SERIES: ScatterChartSeries[] = [
  {
    name: 'Equities',
    points: [
      { x: 18, y: 9, label: 'Growth' },
      { x: 12, y: 7, label: 'Value' },
      { x: NaN, y: 5, label: 'Unpriced' },
      { x: 22, y: 11, label: 'Small cap' },
    ],
  },
  {
    name: 'Bonds',
    points: [
      { x: 4, y: 3, label: 'Treasuries' },
      { x: 7, y: 5, label: 'Corporates' },
    ],
  },
];

describe('ScatterChartComponent', () => {
  let fixture: ComponentFixture<ScatterChartComponent>;
  let el: HTMLElement;

  function query<T extends Element>(selector: string): T | null {
    return el.querySelector<T>(selector);
  }

  function queryAll(selector: string): Element[] {
    return Array.from(el.querySelectorAll(selector));
  }

  function plot(): HTMLElement {
    return query<HTMLElement>('.ea-scatter-chart__plot')!;
  }

  // In draw order: Growth, Value, Small cap, Treasuries, Corporates
  function points(): SVGCircleElement[] {
    return queryAll('.ea-scatter-chart__point') as SVGCircleElement[];
  }

  function attr(element: Element, name: string): number {
    return Number(element.getAttribute(name));
  }

  function live(): string | undefined {
    return query('.ea-scatter-chart__live')?.textContent?.trim();
  }

  function press(key: string): KeyboardEvent {
    const event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true });
    plot().dispatchEvent(event);
    fixture.detectChanges();
    return event;
  }

  function set(name: string, value: unknown): void {
    fixture.componentRef.setInput(name, value);
    fixture.detectChanges();
  }

  function tooltipRows(): string[] {
    return Array.from(document.querySelectorAll('.ea-scatter-chart__tooltip-row')).map(
      row =>
        Array.from(row.children)
          .map(cell => cell.textContent?.trim())
          .filter(Boolean)
          .join(' '),
    );
  }

  function tooltipTitle(): string | undefined {
    return document
      .querySelector('.ea-scatter-chart__tooltip-title')
      ?.textContent?.trim();
  }

  function tableRows(): string[][] {
    return Array.from(el.querySelectorAll('.ea-scatter-chart__table tbody tr')).map(row =>
      Array.from(row.children).map(cell => cell.textContent?.trim() ?? ''),
    );
  }

  function tableColumns(): string[] {
    return Array.from(el.querySelectorAll('.ea-scatter-chart__table thead th')).map(
      cell => cell.textContent?.trim() ?? '',
    );
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ScatterChartComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ScatterChartComponent);
    fixture.componentRef.setInput('series', SERIES);
    fixture.detectChanges();
    el = fixture.nativeElement;

    // happy-dom cannot hit-test, so report the tooltip anchor as the topmost element
    // rather than letting the tooltip's occlusion check hide every bubble
    document.elementFromPoint = () => el.querySelector('.ea-scatter-chart__anchor');
  });

  afterEach(() => {
    document.querySelectorAll('.ea-tooltip').forEach(tip => tip.remove());
  });

  describe('Rendering', () => {
    it('draws a point for every point with a finite x and y', () => {
      expect(points()).toHaveLength(5);
    });

    it('places each point by both of its values', () => {
      const [growth, value, smallCap, treasuries] = points();

      expect(attr(value, 'cx')).toBeLessThan(attr(growth, 'cx'));
      expect(attr(growth, 'cx')).toBeLessThan(attr(smallCap, 'cx'));
      expect(attr(treasuries, 'cx')).toBeLessThan(attr(value, 'cx'));
      // Higher values sit higher up the plot
      expect(attr(smallCap, 'cy')).toBeLessThan(attr(growth, 'cy'));
      expect(attr(growth, 'cy')).toBeLessThan(attr(treasuries, 'cy'));
    });

    it('keeps every point inside the plot', () => {
      const hit = query('.ea-scatter-chart__hit')!;
      const left = attr(hit, 'x');
      const top = attr(hit, 'y');

      for (const point of points()) {
        const r = attr(point, 'r');
        expect(attr(point, 'cx') - r).toBeGreaterThanOrEqual(left);
        expect(attr(point, 'cx') + r).toBeLessThanOrEqual(left + attr(hit, 'width'));
        expect(attr(point, 'cy') - r).toBeGreaterThanOrEqual(top);
        expect(attr(point, 'cy') + r).toBeLessThanOrEqual(top + attr(hit, 'height'));
      }
    });

    it('colors each series from the palette, or with its own color', () => {
      set('series', [SERIES[0], { ...SERIES[1], color: 'rebeccapurple' }]);
      const colors = queryAll('.ea-scatter-chart__series').map(series =>
        (series as SVGGElement).style.getPropertyValue('--ea-chart-color'),
      );

      expect(colors).toEqual(['var(--color-chart-1)', 'rebeccapurple']);
    });

    it('sizes bubbles by area, drawing the larger ones first', () => {
      set('series', [
        {
          name: 'Holdings',
          points: [
            { x: 1, y: 1, size: 25 },
            { x: 2, y: 2, size: 100 },
            { x: 3, y: 3 },
            { x: 4, y: 4, size: 0.0001 },
          ],
        },
      ]);

      expect(points().map(point => attr(point, 'r'))).toEqual([24, 12, 5, 3]);
      expect(
        query('.ea-scatter-chart__series')?.classList.contains(
          'ea-scatter-chart__series--bubbles',
        ),
      ).toBe(true);
    });

    it('scales the largest bubble to maxBubbleRadius', () => {
      set('series', [{ name: 'Holdings', points: [{ x: 1, y: 1, size: 10 }] }]);
      set('maxBubbleRadius', 40);

      expect(attr(points()[0], 'r')).toBe(40);
    });

    it('keeps plain points when no point carries a size', () => {
      expect(points().every(point => attr(point, 'r') === 5)).toBe(true);
      expect(query('.ea-scatter-chart__series--bubbles')).toBeNull();
    });

    it('draws gridlines along both axes, or none when showGrid is false', () => {
      const grid = queryAll('.ea-scatter-chart__grid');

      expect(grid.some(line => attr(line, 'x1') === attr(line, 'x2'))).toBe(true);
      expect(grid.some(line => attr(line, 'y1') === attr(line, 'y2'))).toBe(true);

      set('showGrid', false);

      expect(queryAll('.ea-scatter-chart__grid')).toHaveLength(0);
    });

    it('prints the axis titles when set', () => {
      expect(queryAll('.ea-scatter-chart__title')).toHaveLength(0);

      set('xTitle', 'Risk');
      set('yTitle', 'Return');

      expect(
        queryAll('.ea-scatter-chart__title').map(t => t.textContent?.trim()),
      ).toEqual(['Risk', 'Return']);
    });

    it('draws labelled reference lines across and up the plot', () => {
      set('referenceLines', [{ value: 10, label: 'Target' }]);
      set('xReferenceLines', [{ value: 20, label: 'Limit' }]);
      const lines = queryAll('.ea-scatter-chart__reference-line');

      expect(lines).toHaveLength(2);
      expect(attr(lines[0], 'y1')).toBe(attr(lines[0], 'y2'));
      expect(attr(lines[1], 'x1')).toBe(attr(lines[1], 'x2'));
      expect(
        queryAll('.ea-scatter-chart__reference-label').map(t => t.textContent?.trim()),
      ).toEqual(['Target', 'Limit']);
    });

    it('widens the axes to take in reference lines', () => {
      set('referenceLines', [{ value: 40 }]);
      set('xReferenceLines', [{ value: -10 }]);
      const [horizontal, vertical] = queryAll('.ea-scatter-chart__reference-line');
      const hit = query('.ea-scatter-chart__hit')!;

      expect(attr(horizontal, 'y1')).toBeGreaterThanOrEqual(attr(hit, 'y'));
      expect(attr(vertical, 'x1')).toBeGreaterThanOrEqual(attr(hit, 'x'));
    });

    it('applies the size and animation classes', () => {
      set('size', 'lg');
      set('animation', 'fade');
      const root = query('.ea-scatter-chart')!;

      expect(root.classList).toContain('ea-scatter-chart--lg');
      expect(root.classList).toContain('ea-scatter-chart--animate-fade');
    });

    it('pops the points in from left to right', () => {
      const [, , smallCap, treasuries] = points();
      const delay = (point: SVGCircleElement) =>
        parseFloat(point.style.getPropertyValue('--ea-chart-delay'));

      expect(delay(treasuries)).toBeLessThan(delay(smallCap));
    });

    it('shows a legend only for more than one series', () => {
      expect(
        queryAll('.ea-scatter-chart__legend-item').map(i => i.textContent?.trim()),
      ).toEqual(['Equities', 'Bonds']);

      set('series', [SERIES[0]]);

      expect(query('.ea-scatter-chart__legend')).toBeNull();
    });

    it('hides the legend when showLegend is false', () => {
      set('showLegend', false);

      expect(query('.ea-scatter-chart__legend')).toBeNull();
    });
  });

  describe('Empty state', () => {
    it('shows the localized no-data message when no point can be plotted', () => {
      set('series', [{ name: 'Empty', points: [{ x: NaN, y: 1 }] }]);

      expect(query('.ea-scatter-chart__empty')?.textContent?.trim()).toBe('No data');
      expect(plot()).toBeNull();
    });
  });

  describe('ARIA', () => {
    it('exposes the plot as a focusable group named "Scatter chart" by default', () => {
      expect(plot().getAttribute('role')).toBe('group');
      expect(plot().getAttribute('tabindex')).toBe('0');
      expect(plot().getAttribute('aria-roledescription')).toBe('chart');
      expect(plot().getAttribute('aria-label')).toBe('Scatter chart');
    });

    it('takes its name from aria-label', () => {
      set('aria-label', 'Risk and return');

      expect(plot().getAttribute('aria-label')).toBe('Risk and return');
    });

    it('prefers aria-labelledby over aria-label', () => {
      set('aria-label', 'Risk and return');

      set('aria-labelledby', 'risk-title');

      expect(plot().getAttribute('aria-labelledby')).toBe('risk-title');
      expect(plot().hasAttribute('aria-label')).toBe(false);
    });

    it('carries every point in the data table, with a dash for a missing value', () => {
      expect(tableColumns()).toEqual(['Series', 'Category', 'X', 'Y']);
      expect(tableRows()).toEqual([
        ['Equities', 'Growth', '18', '9'],
        ['Equities', 'Value', '12', '7'],
        ['Equities', 'Unpriced', '–', '5'],
        ['Equities', 'Small cap', '22', '11'],
        ['Bonds', 'Treasuries', '4', '3'],
        ['Bonds', 'Corporates', '7', '5'],
      ]);
    });

    it('names the table columns after the axes and adds the bubble size', () => {
      set('series', [
        {
          name: 'Holdings',
          points: [
            { x: 1, y: 2, size: 300 },
            { x: 3, y: 4 },
          ],
        },
      ]);
      set('xTitle', 'Risk');
      set('yTitle', 'Return');
      set('sizeTitle', 'Value');

      expect(tableColumns()).toEqual(['Risk', 'Return', 'Value']);
      expect(tableRows()).toEqual([
        ['1', '2', '300'],
        ['3', '4', '–'],
      ]);
    });

    it('reads out reference lines on either axis below the data table', () => {
      set('referenceLines', [{ value: 10, label: 'Target' }]);
      set('xReferenceLines', [{ value: 20, label: 'Limit' }]);
      const items = queryAll('.ea-scatter-chart__table li').map(li =>
        li.textContent?.trim(),
      );

      expect(items).toEqual(['Reference line, Limit: 20', 'Reference line, Target: 10']);
    });
  });

  describe('Keyboard', () => {
    it('highlights the leftmost point of the first series on focus', () => {
      plot().dispatchEvent(new FocusEvent('focus'));
      fixture.detectChanges();

      expect(live()).toBe('Equities, Value: X 12, Y 7');
    });

    it('walks a series from left to right, skipping a missing point', () => {
      press('ArrowRight');
      press('ArrowRight');

      expect(live()).toBe('Equities, Growth: X 18, Y 9');

      press('ArrowRight');
      press('ArrowRight');

      expect(live()).toBe('Equities, Small cap: X 22, Y 11');

      press('ArrowLeft');

      expect(live()).toBe('Equities, Growth: X 18, Y 9');
    });

    it('jumps to either end with Home and End', () => {
      press('ArrowRight');
      press('End');

      expect(live()).toBe('Equities, Small cap: X 22, Y 11');

      press('Home');

      expect(live()).toBe('Equities, Value: X 12, Y 7');
    });

    it('moves between series to the nearest point along x with the up and down arrows', () => {
      press('ArrowRight');
      press('ArrowRight');
      press('ArrowDown');

      expect(live()).toBe('Bonds, Corporates: X 7, Y 5');

      press('ArrowDown');

      expect(live()).toBe('Equities, Value: X 12, Y 7');

      press('ArrowUp');

      expect(live()).toBe('Bonds, Corporates: X 7, Y 5');
    });

    it('dims every series but the highlighted one', () => {
      press('ArrowRight');

      expect(
        queryAll('.ea-scatter-chart__series').map(s =>
          s.classList.contains('ea-scatter-chart__series--dimmed'),
        ),
      ).toEqual([false, true]);
      expect(
        points().map(p => p.classList.contains('ea-scatter-chart__point--active')),
      ).toEqual([false, true, false, false, false]);
    });

    it('lists the series and both values in the tooltip, titled by the point', () => {
      set('xTitle', 'Risk');
      set('yTitle', 'Return');
      press('ArrowRight');

      expect(tooltipTitle()).toBe('Value');
      expect(tooltipRows()).toEqual(['Equities', 'Risk 12', 'Return 7']);
    });

    it('titles the tooltip by the series for a point without a label', () => {
      set('series', [
        {
          name: 'Holdings',
          points: [{ x: 1, y: 2, size: 300 }],
        },
      ]);
      press('ArrowRight');

      expect(tooltipTitle()).toBe('Holdings');
      expect(tooltipRows()).toEqual(['X 1', 'Y 2', 'Size 300']);
      expect(live()).toBe('Holdings: X 1, Y 2, Size 300');
    });

    it('draws guides from the highlighted point to both axes', () => {
      expect(queryAll('.ea-scatter-chart__guide')).toHaveLength(0);

      press('ArrowRight');
      const [across, down] = queryAll('.ea-scatter-chart__guide');
      const value = points()[1];

      expect(attr(across, 'y1')).toBeCloseTo(attr(value, 'cy'));
      expect(attr(down, 'x1')).toBeCloseTo(attr(value, 'cx'));
    });

    it('clears the highlight on Escape', () => {
      press('ArrowRight');
      press('Escape');

      expect(live()).toBe('');
      expect(document.querySelector('.ea-tooltip')).toBeNull();
    });

    it('ignores unrelated keys', () => {
      press('ArrowRight');
      const event = press('a');

      expect(event.defaultPrevented).toBe(false);
      expect(live()).toBe('Equities, Value: X 12, Y 7');
    });

    it('uses custom formatting', () => {
      set('formatX', (value: number) => `${value}%`);
      set('formatY', (value: number) => `${value.toFixed(1)}%`);
      press('ArrowRight');

      expect(live()).toBe('Equities, Value: X 12%, Y 7.0%');
    });
  });

  describe('Outputs', () => {
    it('emits pointClick for the highlighted point on Enter', () => {
      const clicks: ScatterChartPointEvent[] = [];
      fixture.componentInstance.pointClick.subscribe(e => clicks.push(e));
      press('ArrowRight');

      press('Enter');

      expect(clicks).toEqual([
        {
          seriesIndex: 0,
          seriesName: 'Equities',
          index: 1,
          label: 'Value',
          x: 12,
          y: 7,
          size: null,
        },
      ]);
    });

    it('emits activePointChange as the highlight moves and clears', () => {
      const changes: (ScatterChartPointEvent | null)[] = [];
      fixture.componentInstance.activePointChange.subscribe(e => changes.push(e));

      press('ArrowRight');
      press('ArrowRight');
      press('Escape');

      expect(changes.map(c => c?.label ?? null)).toEqual(['Value', 'Growth', null]);
    });
  });

  describe('Pointer', () => {
    function svg(): SVGSVGElement {
      return query<SVGSVGElement>('.ea-scatter-chart__svg')!;
    }

    function pointer(type: string, x: number, y: number): void {
      svg().dispatchEvent(
        new MouseEvent(type, { clientX: x, clientY: y, bubbles: true }),
      );
      fixture.detectChanges();
    }

    it('highlights the point under the pointer', () => {
      const treasuries = points()[3];
      pointer('pointermove', attr(treasuries, 'cx') + 3, attr(treasuries, 'cy'));

      expect(live()).toBe('Bonds, Treasuries: X 4, Y 3');
    });

    it('highlights nothing away from every point', () => {
      const hit = query('.ea-scatter-chart__hit')!;
      pointer('pointermove', attr(hit, 'x') + 1, attr(hit, 'y') + 1);

      expect(live()).toBe('');
    });

    it('emits pointClick on click and clears on pointerleave', () => {
      const clicks: ScatterChartPointEvent[] = [];
      fixture.componentInstance.pointClick.subscribe(e => clicks.push(e));
      const smallCap = points()[2];
      pointer('pointerdown', attr(smallCap, 'cx'), attr(smallCap, 'cy'));

      svg().dispatchEvent(new MouseEvent('click', { bubbles: true }));
      pointer('pointerleave', 0, 0);

      expect(clicks.map(c => c.label)).toEqual(['Small cap']);
      expect(live()).toBe('');
    });
  });
});
