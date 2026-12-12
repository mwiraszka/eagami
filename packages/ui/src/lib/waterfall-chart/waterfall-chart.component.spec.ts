import { type ComponentFixture, TestBed } from '@angular/core/testing';

import {
  WaterfallChartComponent,
  type WaterfallChartStep,
  type WaterfallChartStepEvent,
} from './waterfall-chart.component';

const DATA: WaterfallChartStep[] = [
  { label: 'Opening', value: 100, total: true },
  { label: 'Sales', value: 60 },
  { label: 'Refunds', value: -20 },
  { label: 'Fees', value: NaN },
  { label: 'Gross', total: true },
  { label: 'Tax', value: -30 },
  { label: 'Net', total: true },
];

describe('WaterfallChartComponent', () => {
  let fixture: ComponentFixture<WaterfallChartComponent>;
  let el: HTMLElement;

  function query<T extends Element>(selector: string): T | null {
    return el.querySelector<T>(selector);
  }

  function queryAll(selector: string): Element[] {
    return Array.from(el.querySelectorAll(selector));
  }

  function plot(): HTMLElement {
    return query<HTMLElement>('.ea-waterfall-chart__plot')!;
  }

  function bars(): SVGRectElement[] {
    return queryAll('.ea-waterfall-chart__bar') as SVGRectElement[];
  }

  function attr(element: Element, name: string): number {
    return Number(element.getAttribute(name));
  }

  function live(): string | undefined {
    return query('.ea-waterfall-chart__live')?.textContent?.trim();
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

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WaterfallChartComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(WaterfallChartComponent);
    fixture.componentRef.setInput('data', DATA);
    fixture.detectChanges();
    el = fixture.nativeElement;

    // happy-dom cannot hit-test, so report the tooltip anchor as the topmost element
    // rather than letting the tooltip's occlusion check hide every bubble
    document.elementFromPoint = () => el.querySelector('.ea-waterfall-chart__anchor');
  });

  afterEach(() => {
    document.querySelectorAll('.ea-tooltip').forEach(tip => tip.remove());
  });

  describe('Rendering', () => {
    it('draws a bar per step with a value, and a total for every total step', () => {
      expect(bars()).toHaveLength(6);
    });

    it('marks rises, falls, and totals', () => {
      const tones = bars().map(bar =>
        ['rise', 'fall', 'total'].find(tone =>
          bar.classList.contains(`ea-waterfall-chart__bar--${tone}`),
        ),
      );

      expect(tones).toEqual(['total', 'rise', 'fall', 'total', 'fall', 'total']);
    });

    it('floats a change from the running total and stands a total on the baseline', () => {
      const baseline = attr(query('.ea-waterfall-chart__baseline')!, 'y1');
      const [opening, sales, , gross] = bars();

      expect(attr(opening, 'y') + attr(opening, 'height')).toBeCloseTo(baseline);
      expect(attr(sales, 'y') + attr(sales, 'height')).toBeCloseTo(attr(opening, 'y'));
      expect(attr(gross, 'y') + attr(gross, 'height')).toBeCloseTo(baseline);
    });

    it('grows each bar out of the level it starts from', () => {
      // A fall starts at the top of its bar
      const refunds = bars()[2];

      expect(refunds.style.getPropertyValue('--ea-waterfall-chart-origin')).toBe(
        `${refunds.getAttribute('y')}px`,
      );
    });

    it('joins each bar to the next at the running total, across a gap', () => {
      const connectors = queryAll('.ea-waterfall-chart__connector');
      const [, sales, refunds, gross] = bars();

      expect(connectors).toHaveLength(5);
      expect(attr(connectors[1], 'y1')).toBeCloseTo(attr(sales, 'y'));
      expect(attr(connectors[2], 'y1')).toBeCloseTo(
        attr(refunds, 'y') + attr(refunds, 'height'),
      );
      expect(attr(connectors[2], 'x2')).toBeCloseTo(attr(gross, 'x'));
    });

    it('resets the running total at a total step with a value', () => {
      set('data', [
        { label: 'Q1', value: 300 },
        { label: 'Restated', value: 200, total: true },
        { label: 'Q2', value: 50 },
      ]);
      press('End');

      expect(live()).toBe('Q2: change +50, running total 250');
      // The reset total sits below the running total it replaces, so nothing joins them
      expect(queryAll('.ea-waterfall-chart__connector')).toHaveLength(1);
    });

    it('omits the connectors when showConnectors is false', () => {
      set('showConnectors', false);

      expect(queryAll('.ea-waterfall-chart__connector')).toHaveLength(0);
    });

    it('prints signed changes and totals when showValues is true', () => {
      expect(queryAll('.ea-waterfall-chart__value')).toHaveLength(0);

      set('showValues', true);

      expect(
        queryAll('.ea-waterfall-chart__value').map(v => v.textContent?.trim()),
      ).toEqual(['100', '+60', '-20', '140', '-30', '110']);
    });

    it('prints a fall below its bar and a rise above it', () => {
      set('showValues', true);
      const [, sales, refunds] = bars();
      const [, salesValue, refundsValue] = queryAll('.ea-waterfall-chart__value');

      expect(attr(salesValue, 'y')).toBeLessThan(attr(sales, 'y'));
      expect(attr(refundsValue, 'y')).toBeGreaterThan(
        attr(refunds, 'y') + attr(refunds, 'height'),
      );
    });

    it('applies custom rising, falling, and total colors', () => {
      set('risingColor', 'var(--color-chart-3)');
      set('fallingColor', 'var(--color-chart-2)');
      set('totalColor', 'var(--color-chart-7)');
      const root = query<HTMLElement>('.ea-waterfall-chart')!;

      expect(root.style.getPropertyValue('--ea-waterfall-chart-rising-color')).toBe(
        'var(--color-chart-3)',
      );
      expect(root.style.getPropertyValue('--ea-waterfall-chart-falling-color')).toBe(
        'var(--color-chart-2)',
      );
      expect(root.style.getPropertyValue('--ea-waterfall-chart-total-color')).toBe(
        'var(--color-chart-7)',
      );
    });

    it('applies the size and animation classes', () => {
      set('size', 'lg');
      set('animation', 'fade');
      const root = query('.ea-waterfall-chart')!;

      expect(root.classList).toContain('ea-waterfall-chart--lg');
      expect(root.classList).toContain('ea-waterfall-chart--animate-fade');
    });

    it('staggers cascade delays by step', () => {
      set('animation', 'cascade');
      const delays = bars().map(bar =>
        parseFloat(bar.style.getPropertyValue('--ea-chart-delay')),
      );

      expect(delays[0]).toBe(0);
      expect(delays).toEqual([...delays].sort((a, b) => a - b));
      expect(delays[5]).toBeGreaterThan(delays[4]);
    });

    it('takes a running total below zero into the value axis', () => {
      set('data', [
        { label: 'Opening', value: 50, total: true },
        { label: 'Loss', value: -120 },
      ]);
      const ticks = queryAll('.ea-waterfall-chart__axis[text-anchor="end"]').map(t =>
        Number(t.textContent?.trim()),
      );

      expect(Math.min(...ticks)).toBeLessThanOrEqual(-70);
      expect(ticks).toContain(0);
    });

    it('omits gridlines when showGrid is false', () => {
      expect(queryAll('.ea-waterfall-chart__grid').length).toBeGreaterThan(0);

      set('showGrid', false);

      expect(queryAll('.ea-waterfall-chart__grid')).toHaveLength(0);
    });

    it('thins crowded step labels', () => {
      set(
        'data',
        Array.from({ length: 60 }, (_, i) => ({ label: `Step ${i + 1}`, value: 1 })),
      );

      const labels = queryAll('.ea-waterfall-chart__axis').filter(
        t => t.getAttribute('text-anchor') !== 'end',
      );
      expect(labels.length).toBeGreaterThan(1);
      expect(labels.length).toBeLessThan(60);
    });

    it('draws labelled reference lines', () => {
      set('referenceLines', [{ value: 120, label: 'Budget' }]);

      expect(queryAll('.ea-waterfall-chart__reference-line')).toHaveLength(1);
      expect(query('.ea-waterfall-chart__reference-label')?.textContent?.trim()).toBe(
        'Budget',
      );
    });

    it('uses custom formatting', () => {
      set('formatValue', (value: number) => `$${value}`);
      press('ArrowRight');
      press('ArrowRight');

      expect(live()).toBe('Sales: change +$60, running total $160');
    });
  });

  describe('Empty state', () => {
    it('shows the localized no-data message when no step draws a bar', () => {
      set('data', [{ label: 'Sales', value: null }]);
      const empty = query('.ea-waterfall-chart__empty')!;

      expect(empty.textContent?.trim()).toBe('No data');
      expect(empty.getAttribute('role')).toBe('img');
      expect(empty.getAttribute('aria-label')).toBe('Waterfall chart');
      expect(plot()).toBeNull();
    });
  });

  describe('ARIA', () => {
    it('exposes the plot as a focusable group named "Waterfall chart" by default', () => {
      expect(plot().getAttribute('role')).toBe('group');
      expect(plot().getAttribute('tabindex')).toBe('0');
      expect(plot().getAttribute('aria-label')).toBe('Waterfall chart');
    });

    it('takes its name from aria-label', () => {
      set('aria-label', 'Cash flow');

      expect(plot().getAttribute('aria-label')).toBe('Cash flow');
    });

    it('prefers aria-labelledby over aria-label', () => {
      set('aria-label', 'Cash flow');

      set('aria-labelledby', 'cash-flow-title');

      expect(plot().getAttribute('aria-labelledby')).toBe('cash-flow-title');
      expect(plot().hasAttribute('aria-label')).toBe(false);
    });

    it('carries every change and running total in the data table, with a dash for a gap', () => {
      const headers = queryAll('.ea-waterfall-chart__table thead th').map(h =>
        h.textContent?.trim(),
      );
      const rows = queryAll('.ea-waterfall-chart__table tbody tr').map(row =>
        Array.from(row.children).map(cell => cell.textContent?.trim()),
      );

      expect(headers).toEqual(['Category', 'Change', 'Running total']);
      expect(rows).toEqual([
        ['Opening', '–', '100'],
        ['Sales', '+60', '160'],
        ['Refunds', '-20', '140'],
        ['Fees', '–', '–'],
        ['Gross', '–', '140'],
        ['Tax', '-30', '110'],
        ['Net', '–', '110'],
      ]);
    });

    it('reads out reference lines below the data table', () => {
      set('referenceLines', [{ value: 120, label: 'Budget' }]);

      expect(query('.ea-waterfall-chart__table li')?.textContent?.trim()).toBe(
        'Reference line, Budget: 120',
      );
    });
  });

  describe('Keyboard', () => {
    it('highlights the first step on focus', () => {
      plot().dispatchEvent(new FocusEvent('focus'));
      fixture.detectChanges();

      expect(live()).toBe('Opening: total 100');
    });

    it('steps through the bars with the arrows, skipping a gap', () => {
      press('ArrowRight');
      press('ArrowRight');
      press('ArrowRight');
      press('ArrowRight');

      expect(live()).toBe('Gross: total 140');

      press('ArrowLeft');

      expect(live()).toBe('Refunds: change -20, running total 140');
    });

    it('jumps with Home and End and stays put at either end', () => {
      press('End');
      press('ArrowRight');

      expect(live()).toBe('Net: total 110');

      press('Home');
      press('ArrowLeft');

      expect(live()).toBe('Opening: total 100');
    });

    it('dims every bar but the highlighted one', () => {
      press('ArrowRight');
      press('ArrowRight');

      expect(
        bars().map(bar => bar.classList.contains('ea-waterfall-chart__bar--dimmed')),
      ).toEqual([true, false, true, true, true, true]);
    });

    it('lists the change and running total in the tooltip, and only the total for a total', () => {
      const rows = () =>
        Array.from(document.querySelectorAll('.ea-waterfall-chart__tooltip-row')).map(
          row =>
            Array.from(row.children)
              .map(cell => cell.textContent?.trim())
              .join(' '),
        );
      press('ArrowRight');
      press('ArrowRight');

      expect(
        document.querySelector('.ea-waterfall-chart__tooltip-title')?.textContent?.trim(),
      ).toBe('Sales');
      expect(rows()).toEqual(['Change +60', 'Running total 160']);

      press('End');

      expect(rows()).toEqual(['Total 110']);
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
      expect(live()).toBe('Opening: total 100');
    });
  });

  describe('Outputs', () => {
    it('emits stepClick for the highlighted step on Enter', () => {
      const clicks: WaterfallChartStepEvent[] = [];
      fixture.componentInstance.stepClick.subscribe(e => clicks.push(e));
      press('ArrowRight');
      press('ArrowRight');

      press('Enter');
      press('End');
      press('Enter');

      expect(clicks).toEqual([
        { index: 1, label: 'Sales', change: 60, runningTotal: 160, total: false },
        { index: 6, label: 'Net', change: null, runningTotal: 110, total: true },
      ]);
    });

    it('emits activeStepChange as the highlight moves and clears', () => {
      const changes: (WaterfallChartStepEvent | null)[] = [];
      fixture.componentInstance.activeStepChange.subscribe(e => changes.push(e));

      press('ArrowRight');
      press('ArrowRight');
      press('Escape');

      expect(changes.map(c => c?.label ?? null)).toEqual(['Opening', 'Sales', null]);
    });
  });

  describe('Pointer', () => {
    function svg(): SVGSVGElement {
      return query<SVGSVGElement>('.ea-waterfall-chart__svg')!;
    }

    function pointer(type: string, x: number): void {
      svg().dispatchEvent(
        new MouseEvent(type, { clientX: x, clientY: 50, bubbles: true }),
      );
      fixture.detectChanges();
    }

    function center(i: number): number {
      return attr(bars()[i], 'x') + attr(bars()[i], 'width') / 2;
    }

    it('highlights the step under the pointer', () => {
      pointer('pointermove', center(2));

      expect(live()).toBe('Refunds: change -20, running total 140');
    });

    it('highlights nothing over a gap or outside the bars', () => {
      // Fees sits halfway between the bars drawn for Refunds and Gross
      pointer('pointermove', (center(2) + center(3)) / 2);

      expect(live()).toBe('');

      pointer('pointermove', 0);

      expect(live()).toBe('');
    });

    it('emits stepClick on click and clears on pointerleave', () => {
      const clicks: WaterfallChartStepEvent[] = [];
      fixture.componentInstance.stepClick.subscribe(e => clicks.push(e));
      pointer('pointerdown', center(5));

      svg().dispatchEvent(new MouseEvent('click', { bubbles: true }));
      pointer('pointerleave', 0);

      expect(clicks.map(c => c.label)).toEqual(['Net']);
      expect(live()).toBe('');
    });
  });
});
