import { type ComponentFixture, TestBed } from '@angular/core/testing';

import {
  type CandlestickChartCandle,
  type CandlestickChartCandleEvent,
  CandlestickChartComponent,
  type CandlestickChartVisibleRange,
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

    it('sets a reference label beside the plot, clear of the candles', () => {
      set('referenceLines', [{ value: 104, label: 'Buy' }]);

      const label = query('.ea-candlestick-chart__reference-label')!;
      const plotEnd = Number(
        query('.ea-candlestick-chart__reference-line')!.getAttribute('x2'),
      );

      expect(label.getAttribute('text-anchor')).toBe('start');
      expect(Number(label.getAttribute('x'))).toBeGreaterThan(plotEnd);
    });

    it('keeps a reference label too long for the side inside the plot', () => {
      set('referenceLines', [{ value: 104, label: 'Average purchase price '.repeat(8) }]);

      const label = query('.ea-candlestick-chart__reference-label')!;

      expect(label.getAttribute('text-anchor')).toBe('end');
    });

    it('pushes apart the labels of reference lines at nearly the same price', () => {
      set('referenceLines', [
        { value: 104, label: 'Buy' },
        { value: 104.1, label: 'Average' },
      ]);

      const [upper, lower] = queryAll('.ea-candlestick-chart__reference-label').map(t =>
        Number(t.getAttribute('y')),
      );

      expect(lower - upper).toBeGreaterThan(8);
    });

    it('uses custom formatting', () => {
      set('formatValue', (value: number) => `$${value}`);
      press('ArrowRight');

      expect(live()).toBe('Mon: open $100, high $108, low $98, close $106');
    });
  });

  describe('Volume', () => {
    const VOLUMES = [4200, 6800, 3100, 9000, null];
    const WITH_VOLUME = DATA.map((candle, i) => ({ ...candle, volume: VOLUMES[i] }));

    function bars(): SVGRectElement[] {
      return queryAll('.ea-candlestick-chart__volume-bar') as SVGRectElement[];
    }

    function attr(element: Element, name: string): number {
      return Number(element.getAttribute(name));
    }

    beforeEach(() => set('data', WITH_VOLUME));

    it('draws no volume pane when no candle carries a volume', () => {
      set('data', DATA);

      expect(query('.ea-candlestick-chart__volume')).toBeNull();
      expect(query('.ea-candlestick-chart__divider')).toBeNull();
    });

    it('draws a bar per period with a volume, even where its prices are missing', () => {
      expect(bars()).toHaveLength(4);
    });

    it('sizes each bar by its volume, standing on the axis', () => {
      const baseline = attr(query('.ea-candlestick-chart__baseline')!, 'y1');
      const [mon, tue, , thu] = bars();

      for (const bar of bars()) {
        expect(attr(bar, 'y') + attr(bar, 'height')).toBeCloseTo(baseline);
      }
      expect(attr(thu, 'height')).toBeGreaterThan(attr(tue, 'height'));
      expect(attr(tue, 'height')).toBeGreaterThan(attr(mon, 'height'));
    });

    it('lines each bar up beneath its candle', () => {
      const body = candles()[1].querySelector('.ea-candlestick-chart__body')!;
      const bar = bars()[1];

      expect(attr(bar, 'x') + attr(bar, 'width') / 2).toBeCloseTo(
        attr(body, 'x') + attr(body, 'width') / 2,
      );
    });

    it("tints each bar by its candle's direction, and neutral without a candle", () => {
      const tone = (bar: Element) =>
        ['falling', 'neutral'].find(t =>
          bar.classList.contains(`ea-candlestick-chart__volume-bar--${t}`),
        ) ?? 'rising';

      expect(bars().map(tone)).toEqual(['rising', 'falling', 'neutral', 'rising']);
    });

    it('keeps the candles above the volume pane', () => {
      const divider = attr(query('.ea-candlestick-chart__divider')!, 'y1');
      const tallest = Math.min(...bars().map(bar => attr(bar, 'y')));
      const lowest = Math.max(
        ...candles().map(candle => {
          const d = candle
            .querySelector('.ea-candlestick-chart__wick')!
            .getAttribute('d')!;
          return Math.max(
            ...(d.match(/V(-?[\d.]+)/g) ?? []).map(v => Number(v.slice(1))),
          );
        }),
      );

      expect(lowest).toBeLessThanOrEqual(divider);
      expect(tallest).toBeGreaterThan(divider);
    });

    it('labels the volume axis from zero, in a short form', () => {
      const [zero, ...labels] = queryAll('.ea-candlestick-chart__axis--volume').map(t =>
        t.textContent?.trim(),
      );

      expect(zero).toBe('0');
      expect(labels.length).toBeGreaterThan(0);
      expect(labels.every(label => /K$/.test(label ?? ''))).toBe(true);
    });

    it('titles both panes, and neither once only the prices are left', () => {
      const titles = () =>
        queryAll('.ea-candlestick-chart__pane-title').map(t => t.textContent?.trim());

      expect(titles()).toEqual(['Price', 'Volume']);

      set('showVolume', false);

      expect(titles()).toEqual([]);
    });

    it('hides the pane but keeps the volume in the tooltip when showVolume is false', () => {
      set('showVolume', false);
      press('ArrowRight');

      expect(query('.ea-candlestick-chart__volume')).toBeNull();
      expect(live()).toBe('Mon: open 100, high 108, low 98, close 106, volume 4.2K');
    });

    it('adds the volume to the tooltip and the announcement', () => {
      press('ArrowRight');
      const rows = Array.from(
        document.querySelectorAll('.ea-candlestick-chart__tooltip-row'),
      ).map(row =>
        Array.from(row.children)
          .map(cell => cell.textContent?.trim())
          .join(' '),
      );

      expect(rows).toEqual([
        'Open 100',
        'High 108',
        'Low 98',
        'Close 106',
        'Volume 4.2K',
      ]);
      expect(live()).toBe('Mon: open 100, high 108, low 98, close 106, volume 4.2K');
    });

    it('leaves the volume out for a candle without one', () => {
      press('End');

      expect(live()).toBe('Fri: open 110, high 112, low 105, close 110');
    });

    it('carries the volume in the data table, with a dash where there is none', () => {
      const headers = queryAll('.ea-candlestick-chart__table thead th').map(h =>
        h.textContent?.trim(),
      );
      const volumes = queryAll('.ea-candlestick-chart__table tbody tr').map(row =>
        row.lastElementChild?.textContent?.trim(),
      );

      expect(headers).toEqual(['Period', 'Open', 'High', 'Low', 'Close', 'Volume']);
      expect(volumes).toEqual(['4.2K', '6.8K', '3.1K', '9K', '–']);
    });

    it('uses custom volume formatting', () => {
      set('formatVolume', (value: number) => `${value} shares`);
      press('ArrowRight');

      expect(live()).toBe(
        'Mon: open 100, high 108, low 98, close 106, volume 4200 shares',
      );
    });

    it('emits the volume with the candle', () => {
      const clicks: CandlestickChartCandleEvent[] = [];
      fixture.componentInstance.candleClick.subscribe(e => clicks.push(e));
      press('ArrowRight');

      press('Enter');

      expect(clicks.map(c => c.volume)).toEqual([4200]);
    });

    it('grows the bars out of the axis, in step with their candles', () => {
      set('animation', 'cascade');
      const pane = query<SVGGElement>('.ea-candlestick-chart__volume')!;
      const baseline = attr(query('.ea-candlestick-chart__baseline')!, 'y1');

      expect(pane.style.getPropertyValue('--ea-candlestick-chart-volume-base')).toBe(
        `${baseline}px`,
      );
      expect(bars()[3].style.getPropertyValue('--ea-chart-delay')).toBe(
        candles()[2].style.getPropertyValue('--ea-chart-delay'),
      );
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

    it('prefers aria-labelledby over aria-label', () => {
      set('aria-label', 'Share price');

      set('aria-labelledby', 'price-title');

      expect(plot().getAttribute('aria-labelledby')).toBe('price-title');
      expect(plot().hasAttribute('aria-label')).toBe(false);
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
        {
          index: 4,
          label: 'Fri',
          open: 110,
          high: 112,
          low: 105,
          close: 110,
          volume: null,
        },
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

  describe('Visible window', () => {
    // Twelve rising candles, each opening 10 above the last, with growing volumes
    const LONG: CandlestickChartCandle[] = Array.from({ length: 12 }, (_, i) => ({
      label: `D${i}`,
      open: 100 + i * 10,
      high: 107 + i * 10,
      low: 98 + i * 10,
      close: 105 + i * 10,
      volume: (i + 1) * 1000,
    }));
    const ranges: CandlestickChartVisibleRange[] = [];

    function svg(): SVGSVGElement {
      return query<SVGSVGElement>('.ea-candlestick-chart__svg')!;
    }

    function inView(): string[] {
      const hit = query('.ea-candlestick-chart__hit')!;
      const left = Number(hit.getAttribute('x'));
      const right = left + Number(hit.getAttribute('width'));
      return candles()
        .map((candle, i) => {
          const body = candle.querySelector('.ea-candlestick-chart__body')!;
          const x =
            Number(body.getAttribute('x')) + Number(body.getAttribute('width')) / 2;
          return { label: LONG[i].label, x };
        })
        .filter(candle => candle.x >= left && candle.x <= right)
        .map(candle => candle.label);
    }

    function axisValues(volume: boolean): number[] {
      return queryAll('.ea-candlestick-chart__axis')
        .filter(
          t =>
            t.getAttribute('text-anchor') === 'end' &&
            t.classList.contains('ea-candlestick-chart__axis--volume') === volume,
        )
        .map(t => Number(t.textContent!.replace(/[^\d.]/g, '')));
    }

    function mouse(type: string, clientX: number, buttons = 1): void {
      svg().dispatchEvent(new MouseEvent(type, { clientX, buttons, bubbles: true }));
      fixture.detectChanges();
    }

    function pinch(deltaY: number): WheelEvent {
      const wheel = new WheelEvent('wheel', { deltaY, cancelable: true });
      // happy-dom drops modifier keys and pointer coordinates from a WheelEvent's init dictionary
      Object.defineProperty(wheel, 'ctrlKey', { value: true });
      Object.defineProperty(wheel, 'clientX', { value: 0 });
      svg().dispatchEvent(wheel);
      fixture.detectChanges();
      return wheel;
    }

    beforeEach(() => {
      ranges.length = 0;
      fixture.componentInstance.visibleRangeChange.subscribe(r => ranges.push(r));
      fixture.componentRef.setInput('data', LONG);
      set('visibleXSpan', 4);
    });

    it('opens on the latest candles, clipped to the plot', () => {
      expect(inView()).toEqual(['D8', 'D9', 'D10', 'D11']);
      expect(query('.ea-candlestick-chart--pannable')).toBeTruthy();
      expect(
        query('g[clip-path]')!.querySelectorAll('.ea-candlestick-chart__candle'),
      ).toHaveLength(12);
    });

    it('labels only the periods in view', () => {
      const labels = queryAll('.ea-candlestick-chart__axis')
        .filter(t => t.getAttribute('text-anchor') !== 'end')
        .map(t => t.textContent!.trim());

      expect(labels.length).toBeGreaterThan(0);
      expect(labels.every(label => ['D8', 'D9', 'D10', 'D11'].includes(label))).toBe(
        true,
      );
    });

    it('fits the price and volume axes to the candles in view', () => {
      expect(Math.min(...axisValues(false))).toBeGreaterThan(170);

      press('Home');

      expect(Math.max(...axisValues(false))).toBeLessThan(LONG[11].high);
      expect(Math.max(...axisValues(true))).toBeLessThan(10);
    });

    it('keeps the whole price range when no candle in view has its prices', () => {
      set(
        'data',
        LONG.map((candle, i) => (i >= 8 ? { ...candle, high: NaN } : candle)),
      );

      expect(Math.min(...axisValues(false))).toBeLessThan(110);
    });

    it('pans with a horizontal wheel and with Shift + wheel', () => {
      const swipe = new WheelEvent('wheel', { deltaX: -10000, cancelable: true });
      svg().dispatchEvent(swipe);
      fixture.detectChanges();

      expect(swipe.defaultPrevented).toBe(true);
      expect(inView()).toEqual(['D0', 'D1', 'D2', 'D3']);
      expect(ranges.at(-1)).toEqual({ start: 0, end: 4 });

      const shifted = new WheelEvent('wheel', {
        deltaY: 10,
        deltaMode: WheelEvent.DOM_DELTA_LINE,
        cancelable: true,
      });
      Object.defineProperty(shifted, 'shiftKey', { value: true });
      svg().dispatchEvent(shifted);
      fixture.detectChanges();

      expect(ranges.at(-1)!.start).toBeGreaterThan(0);
    });

    it('leaves a vertical wheel to scroll the page', () => {
      const scroll = new WheelEvent('wheel', { deltaY: 40, cancelable: true });

      svg().dispatchEvent(scroll);

      expect(scroll.defaultPrevented).toBe(false);
      expect(ranges).toEqual([]);
    });

    it('widens and narrows the window with a pinch reported as Ctrl + wheel', () => {
      const out = pinch(60);

      expect(out.defaultPrevented).toBe(true);
      const widened = ranges.at(-1)!;
      expect(widened.end - widened.start).toBeGreaterThan(4);

      pinch(1000);

      expect(query('.ea-candlestick-chart--pannable')).toBeNull();

      pinch(-1000);

      const narrowed = ranges.at(-1)!;
      expect(narrowed.end - narrowed.start).toBe(2);
      expect(query('.ea-candlestick-chart--pannable')).toBeTruthy();
    });

    it('scales the window with Safari pinch gestures', () => {
      const start = new Event('gesturestart', { cancelable: true });
      svg().dispatchEvent(start);
      const change = new Event('gesturechange', { cancelable: true });
      Object.defineProperty(change, 'scale', { value: 0.5 });
      Object.defineProperty(change, 'clientX', { value: 0 });
      svg().dispatchEvent(change);
      svg().dispatchEvent(new Event('gestureend'));
      fixture.detectChanges();

      expect(start.defaultPrevented).toBe(true);
      expect(change.defaultPrevented).toBe(true);
      const range = ranges.at(-1)!;
      expect(range.end - range.start).toBeCloseTo(8);
    });

    it('ignores a pinch on a chart with no window', () => {
      set('visibleXSpan', null);

      const wheel = pinch(60);
      const gesture = new Event('gesturestart', { cancelable: true });
      svg().dispatchEvent(gesture);

      expect(wheel.defaultPrevented).toBe(false);
      expect(gesture.defaultPrevented).toBe(false);
      expect(ranges).toEqual([]);
    });

    it('pans with a drag and swallows the click that ends it', () => {
      const clicks: CandlestickChartCandleEvent[] = [];
      fixture.componentInstance.candleClick.subscribe(e => clicks.push(e));

      mouse('pointerdown', 300);
      mouse('pointermove', 302);
      expect(ranges).toEqual([]);

      mouse('pointermove', 800);
      expect(query('.ea-candlestick-chart--panning')).toBeTruthy();
      mouse('pointerup', 800, 0);
      svg().dispatchEvent(new MouseEvent('click', { bubbles: true }));

      expect(ranges.at(-1)!.end).toBeLessThan(12);
      expect(query('.ea-candlestick-chart--panning')).toBeNull();
      expect(clicks).toEqual([]);
    });

    it('forgets a drag released outside the chart', () => {
      mouse('pointerdown', 300);
      mouse('pointermove', 800, 0);

      expect(ranges).toEqual([]);
    });

    it('highlights the candle under the pointer within the window', () => {
      const body = candles()[9].querySelector('.ea-candlestick-chart__body')!;
      const x = Number(body.getAttribute('x')) + Number(body.getAttribute('width')) / 2;

      mouse('pointermove', x, 0);

      expect(live()).toMatch(/^D9: /);
    });

    it('focuses the first candle in view and pans as the arrows leave it', () => {
      plot().dispatchEvent(new FocusEvent('focus'));
      fixture.detectChanges();

      expect(live()).toMatch(/^D8: /);

      press('ArrowLeft');

      expect(ranges.at(-1)).toEqual({ start: 7, end: 11 });
      expect(inView()).toContain('D7');

      press('Home');

      expect(ranges.at(-1)).toEqual({ start: 0, end: 4 });

      press('End');

      expect(ranges.at(-1)).toEqual({ start: 8, end: 12 });
    });

    it('lists every candle in the data table', () => {
      expect(queryAll('.ea-candlestick-chart__table tbody tr')).toHaveLength(12);
    });

    it('shows every candle once the span covers them', () => {
      set('visibleXSpan', 20);

      expect(inView()).toHaveLength(12);
      expect(query('.ea-candlestick-chart--pannable')).toBeNull();
      expect(query('g[clip-path]')).toBeNull();
    });
  });
});
