import { signal } from '@angular/core';

import { type ChartDomain, ChartPanZoom } from './chart-pan-zoom';

interface Setup {
  span?: number | null;
  first?: number;
  last?: number;
  edgeInset?: number;
  minSpan?: number;
}

describe('ChartPanZoom', () => {
  const clearActive = vi.fn<() => void>();
  const rangeChange = vi.fn<(range: { start: number; end: number }) => void>();

  // A plot 100px wide starting 10px into its element, over positions 0 to 100 by default
  function setup({
    span = 20,
    first = 0,
    last = 100,
    edgeInset,
    minSpan = 5,
  }: Setup = {}) {
    const visibleXSpan = signal<number | null>(span);
    const data = signal(0);
    const domain = (): ChartDomain => panZoom.domainOf(first, last);
    const panZoom: ChartPanZoom = new ChartPanZoom({
      visibleXSpan,
      resetOn: () => data(),
      domain,
      plot: () => ({ left: 10, plotWidth: 100 }),
      edgeInset,
      minSpan: () => minSpan,
      clearActive,
      rangeChange,
    });
    const element = document.createElement('div');
    const moves: boolean[] = [];
    const releases: boolean[] = [];
    element.addEventListener('pointerdown', e => panZoom.press(e));
    element.addEventListener('pointermove', e => moves.push(panZoom.move(e)));
    element.addEventListener('pointerup', e => releases.push(panZoom.release(e)));
    element.addEventListener('pointercancel', e => panZoom.onPointerCancel(e));
    element.addEventListener('wheel', e => panZoom.onWheel(e));
    element.addEventListener('gesturestart', e => panZoom.onGestureStart(e));
    element.addEventListener('gesturechange', e => panZoom.onGestureChange(e));
    element.addEventListener('gestureend', () => panZoom.onGestureEnd());

    const pointer = (type: string, clientX: number, init: PointerEventInit = {}) =>
      element.dispatchEvent(
        new PointerEvent(type, { clientX, buttons: 1, pointerId: 1, ...init }),
      );
    // happy-dom drops modifier keys and pointer coordinates from a WheelEvent's init dictionary
    const wheel = (init: WheelEventInit): WheelEvent => {
      const event = new WheelEvent('wheel', { ...init, cancelable: true });
      for (const key of ['ctrlKey', 'shiftKey', 'clientX'] as const) {
        Object.defineProperty(event, key, {
          value: init[key] ?? (key === 'clientX' && 0),
        });
      }
      element.dispatchEvent(event);
      return event;
    };
    const gesture = (type: string, props: object = {}): Event => {
      const event = Object.assign(new Event(type, { cancelable: true }), props);
      element.dispatchEvent(event);
      return event;
    };
    return {
      panZoom,
      domain,
      data,
      visibleXSpan,
      moves,
      releases,
      pointer,
      wheel,
      gesture,
    };
  }

  describe('Window', () => {
    it('opens on the latest stretch', () => {
      const { domain } = setup();

      expect(domain()).toEqual({ first: 0, last: 100, start: 80, end: 100, span: 20 });
    });

    it.each([null, 0, -5, 100, 250])('shows everything for a span of %s', span => {
      const { domain } = setup({ span });

      expect(domain()).toEqual({ first: 0, last: 100, start: 0, end: 100, span: null });
    });

    it('returns to the latest stretch when the data changes', () => {
      const { panZoom, domain, data } = setup();
      panZoom.reveal(10);

      data.set(1);

      expect(domain().end).toBe(100);
    });

    it('drops its zoom when the visible span changes', () => {
      const { domain, visibleXSpan, wheel } = setup();
      wheel({ ctrlKey: true, deltaY: 50 });

      visibleXSpan.set(30);

      expect(domain()).toMatchObject({ start: 70, end: 100, span: 30 });
    });

    it('keeps its zoom when the data changes', () => {
      const { panZoom, data, wheel } = setup();
      wheel({ ctrlKey: true, deltaY: 1000 });

      data.set(1);

      expect(panZoom.span()).toBe(100);
    });
  });

  describe('Drag', () => {
    it('pans against the pointer once it travels far enough', () => {
      const { panZoom, domain, moves, pointer } = setup();

      pointer('pointerdown', 50);
      pointer('pointermove', 53);
      pointer('pointermove', 100);

      expect(moves).toEqual([false, true]);
      expect(panZoom.panning()).toBe(true);
      expect(domain()).toMatchObject({ start: 70, end: 90 });
      expect(clearActive).toHaveBeenCalledTimes(1);
      expect(rangeChange).toHaveBeenCalledExactlyOnceWith({ start: 70, end: 90 });
    });

    it('measures travel across the plot inside its edge inset', () => {
      const { domain, pointer } = setup({ edgeInset: 10 });

      pointer('pointerdown', 0);
      pointer('pointermove', 40);

      expect(domain().end).toBe(90);
    });

    it('stops at the ends of the data without reporting a range it already shows', () => {
      const { domain, pointer } = setup();

      pointer('pointerdown', 50);
      pointer('pointermove', 0);

      expect(domain().end).toBe(100);
      expect(rangeChange).not.toHaveBeenCalled();
    });

    it('suppresses only the click that ends a pan', () => {
      const { panZoom, releases, pointer } = setup();
      pointer('pointerdown', 50);
      pointer('pointermove', 100);

      pointer('pointerup', 100, { buttons: 0 });

      expect(releases).toEqual([true]);
      expect(panZoom.panning()).toBe(false);
      expect(panZoom.takeSuppressedClick()).toBe(true);
      expect(panZoom.takeSuppressedClick()).toBe(false);
    });

    it('lets the click of a plain tap through', () => {
      const { panZoom, releases, pointer } = setup();
      pointer('pointerdown', 50);

      pointer('pointerup', 50, { buttons: 0 });

      expect(releases).toEqual([false]);
      expect(panZoom.takeSuppressedClick()).toBe(false);
    });

    it('ignores other pointers', () => {
      const { panZoom, domain, moves, releases, pointer } = setup();
      pointer('pointerdown', 50);
      pointer('pointermove', 100);

      pointer('pointermove', 20, { pointerId: 2 });
      pointer('pointerup', 20, { pointerId: 2 });

      expect(moves).toEqual([true, false]);
      expect(releases).toEqual([false]);
      expect(panZoom.panning()).toBe(true);
      expect(domain().end).toBe(90);
    });

    it('never starts from a secondary button or a chart showing everything', () => {
      const windowed = setup();
      const whole = setup({ span: null });

      windowed.pointer('pointerdown', 50, { button: 2 });
      windowed.pointer('pointermove', 100);
      whole.pointer('pointerdown', 50);
      whole.pointer('pointermove', 100);

      expect(windowed.moves).toEqual([false]);
      expect(whole.moves).toEqual([false]);
    });

    it('forgets a press released outside the chart', () => {
      const { panZoom, moves, pointer } = setup();
      pointer('pointerdown', 50);
      pointer('pointermove', 100);

      pointer('pointermove', 60, { buttons: 0 });

      expect(moves).toEqual([true, false]);
      expect(panZoom.panning()).toBe(false);
    });

    it('ends when the browser takes the press over', () => {
      const { panZoom, pointer } = setup();
      pointer('pointerdown', 50);
      pointer('pointermove', 100);
      clearActive.mockClear();

      pointer('pointercancel', 100);

      expect(panZoom.panning()).toBe(false);
      expect(clearActive).toHaveBeenCalledTimes(1);
    });
  });

  describe('Wheel', () => {
    it('pans with a horizontal swipe', () => {
      const { domain, wheel } = setup();

      const event = wheel({ deltaX: -50, deltaY: 5 });

      expect(event.defaultPrevented).toBe(true);
      expect(domain()).toMatchObject({ start: 70, end: 90 });
    });

    it.each([
      ['pixels', WheelEvent.DOM_DELTA_PIXEL, -50, 90],
      ['lines', WheelEvent.DOM_DELTA_LINE, -5, 84],
      ['pages', WheelEvent.DOM_DELTA_PAGE, -1, 80],
    ])('pans with Shift + wheel measured in %s', (_, deltaMode, deltaY, end) => {
      const { domain, wheel } = setup();

      wheel({ shiftKey: true, deltaY, deltaMode });

      expect(domain().end).toBe(end);
    });

    it('leaves a plain vertical wheel to the page', () => {
      const { domain, wheel } = setup();

      const event = wheel({ deltaY: -50 });

      expect(event.defaultPrevented).toBe(false);
      expect(domain().end).toBe(100);
    });

    it('leaves the wheel alone on a chart showing everything', () => {
      const { wheel } = setup({ span: null });

      expect(wheel({ deltaX: -50 }).defaultPrevented).toBe(false);
      expect(wheel({ ctrlKey: true, deltaY: 50 }).defaultPrevented).toBe(false);
      expect(rangeChange).not.toHaveBeenCalled();
    });
  });

  describe('Pinch', () => {
    it('keeps the position under the pointer in place', () => {
      const { panZoom, domain, wheel } = setup();

      wheel({ ctrlKey: true, deltaY: 50, clientX: 60 });

      const { start, end } = domain();
      expect(panZoom.span()).toBeCloseTo(20 * Math.exp(0.5));
      expect((start + end) / 2).toBeCloseTo(83.51, 1);
      expect(rangeChange).toHaveBeenCalledExactlyOnceWith({ start, end });
    });

    it('stays between the narrowest window and all of the data', () => {
      const { panZoom, domain, wheel } = setup();

      wheel({ ctrlKey: true, deltaY: -1000 });
      const narrowest = panZoom.span();
      wheel({ ctrlKey: true, deltaY: 1000 });

      expect(narrowest).toBe(5);
      expect(domain()).toMatchObject({ start: 0, end: 100, span: null });
    });

    it('does nothing when there is nothing to zoom in on', () => {
      const { panZoom, wheel } = setup({ minSpan: Infinity });

      wheel({ ctrlKey: true, deltaY: -50 });

      expect(panZoom.span()).toBe(20);
      expect(rangeChange).not.toHaveBeenCalled();
    });

    it('scales from where a Safari gesture began', () => {
      const { panZoom, gesture } = setup();
      gesture('gesturestart');

      gesture('gesturechange', { scale: 0.5, clientX: 60 });
      gesture('gesturechange', { scale: 2, clientX: 60 });

      expect(panZoom.span()).toBe(10);
    });

    it('ignores Safari gestures that are over, malformed or on a chart showing everything', () => {
      const { panZoom, gesture } = setup();
      const whole = setup({ span: null });

      gesture('gesturestart');
      gesture('gesturechange', { scale: 0, clientX: 60 });
      gesture('gesturechange', { scale: 2 });
      gesture('gestureend');
      gesture('gesturechange', { scale: 2, clientX: 60 });

      expect(panZoom.span()).toBe(20);
      expect(whole.gesture('gesturestart').defaultPrevented).toBe(false);
    });
  });

  describe('Reveal', () => {
    it.each([
      ['back to a position before the window', 40, undefined, 40, 60],
      ['back to a stretch before the window', 40, 41, 40, 60],
      ['nowhere for a position in view', 90, undefined, 80, 100],
    ])('pans %s', (_, from, to, start, end) => {
      const { panZoom, domain } = setup();

      panZoom.reveal(from, to);

      expect(domain()).toMatchObject({ start, end });
    });

    it('pans forward until the whole stretch shows', () => {
      const { panZoom, domain } = setup();
      panZoom.reveal(0);

      panZoom.reveal(30, 31);

      expect(domain()).toMatchObject({ start: 11, end: 31 });
    });

    it('does nothing on a chart showing everything', () => {
      const { panZoom } = setup({ span: null });

      panZoom.reveal(-10);

      expect(rangeChange).not.toHaveBeenCalled();
    });
  });
});
