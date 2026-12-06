import { type ComponentFixture, TestBed } from '@angular/core/testing';

import { StatComponent } from './stat.component';

describe('StatComponent', () => {
  let fixture: ComponentFixture<StatComponent>;
  let el: HTMLElement;

  function query<T extends Element>(selector: string): T | null {
    return el.querySelector<T>(selector);
  }

  function text(selector: string): string | undefined {
    return query(selector)?.textContent?.trim();
  }

  function set(inputs: Record<string, unknown>): void {
    for (const [name, value] of Object.entries(inputs)) {
      fixture.componentRef.setInput(name, value);
    }
    fixture.detectChanges();
  }

  function change(): HTMLElement | null {
    return query<HTMLElement>('.ea-stat__change');
  }

  function shownChange(): string | undefined {
    return change()?.querySelector('bdi')?.textContent?.trim();
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StatComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(StatComponent);
    fixture.componentRef.setInput('label', 'Revenue');
    fixture.componentRef.setInput('value', 48200);
    fixture.detectChanges();
    el = fixture.nativeElement;
  });

  describe('Rendering', () => {
    it('shows the label above the locale-grouped value', () => {
      expect(text('.ea-stat__label')).toBe('Revenue');
      expect(text('.ea-stat__value')).toBe('48,200');
    });

    it('formats the value with formatValue', () => {
      set({ formatValue: (value: number) => `$${value / 1000}k` });

      expect(text('.ea-stat__value')).toBe('$48.2k');
    });

    it('leaves out the label when it is empty', () => {
      set({ label: '' });

      expect(query('.ea-stat__label')).toBeNull();
    });

    it('applies the size and variant classes', () => {
      set({ size: 'lg', variant: 'filled' });

      const root = query('.ea-stat')!;
      expect(root.classList).toContain('ea-stat--lg');
      expect(root.classList).toContain('ea-stat--filled');
    });

    it('shows no change without a previous value', () => {
      expect(change()).toBeNull();
    });
  });

  describe('Change', () => {
    it('prints a rise as a signed percentage with an up arrow', () => {
      set({ previousValue: 42900 });

      expect(shownChange()).toBe('+12.4%');
      expect(query('.ea-stat__change ea-icon-arrow-up')).not.toBeNull();
      expect(query('.ea-stat__change ea-icon-arrow-down')).toBeNull();
    });

    it('prints a fall as a negative percentage with a down arrow', () => {
      set({ value: 1840, previousValue: 2000 });

      expect(shownChange()).toBe('-8%');
      expect(query('.ea-stat__change ea-icon-arrow-down')).not.toBeNull();
    });

    it('prints the signed difference in the absolute format', () => {
      set({ previousValue: 42900, changeFormat: 'absolute' });

      expect(shownChange()).toBe('+5,300');
    });

    it('formats an absolute change with formatValue', () => {
      set({
        previousValue: 42900,
        changeFormat: 'absolute',
        formatValue: (value: number) => `$${value}`,
      });

      expect(shownChange()).toBe('+$5300');
    });

    it('prints the difference for a change from zero, which has no percentage', () => {
      set({ value: 120, previousValue: 0 });

      expect(shownChange()).toBe('+120');
    });

    it('measures the percentage against the size of a negative previous value', () => {
      set({ value: -50, previousValue: -100 });

      expect(shownChange()).toBe('+50%');
    });

    it('shows no arrow and the neutral tone when nothing changed', () => {
      set({ previousValue: 48200 });

      expect(shownChange()).toBe('0%');
      expect(query('.ea-stat__arrow')).toBeNull();
      expect(change()!.classList).toContain('ea-stat__change--neutral');
    });

    it('puts a rise in the positive tone and a fall in the negative tone', () => {
      set({ previousValue: 42900 });
      expect(change()!.classList).toContain('ea-stat__change--positive');

      set({ previousValue: 50000 });
      expect(change()!.classList).toContain('ea-stat__change--negative');
    });

    it('swaps the tones when invertTone is set', () => {
      set({ previousValue: 42900, invertTone: true });
      expect(change()!.classList).toContain('ea-stat__change--negative');

      set({ previousValue: 50000 });
      expect(change()!.classList).toContain('ea-stat__change--positive');
    });

    it('keeps the arrow on the direction when the tone is inverted', () => {
      set({ previousValue: 42900, invertTone: true });

      expect(query('.ea-stat__change ea-icon-arrow-up')).not.toBeNull();
    });

    it('shows the caption after the change', () => {
      set({ previousValue: 42900, caption: 'vs last month' });

      expect(text('.ea-stat__meta .ea-stat__caption')).toBe('vs last month');
    });

    it('shows the caption on its own without a previous value', () => {
      set({ caption: 'Year to date' });

      expect(change()).toBeNull();
      expect(text('.ea-stat__caption')).toBe('Year to date');
    });
  });

  describe('Accessibility', () => {
    it('reads out a rise in words, hiding the signed figure', () => {
      set({ previousValue: 42900 });

      expect(text('.ea-stat__spoken')).toBe('Up 12.4%');
      expect(change()!.querySelector('bdi')!.getAttribute('aria-hidden')).toBe('true');
    });

    it('reads out a fall in words', () => {
      set({ value: 1840, previousValue: 2000 });

      expect(text('.ea-stat__spoken')).toBe('Down 8%');
    });

    it('reads out an absolute change by its size', () => {
      set({ value: 1840, previousValue: 2000, changeFormat: 'absolute' });

      expect(text('.ea-stat__spoken')).toBe('Down 160');
    });

    it('reads out an unchanged figure', () => {
      set({ previousValue: 48200 });

      expect(text('.ea-stat__spoken')).toBe('No change');
    });

    it('hides the arrow from assistive technology', () => {
      set({ previousValue: 42900 });

      expect(query('.ea-stat__arrow svg')!.getAttribute('aria-hidden')).toBe('true');
    });
  });

  describe('Sparkline', () => {
    it('renders no sparkline without values', () => {
      expect(query('ea-sparkline')).toBeNull();
    });

    it('renders no sparkline when every value is missing', () => {
      set({ sparkline: [null, null] });

      expect(query('ea-sparkline')).toBeNull();
    });

    it('draws the values as a sparkline in the chosen variant', () => {
      set({ sparkline: [3, 5, 4, 8], sparklineVariant: 'bar' });

      expect(query('ea-sparkline')).not.toBeNull();
      expect(el.querySelectorAll('.ea-sparkline__bar').length).toBe(4);
    });

    it('sizes the sparkline to the tile size', () => {
      set({ sparkline: [3, 5, 4, 8] });
      expect(query<HTMLElement>('.ea-sparkline')!.style.height).toBe('32px');

      set({ size: 'xl' });
      expect(query<HTMLElement>('.ea-sparkline')!.style.height).toBe('40px');
    });
  });
});
