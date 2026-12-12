import { type ComponentFixture, TestBed } from '@angular/core/testing';

import { type GaugeBand, GaugeComponent } from './gauge.component';

const RISK_BANDS: GaugeBand[] = [
  { from: 0, to: 40, label: 'Low risk', color: 'green' },
  { from: 40, to: 70, label: 'Medium risk', color: 'orange' },
  { from: 70, to: 100, label: 'High risk', color: 'red' },
];

describe('GaugeComponent', () => {
  let fixture: ComponentFixture<GaugeComponent>;
  let el: HTMLElement;

  function query<T extends Element>(selector: string): T | null {
    return el.querySelector<T>(selector);
  }

  function set(inputs: Record<string, unknown>): void {
    for (const [name, value] of Object.entries(inputs)) {
      fixture.componentRef.setInput(name, value);
    }
    fixture.detectChanges();
  }

  function meter(): HTMLElement {
    return query<HTMLElement>('[role="meter"]')!;
  }

  function arc(): SVGPathElement {
    return query<SVGPathElement>('.ea-gauge__arc')!;
  }

  function arcColor(): string {
    return arc().style.getPropertyValue('--ea-chart-color');
  }

  function shown(selector: string): string | undefined {
    return query(selector)?.textContent?.trim();
  }

  function description(): string {
    const id = meter().getAttribute('aria-describedby')!;
    return el.querySelector(`#${id}`)!.textContent!.trim();
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GaugeComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(GaugeComponent);
    fixture.componentRef.setInput('value', 62);
    fixture.detectChanges();
    el = fixture.nativeElement;
  });

  describe('Rendering', () => {
    it('fills the arc to the share of the scale the value covers', () => {
      expect(arc().getAttribute('stroke-dasharray')).toBe('0.62 1');
    });

    it('measures the value against the min and max', () => {
      set({ value: 75, min: 50, max: 150 });

      expect(arc().getAttribute('stroke-dasharray')).toBe('0.25 1');
    });

    it('fills the arc to the nearer end for a value outside the scale', () => {
      set({ value: 128 });
      expect(arc().getAttribute('stroke-dasharray')).toBe('1 1');

      set({ value: -10 });
      expect(arc().getAttribute('stroke-dasharray')).toBe('0 1');
    });

    it('leaves the arc empty when the scale has no span', () => {
      set({ min: 100, max: 100 });

      expect(arc().getAttribute('stroke-dasharray')).toBe('0 1');
    });

    it('prints the value, unclamped, in the middle', () => {
      set({ value: 128 });

      expect(shown('.ea-gauge__value')).toBe('128');
    });

    it('formats the value and the limits with formatValue', () => {
      set({ formatValue: (value: number) => `${value}%` });

      expect(shown('.ea-gauge__value')).toBe('62%');
      expect(
        Array.from(el.querySelectorAll('.ea-gauge__limit')).map(t =>
          t.textContent!.trim(),
        ),
      ).toEqual(['0%', '100%']);
    });

    it('hides the limits when showLimits is off', () => {
      set({ showLimits: false });

      expect(query('.ea-gauge__limit')).toBeNull();
    });

    it('shows the caption beneath the value', () => {
      set({ caption: 'Risk score' });

      expect(shown('.ea-gauge__caption')).toBe('Risk score');
    });

    it('caps its width at the width input', () => {
      set({ width: 200 });

      expect(query<HTMLElement>('.ea-gauge__figure')!.style.width).toBe('200px');
    });

    it('applies the size class', () => {
      set({ size: 'lg' });

      expect(query('.ea-gauge')!.classList).toContain('ea-gauge--lg');
    });

    it('colors the arc with the first palette color by default', () => {
      expect(arcColor()).toBe('var(--color-chart-1)');
    });
  });

  describe('Bands', () => {
    beforeEach(() => set({ bands: RISK_BANDS }));

    it('draws a ring segment per band in its color', () => {
      const bands = Array.from(el.querySelectorAll<SVGPathElement>('.ea-gauge__band'));

      expect(bands.map(band => band.style.getPropertyValue('--ea-chart-color'))).toEqual([
        'green',
        'orange',
        'red',
      ]);
    });

    it('colors the arc with the band the value falls in', () => {
      expect(arcColor()).toBe('orange');

      set({ value: 12 });
      expect(arcColor()).toBe('green');
    });

    it('puts a value on a boundary in the later band', () => {
      set({ value: 70 });

      expect(arcColor()).toBe('red');
    });

    it('lets the color input override the band color', () => {
      set({ color: 'rebeccapurple' });

      expect(arcColor()).toBe('rebeccapurple');
    });

    it('defaults the caption to the label of the band the value falls in', () => {
      expect(shown('.ea-gauge__caption')).toBe('Medium risk');

      set({ caption: 'Risk score' });
      expect(shown('.ea-gauge__caption')).toBe('Risk score');
    });

    it('falls back to the palette for bands without a color', () => {
      set({
        bands: [
          { from: 0, to: 50 },
          { from: 50, to: 100 },
        ],
      });

      const bands = Array.from(el.querySelectorAll<SVGPathElement>('.ea-gauge__band'));
      expect(bands.map(band => band.style.getPropertyValue('--ea-chart-color'))).toEqual([
        'var(--color-chart-1)',
        'var(--color-chart-2)',
      ]);
      expect(arcColor()).toBe('var(--color-chart-2)');
    });

    it('skips bands that are empty or outside the scale', () => {
      set({
        bands: [
          { from: 120, to: 150, label: 'Beyond' },
          { from: 30, to: 30, label: 'Empty' },
          { from: -20, to: 20, label: 'Clipped' },
        ],
      });

      expect(el.querySelectorAll('.ea-gauge__band').length).toBe(1);
      expect(description()).toBe('Clipped: 0 to 20.');
    });

    it('draws no band ring without bands', () => {
      set({ bands: [] });

      expect(query('.ea-gauge__band')).toBeNull();
    });
  });

  describe('Accessibility', () => {
    it('is a meter with its value and scale', () => {
      expect(meter().getAttribute('aria-valuenow')).toBe('62');
      expect(meter().getAttribute('aria-valuemin')).toBe('0');
      expect(meter().getAttribute('aria-valuemax')).toBe('100');
      expect(meter().getAttribute('aria-valuetext')).toBe('62');
    });

    it('keeps aria-valuenow inside the scale', () => {
      set({ value: 128 });

      expect(meter().getAttribute('aria-valuenow')).toBe('100');
      expect(meter().getAttribute('aria-valuetext')).toBe('128');
    });

    it('is named Gauge by default, then by its caption, then by aria-label', () => {
      expect(meter().getAttribute('aria-label')).toBe('Gauge');

      set({ caption: 'Risk score' });
      expect(meter().getAttribute('aria-label')).toBe('Risk score');

      set({ 'aria-label': 'Portfolio risk' });
      expect(meter().getAttribute('aria-label')).toBe('Portfolio risk');
    });

    it('prefers aria-labelledby over its caption and aria-label', () => {
      set({ caption: 'Risk score', 'aria-label': 'Portfolio risk' });

      set({ 'aria-labelledby': 'risk-title' });

      expect(meter().getAttribute('aria-labelledby')).toBe('risk-title');
      expect(meter().hasAttribute('aria-label')).toBe(false);
    });

    it('reads out the band with the value', () => {
      set({ bands: RISK_BANDS, value: 74 });

      expect(meter().getAttribute('aria-valuetext')).toBe('74, High risk');
    });

    it('describes every band', () => {
      set({ bands: [...RISK_BANDS, { from: 90, to: 100 }] });

      expect(description()).toBe(
        'Low risk: 0 to 40. Medium risk: 40 to 70. High risk: 70 to 100. 90 to 100.',
      );
    });

    it('has no description without bands', () => {
      expect(meter().hasAttribute('aria-describedby')).toBe(false);
    });

    it('hides the drawing and the printed value from assistive technology', () => {
      expect(query('.ea-gauge__svg')!.getAttribute('aria-hidden')).toBe('true');
      expect(query('.ea-gauge__center')!.getAttribute('aria-hidden')).toBe('true');
    });
  });

  describe('Animation', () => {
    it('applies the animation class', () => {
      expect(query('.ea-gauge')!.classList).toContain('ea-gauge--animate-sweep');

      set({ animation: 'fade' });
      expect(query('.ea-gauge')!.classList).toContain('ea-gauge--animate-fade');
    });

    it('keeps the arc when the value changes, so it eases to the new value', () => {
      const before = arc();

      set({ value: 80 });

      expect(arc()).toBe(before);
    });

    it('redraws the arc when the animation changes, replaying the entrance', () => {
      const before = arc();

      set({ animation: 'fade' });

      expect(arc()).not.toBe(before);
    });

    it('passes the duration to the animation', () => {
      set({ animationDuration: 900 });

      expect(
        query<HTMLElement>('.ea-gauge')!.style.getPropertyValue('--ea-chart-duration'),
      ).toBe('900ms');
    });
  });
});
