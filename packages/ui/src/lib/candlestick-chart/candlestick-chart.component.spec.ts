import { type ComponentFixture, TestBed } from '@angular/core/testing';

import {
  type CandlestickChartCandle,
  type CandlestickChartCandleEvent,
  CandlestickChartComponent,
} from './candlestick-chart.component';

const DATA: CandlestickChartCandle[] = [
  { label: 'Mon', open: 100, high: 108, low: 98, close: 106 },
  { label: 'Tue', open: 106, high: 107, low: 99, close: 101 },
  { label: 'Wed', open: 101, high: NaN, low: 97, close: 103 },
  // Closes above its reported high, which widens to take the close in
  { label: 'Thu', open: 103, high: 104, low: 102, close: 110 },
  { label: 'Fri', open: 110, high: 112, low: 105, close: 110 },
];

describe('CandlestickChartComponent', () => {
  let fixture: ComponentFixture<CandlestickChartComponent>;
  let el: HTMLElement;

  function query<T extends Element>(selector: string): T | null {
    return el.querySelector<T>(selector);
  }

  function queryAll(selector: string): Element[] {
    return Array.from(el.querySelectorAll(selector));
  }

  function plot(): HTMLElement {
    return query<HTMLElement>('.ea-candlestick-chart__plot')!;
  }

  function candles(): SVGGElement[] {
    return queryAll('.ea-candlestick-chart__candle') as SVGGElement[];
  }

  function live(): string | undefined {
    return query('.ea-candlestick-chart__live')?.textContent?.trim();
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
      imports: [CandlestickChartComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CandlestickChartComponent);
    fixture.componentRef.setInput('data', DATA);
    fixture.detectChanges();
    el = fixture.nativeElement;

    // happy-dom cannot hit-test, so report the tooltip anchor as the topmost element
    // rather than letting the tooltip's occlusion check hide every bubble
    document.elementFromPoint = () => el.querySelector('.ea-candlestick-chart__anchor');
  });

  afterEach(() => {
    document.querySelectorAll('.ea-tooltip').forEach(tip => tip.remove());
  });

  describe('Rendering', () => {
    it('draws a candle per period with all four prices', () => {
      expect(candles()).toHaveLength(4);
    });

    it('marks rising and falling candles, counting an unchanged close as rising', () => {
      expect(queryAll('.ea-candlestick-chart__candle--rising')).toHaveLength(3);
      expect(queryAll('.ea-candlestick-chart__candle--falling')).toHaveLength(1);
    });

    it('draws rising candles hollow and falling ones solid by default', () => {
      // Friday closes at its open, a hairline too short to outline
      expect(
        candles().map(c => c.classList.contains('ea-candlestick-chart__candle--hollow')),
      ).toEqual([true, false, true, false]);
    });

    it('draws a rising candle solid once it is too narrow to outline', () => {
      set(
        'data',
        Array.from({ length: 400 }, (_, i) => ({
          label: `${i}`,
          open: 100,
          high: 112,
          low: 98,
          close: 110,
        })),
      );

      expect(queryAll('.ea-candlestick-chart__candle--hollow')).toHaveLength(0);
      expect(queryAll('.ea-candlestick-chart__candle--rising')).toHaveLength(400);
    });

    it("stops a hollow candle's wick at its body, and runs a solid one's through it", () => {
      const moves = (candle: Element) =>
        candle.querySelector('.ea-candlestick-chart__wick')!.getAttribute('d')!.split('M')
          .length - 1;

      expect(moves(candles()[0])).toBe(2);
      expect(moves(candles()[1])).toBe(1);
    });

    it('fills every candle when hollow is false', () => {
      set('hollow', false);

      expect(queryAll('.ea-candlestick-chart__candle--hollow')).toHaveLength(0);
    });

    it('grows each candle out of its opening price', () => {
      // A falling candle opens at the top of its body
      const falling = candles()[1];
      const body = falling.querySelector('.ea-candlestick-chart__body')!;

      expect(falling.style.getPropertyValue('--ea-candlestick-chart-origin')).toBe(
        `${body.getAttribute('y')}px`,
      );
    });

    it('applies custom rising and falling colors', () => {
      set('risingColor', 'var(--color-chart-1)');
      set('fallingColor', 'var(--color-chart-2)');
      const root = query<HTMLElement>('.ea-candlestick-chart')!;

      expect(root.style.getPropertyValue('--ea-candlestick-chart-rising-color')).toBe(
        'var(--color-chart-1)',
      );
      expect(root.style.getPropertyValue('--ea-candlestick-chart-falling-color')).toBe(
        'var(--color-chart-2)',
      );
    });

    it('applies the size and animation classes', () => {
      set('size', 'lg');
      set('animation', 'fade');
      const root = query('.ea-candlestick-chart')!;

      expect(root.classList).toContain('ea-candlestick-chart--lg');
      expect(root.classList).toContain('ea-candlestick-chart--animate-fade');
    });

    it('staggers cascade delays by period', () => {
      set('animation', 'cascade');
      const delays = candles().map(c =>
        parseFloat(c.style.getPropertyValue('--ea-chart-delay')),
      );

      expect(delays[0]).toBe(0);
      expect(delays).toEqual([...delays].sort((a, b) => a - b));
      expect(delays[3]).toBeGreaterThan(delays[2]);
    });

    it('keeps the highest high and lowest low clear of the plot edges', () => {
      const ticks = queryAll('.ea-candlestick-chart__axis[text-anchor="end"]').map(t =>
        Number(t.textContent?.trim()),
      );

      expect(Math.max(...ticks)).toBeGreaterThan(112);
      expect(Math.min(...ticks)).toBeLessThan(97);
    });

    it('omits gridlines when showGrid is false', () => {
      expect(queryAll('.ea-candlestick-chart__grid').length).toBeGreaterThan(0);

      set('showGrid', false);

      expect(queryAll('.ea-candlestick-chart__grid')).toHaveLength(0);
    });

    it('thins crowded period labels', () => {
      set(
        'data',
        Array.from({ length: 60 }, (_, i) => ({
          label: `Day ${i + 1}`,
          open: 100,
          high: 102,
          low: 98,
          close: 101,
        })),
      );

      const labels = queryAll('.ea-candlestick-chart__axis').filter(
        t => t.getAttribute('text-anchor') !== 'end',
      );
      expect(labels.length).toBeGreaterThan(1);
      expect(labels.length).toBeLessThan(60);
    });

    it('draws labelled reference lines', () => {
      set('referenceLines', [{ value: 104, label: 'Buy' }]);

      expect(queryAll('.ea-candlestick-chart__reference-line')).toHaveLength(1);
      expect(query('.ea-candlestick-chart__reference-label')?.textContent?.trim()).toBe(
        'Buy',
      );
    });

    it('uses custom formatting', () => {
      set('formatValue', (value: number) => `$${value}`);
      press('ArrowRight');

      expect(live()).toBe('Mon: open $100, high $108, low $98, close $106');
    });
  });

  describe('Empty state', () => {
    it('shows the localized no-data message when no candle has all four prices', () => {
      set('data', [{ label: 'Mon', open: 1, high: NaN, low: 1, close: 1 }]);
      const empty = query('.ea-candlestick-chart__empty')!;

      expect(empty.textContent?.trim()).toBe('No data');
      expect(empty.getAttribute('role')).toBe('img');
      expect(empty.getAttribute('aria-label')).toBe('Candlestick chart');
      expect(plot()).toBeNull();
    });
  });

  describe('ARIA', () => {
    it('exposes the plot as a focusable group named "Candlestick chart" by default', () => {
      expect(plot().getAttribute('role')).toBe('group');
      expect(plot().getAttribute('tabindex')).toBe('0');
      expect(plot().getAttribute('aria-label')).toBe('Candlestick chart');
    });

    it('takes its name from aria-label', () => {
      set('aria-label', 'Share price');

      expect(plot().getAttribute('aria-label')).toBe('Share price');
    });

    it('carries every price in the data table, with a dash for a gap', () => {
      const headers = queryAll('.ea-candlestick-chart__table thead th').map(h =>
        h.textContent?.trim(),
      );
      const rows = queryAll('.ea-candlestick-chart__table tbody tr').map(row =>
        Array.from(row.children).map(cell => cell.textContent?.trim()),
      );

      expect(headers).toEqual(['Period', 'Open', 'High', 'Low', 'Close']);
      expect(rows).toEqual([
        ['Mon', '100', '108', '98', '106'],
        ['Tue', '106', '107', '99', '101'],
        ['Wed', '–', '–', '–', '–'],
        ['Thu', '103', '110', '102', '110'],
        ['Fri', '110', '112', '105', '110'],
      ]);
    });

    it('reads out reference lines below the data table', () => {
      set('referenceLines', [{ value: 104, label: 'Buy' }]);

      expect(query('.ea-candlestick-chart__table li')?.textContent?.trim()).toBe(
        'Reference line, Buy: 104',
      );
    });
  });

  describe('Keyboard', () => {
    it('highlights the first candle on focus', () => {
      plot().dispatchEvent(new FocusEvent('focus'));
      fixture.detectChanges();

      expect(live()).toBe('Mon: open 100, high 108, low 98, close 106');
    });

    it('steps through the candles with the arrows, skipping a gap', () => {
      press('ArrowRight');
      press('ArrowRight');
      press('ArrowRight');

      expect(live()).toBe('Thu: open 103, high 110, low 102, close 110');

      press('ArrowLeft');

      expect(live()).toBe('Tue: open 106, high 107, low 99, close 101');
    });

    it('jumps with Home and End and stays put at either end', () => {
      press('End');
      press('ArrowRight');

      expect(live()).toBe('Fri: open 110, high 112, low 105, close 110');

      press('Home');
      press('ArrowLeft');

      expect(live()).toBe('Mon: open 100, high 108, low 98, close 106');
    });

    it('lists the four prices in the tooltip', () => {
      press('ArrowRight');
      const rows = Array.from(
        document.querySelectorAll('.ea-candlestick-chart__tooltip-row'),
      ).map(row =>
        Array.from(row.children)
          .map(cell => cell.textContent?.trim())
          .join(' '),
      );

      expect(
        document
          .querySelector('.ea-candlestick-chart__tooltip-title')
          ?.textContent?.trim(),
      ).toBe('Mon');
      expect(rows).toEqual(['Open 100', 'High 108', 'Low 98', 'Close 106']);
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
      expect(live()).toBe('Mon: open 100, high 108, low 98, close 106');
    });
  });

  describe('Outputs', () => {
    it('emits candleClick for the highlighted candle on Enter', () => {
      const clicks: CandlestickChartCandleEvent[] = [];
      fixture.componentInstance.candleClick.subscribe(e => clicks.push(e));
      press('End');

      press('Enter');

      expect(clicks).toEqual([
        { index: 4, label: 'Fri', open: 110, high: 112, low: 105, close: 110 },
      ]);
    });

    it('emits activeCandleChange as the highlight moves and clears', () => {
      const changes: (CandlestickChartCandleEvent | null)[] = [];
      fixture.componentInstance.activeCandleChange.subscribe(e => changes.push(e));

      press('ArrowRight');
      press('ArrowRight');
      press('Escape');

      expect(changes.map(c => c?.label ?? null)).toEqual(['Mon', 'Tue', null]);
    });
  });

  describe('Pointer', () => {
    function svg(): SVGSVGElement {
      return query<SVGSVGElement>('.ea-candlestick-chart__svg')!;
    }

    function pointer(type: string, x: number): void {
      svg().dispatchEvent(
        new MouseEvent(type, { clientX: x, clientY: 50, bubbles: true }),
      );
      fixture.detectChanges();
    }

    // Center of a drawn candle's body
    function center(i: number): number {
      const body = candles()[i].querySelector('.ea-candlestick-chart__body')!;
      return Number(body.getAttribute('x')) + Number(body.getAttribute('width')) / 2;
    }

    it('highlights the candle under the pointer and draws a crosshair through it', () => {
      pointer('pointermove', center(1));

      expect(live()).toBe('Tue: open 106, high 107, low 99, close 101');
      expect(
        Number(query('.ea-candlestick-chart__crosshair')!.getAttribute('x1')),
      ).toBeCloseTo(center(1));
    });

    it('highlights nothing over a gap or outside the candles', () => {
      // Wednesday sits halfway between the candles drawn for Tuesday and Thursday
      pointer('pointermove', (center(1) + center(2)) / 2);

      expect(live()).toBe('');

      pointer('pointermove', 0);

      expect(live()).toBe('');
      expect(query('.ea-candlestick-chart__crosshair')).toBeNull();
    });

    it('emits candleClick on click and clears on pointerleave', () => {
      const clicks: CandlestickChartCandleEvent[] = [];
      fixture.componentInstance.candleClick.subscribe(e => clicks.push(e));
      pointer('pointerdown', center(3));

      svg().dispatchEvent(new MouseEvent('click', { bubbles: true }));
      pointer('pointerleave', 0);

      expect(clicks.map(c => c.label)).toEqual(['Fri']);
      expect(live()).toBe('');
    });
  });
});
