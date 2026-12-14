import { Component } from '@angular/core';
import { type ComponentFixture, TestBed } from '@angular/core/testing';

import { RangeSliderComponent, type RangeSliderValue } from './range-slider.component';

describe('RangeSliderComponent', () => {
  let fixture: ComponentFixture<RangeSliderComponent>;
  let component: RangeSliderComponent;

  function getLowThumb(): HTMLElement {
    return fixture.nativeElement.querySelector('.ea-range-slider__thumb--low');
  }

  function getHighThumb(): HTMLElement {
    return fixture.nativeElement.querySelector('.ea-range-slider__thumb--high');
  }

  function dispatchKey(target: HTMLElement, key: string): void {
    target.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
    fixture.detectChanges();
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RangeSliderComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(RangeSliderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  describe('Rendering', () => {
    it('renders two thumbs', () => {
      expect(getLowThumb()).toBeTruthy();
      expect(getHighThumb()).toBeTruthy();
    });

    it('applies size class', () => {
      fixture.componentRef.setInput('size', 'lg');
      fixture.detectChanges();

      expect(fixture.nativeElement.querySelector('.ea-range-slider--lg')).toBeTruthy();
    });

    it('renders min/max labels when enabled', () => {
      fixture.componentRef.setInput('showMinMaxLabels', true);
      fixture.detectChanges();

      const labels = fixture.nativeElement.querySelectorAll(
        '.ea-range-slider__minmax-label',
      );

      expect(labels.length).toBe(2);
    });

    it('shows the value with showValue even when no label is set', () => {
      fixture.componentRef.setInput('showValue', true);
      fixture.componentRef.setInput('value', [20, 80] as RangeSliderValue);
      fixture.detectChanges();

      const value = fixture.nativeElement.querySelector('.ea-range-slider-field__value');

      expect(value).toBeTruthy();
      expect(value.textContent).toContain('20');
      expect(value.textContent).toContain('80');
    });

    it('renders error message and sets aria-invalid on both thumbs', () => {
      fixture.componentRef.setInput('errorMsg', 'Out of range');
      fixture.detectChanges();

      expect(fixture.nativeElement.textContent).toContain('Out of range');
      expect(getLowThumb().getAttribute('aria-invalid')).toBe('true');
      expect(getHighThumb().getAttribute('aria-invalid')).toBe('true');
    });
  });

  describe('Aria attributes', () => {
    it("constrains each thumb's aria-valuemin/max by the opposite thumb", () => {
      fixture.componentRef.setInput('min', 0);
      fixture.componentRef.setInput('max', 100);
      fixture.componentRef.setInput('value', [20, 80] as RangeSliderValue);
      fixture.detectChanges();

      expect(getLowThumb().getAttribute('aria-valuemin')).toBe('0');
      expect(getLowThumb().getAttribute('aria-valuemax')).toBe('80');
      expect(getLowThumb().getAttribute('aria-valuenow')).toBe('20');
      expect(getHighThumb().getAttribute('aria-valuemin')).toBe('20');
      expect(getHighThumb().getAttribute('aria-valuemax')).toBe('100');
      expect(getHighThumb().getAttribute('aria-valuenow')).toBe('80');
    });

    it('uses formatValue for each thumb aria-valuetext', () => {
      fixture.componentRef.setInput('value', [25, 75] as RangeSliderValue);
      fixture.componentRef.setInput('formatValue', (v: number) => `${v}%`);
      fixture.detectChanges();

      expect(getLowThumb().getAttribute('aria-valuetext')).toBe('25%');
      expect(getHighThumb().getAttribute('aria-valuetext')).toBe('75%');
    });
  });

  describe('Value formatting', () => {
    function getValueText(): string {
      return (
        fixture.nativeElement.querySelector('.ea-range-slider-field__value')
          ?.textContent ?? ''
      );
    }

    it('groups thousands with commas by default', () => {
      fixture.componentRef.setInput('showValue', true);
      fixture.componentRef.setInput('max', 1000000);
      fixture.componentRef.setInput('value', [1000, 12345] as RangeSliderValue);
      fixture.detectChanges();

      expect(getValueText()).toContain('1,000');
      expect(getValueText()).toContain('12,345');
    });

    it('shows plain numbers when groupThousands is false', () => {
      fixture.componentRef.setInput('showValue', true);
      fixture.componentRef.setInput('max', 1000000);
      fixture.componentRef.setInput('value', [1000, 12345] as RangeSliderValue);
      fixture.componentRef.setInput('groupThousands', false);
      fixture.detectChanges();

      expect(getValueText()).toContain('12345');
      expect(getValueText()).not.toContain('12,345');
    });

    it('lets a custom formatValue bypass grouping', () => {
      fixture.componentRef.setInput('showValue', true);
      fixture.componentRef.setInput('max', 1000000);
      fixture.componentRef.setInput('value', [1000, 12345] as RangeSliderValue);
      fixture.componentRef.setInput('formatValue', (v: number) => `$${v}`);
      fixture.detectChanges();

      expect(getValueText()).toContain('$12345');
    });

    it('groups the value again once formatValue is cleared to null', () => {
      fixture.componentRef.setInput('showValue', true);
      fixture.componentRef.setInput('max', 1000000);
      fixture.componentRef.setInput('value', [1000, 12345] as RangeSliderValue);
      fixture.componentRef.setInput('formatValue', (v: number) => `$${v}`);
      fixture.detectChanges();

      fixture.componentRef.setInput('formatValue', null);
      fixture.detectChanges();

      expect(getValueText()).toContain('12,345');
    });
  });

  describe('Value invariants', () => {
    it('swaps low and high when given an inverted tuple', () => {
      component.writeValue([70, 30]);

      expect(component.clampedValue()).toEqual([30, 70]);
    });

    it('clamps both ends to [min, max]', () => {
      fixture.componentRef.setInput('min', 10);
      fixture.componentRef.setInput('max', 90);
      component.writeValue([-5, 200]);

      expect(component.clampedValue()).toEqual([10, 90]);
    });
  });

  describe('Keyboard navigation', () => {
    beforeEach(() => {
      fixture.componentRef.setInput('min', 0);
      fixture.componentRef.setInput('max', 100);
      fixture.componentRef.setInput('step', 1);
      fixture.componentRef.setInput('value', [20, 80] as RangeSliderValue);
      fixture.detectChanges();
    });

    it('moves only the low thumb when low is focused', () => {
      dispatchKey(getLowThumb(), 'ArrowRight');

      expect(component.value()).toEqual([21, 80]);
    });

    it('moves only the high thumb when high is focused', () => {
      dispatchKey(getHighThumb(), 'ArrowLeft');

      expect(component.value()).toEqual([20, 79]);
    });

    it('prevents the low thumb from crossing the high thumb', () => {
      fixture.componentRef.setInput('value', [79, 80] as RangeSliderValue);
      fixture.detectChanges();

      dispatchKey(getLowThumb(), 'ArrowRight');
      dispatchKey(getLowThumb(), 'ArrowRight');

      expect(component.value()).toEqual([80, 80]);
    });

    it('prevents the high thumb from crossing the low thumb', () => {
      fixture.componentRef.setInput('value', [20, 21] as RangeSliderValue);
      fixture.detectChanges();

      dispatchKey(getHighThumb(), 'ArrowLeft');
      dispatchKey(getHighThumb(), 'ArrowLeft');

      expect(component.value()).toEqual([20, 20]);
    });

    it('jumps the low thumb to min on Home', () => {
      dispatchKey(getLowThumb(), 'Home');

      expect(component.value()).toEqual([0, 80]);
    });

    it('jumps the high thumb to max on End', () => {
      dispatchKey(getHighThumb(), 'End');

      expect(component.value()).toEqual([20, 100]);
    });

    it('does not respond when disabled', () => {
      fixture.componentRef.setInput('disabled', true);
      fixture.detectChanges();

      dispatchKey(getLowThumb(), 'ArrowRight');

      expect(component.value()).toEqual([20, 80]);
    });
  });

  describe('ControlValueAccessor', () => {
    it('writeValue updates the value tuple', () => {
      component.writeValue([15, 85]);

      expect(component.value()).toEqual([15, 85]);
    });

    it('writeValue falls back to [min, max] for invalid input', () => {
      fixture.componentRef.setInput('min', 5);
      fixture.componentRef.setInput('max', 95);
      component.writeValue(null);

      expect(component.value()).toEqual([5, 95]);
    });

    it('setDisabledState reflects in isDisabled', () => {
      component.setDisabledState(true);

      expect(component.isDisabled()).toBe(true);
    });

    it('registerOnChange fires when a thumb moves via keyboard', () => {
      const changes: [number, number][] = [];
      component.registerOnChange(v => changes.push([...v] as [number, number]));
      component.writeValue([20, 80]);
      fixture.detectChanges();

      const lowThumb = fixture.nativeElement.querySelector(
        '.ea-range-slider__thumb--low',
      ) as HTMLElement;
      lowThumb.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));

      expect(changes).toEqual([[21, 80]]);
    });

    it('registerOnTouched fires on thumb blur', () => {
      let touched = 0;
      component.registerOnTouched(() => touched++);
      fixture.detectChanges();

      const highThumb = fixture.nativeElement.querySelector(
        '.ea-range-slider__thumb--high',
      ) as HTMLElement;
      highThumb.dispatchEvent(new Event('blur'));

      expect(touched).toBe(1);
    });
  });

  describe('Keyboard navigation', () => {
    function getLow(): HTMLElement {
      return fixture.nativeElement.querySelector('.ea-range-slider__thumb--low');
    }
    function getHigh(): HTMLElement {
      return fixture.nativeElement.querySelector('.ea-range-slider__thumb--high');
    }
    function keyOn(thumb: HTMLElement, key: string): void {
      thumb.dispatchEvent(new KeyboardEvent('keydown', { key }));
    }

    beforeEach(() => {
      component.writeValue([20, 80]);
      fixture.detectChanges();
    });

    it('arrow keys step each thumb by `step`', () => {
      keyOn(getLow(), 'ArrowRight');
      expect(component.value()).toEqual([21, 80]);
      keyOn(getHigh(), 'ArrowLeft');
      expect(component.value()).toEqual([21, 79]);
      keyOn(getHigh(), 'ArrowUp');
      expect(component.value()).toEqual([21, 80]);
      keyOn(getLow(), 'ArrowDown');
      expect(component.value()).toEqual([20, 80]);
    });

    it('PageUp / PageDown jump by a larger step', () => {
      keyOn(getLow(), 'PageUp');
      expect(component.value()[0]).toBe(30);
      keyOn(getHigh(), 'PageDown');
      expect(component.value()[1]).toBe(70);
    });

    it('Home and End snap a thumb to the bounds', () => {
      keyOn(getLow(), 'Home');
      expect(component.value()[0]).toBe(0);
      keyOn(getHigh(), 'End');
      expect(component.value()[1]).toBe(100);
    });

    it('ignores keys with no mapping', () => {
      keyOn(getLow(), 'a');
      expect(component.value()).toEqual([20, 80]);
    });

    it('ignores keyboard input when disabled', () => {
      component.setDisabledState(true);
      fixture.detectChanges();
      keyOn(getLow(), 'ArrowRight');
      expect(component.value()).toEqual([20, 80]);
    });
  });

  /**
   * Dragging is the primary way most people set a range, and the thumb-picking
   * rule (grab whichever thumb is nearer, never let them cross) is the part a
   * refactor is most likely to get subtly wrong.
   */
  describe('Pointer dragging', () => {
    function track(): HTMLElement {
      return fixture.nativeElement.querySelector('.ea-range-slider__track');
    }

    /** jsdom lays nothing out, so the track needs a measurable box. */
    function stubTrackRect(): void {
      track().getBoundingClientRect = () =>
        ({ left: 0, width: 100, top: 0, height: 8 }) as DOMRect;
    }

    function pointer(type: string, clientX: number): void {
      const event = new PointerEvent(type, { clientX, bubbles: true, pointerId: 1 });
      track().dispatchEvent(event);
      fixture.detectChanges();
    }

    beforeEach(() => {
      fixture.componentRef.setInput('value', [20, 80]);
      fixture.detectChanges();
      stubTrackRect();
    });

    it('grabs the nearer thumb and moves it to the press', () => {
      pointer('pointerdown', 30);

      expect(component.value()).toEqual([30, 80]);
    });

    it('grabs the high thumb when the press is nearer to it', () => {
      pointer('pointerdown', 70);

      expect(component.value()).toEqual([20, 70]);
    });

    it('breaks a tie toward the low thumb', () => {
      pointer('pointerdown', 50);

      expect(component.value()).toEqual([50, 80]);
    });

    it('keeps following the pointer until release', () => {
      pointer('pointerdown', 30);

      pointer('pointermove', 45);

      expect(component.value()).toEqual([45, 80]);

      pointer('pointerup', 45);
      pointer('pointermove', 10);

      expect(component.value()).toEqual([45, 80]);
    });

    it('refuses to drag the low thumb past the high one', () => {
      pointer('pointerdown', 30);

      pointer('pointermove', 95);

      const [low, high] = component.value();

      expect(low).toBeLessThanOrEqual(high);
      expect(high).toBe(80);
    });

    it('clamps a drag beyond the track to the bounds', () => {
      pointer('pointerdown', 30);

      pointer('pointermove', -50);

      expect(component.value()).toEqual([0, 80]);
    });

    it('ignores pointer input while disabled', () => {
      fixture.componentRef.setInput('disabled', true);
      fixture.detectChanges();

      pointer('pointerdown', 50);

      expect(component.value()).toEqual([20, 80]);
    });
  });

  describe('aria-label', () => {
    function getName(): HTMLElement | null {
      return fixture.nativeElement.querySelector('#price-aria-label');
    }

    beforeEach(() => {
      fixture.componentRef.setInput('id', 'price');
    });

    it('reads aria-label ahead of each thumb label when no label is set', () => {
      fixture.componentRef.setInput('aria-label', 'Price');

      fixture.detectChanges();

      expect(getName()?.textContent?.trim()).toBe('Price');
      expect(getLowThumb().getAttribute('aria-labelledby')).toBe(
        'price-aria-label price-low-label',
      );
      expect(getHighThumb().getAttribute('aria-labelledby')).toBe(
        'price-aria-label price-high-label',
      );
    });

    it('leaves the name to the visible label when one is set', () => {
      fixture.componentRef.setInput('aria-label', 'Price');
      fixture.componentRef.setInput('label', 'Price range');

      fixture.detectChanges();

      expect(getName()).toBeNull();
      expect(getLowThumb().getAttribute('aria-labelledby')).toBe(
        'price-label price-low-label',
      );
    });

    it('names the thumbs from aria-labelledby ahead of aria-label and the label', () => {
      fixture.componentRef.setInput('aria-labelledby', 'filter-price');
      fixture.componentRef.setInput('aria-label', 'Price');
      fixture.componentRef.setInput('label', 'Price range');

      fixture.detectChanges();

      expect(getName()).toBeNull();
      expect(getLowThumb().getAttribute('aria-labelledby')).toBe(
        'filter-price price-low-label',
      );
    });
  });

  describe('aria-labelledby', () => {
    @Component({
      imports: [RangeSliderComponent],
      template: `
        <span id="price-label">Price</span>
        <ea-range-slider
          aria-labelledby="price-label"
          [id]="'price'" />
      `,
    })
    class LabelledByHostComponent {}

    it('names the field from the given elements, leaving the host element bare', () => {
      const host = TestBed.createComponent(LabelledByHostComponent);

      host.detectChanges();

      const component: HTMLElement = host.nativeElement.querySelector('ea-range-slider');
      const named = component.querySelector('[role="slider"]')!;
      expect(component.hasAttribute('aria-labelledby')).toBe(false);
      expect(named.getAttribute('aria-labelledby')).toBe('price-label price-low-label');
      host.destroy();
    });
  });

  describe('Read-only state', () => {
    beforeEach(() => {
      fixture.componentRef.setInput('value', [20, 80] as RangeSliderValue);
      fixture.componentRef.setInput('readonly', true);
      fixture.detectChanges();
    });

    it('keeps both thumbs focusable and exposes aria-readonly on each', () => {
      for (const thumb of [getLowThumb(), getHighThumb()]) {
        expect(thumb.getAttribute('tabindex')).toBe('0');
        expect(thumb.getAttribute('aria-readonly')).toBe('true');
      }
    });

    it('ignores the arrow keys on either thumb', () => {
      dispatchKey(getLowThumb(), 'ArrowRight');
      dispatchKey(getHighThumb(), 'ArrowLeft');

      expect(component.value()).toEqual([20, 80]);
    });

    it('ignores a press on the track', () => {
      const track: HTMLElement = fixture.nativeElement.querySelector(
        '.ea-range-slider__track',
      );
      track.getBoundingClientRect = () =>
        ({ left: 0, width: 100, top: 0, height: 8 }) as DOMRect;

      track.dispatchEvent(
        new PointerEvent('pointerdown', {
          clientX: 50,
          bubbles: true,
          pointerId: 1,
          buttons: 1,
        }),
      );
      fixture.detectChanges();

      expect(component.value()).toEqual([20, 80]);
    });
  });
});
