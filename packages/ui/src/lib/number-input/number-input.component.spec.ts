import { Component } from '@angular/core';
import { type ComponentFixture, TestBed } from '@angular/core/testing';

import { NumberInputComponent } from './number-input.component';

describe('NumberInputComponent', () => {
  let fixture: ComponentFixture<NumberInputComponent>;
  let component: NumberInputComponent;

  function input(): HTMLInputElement {
    return fixture.nativeElement.querySelector('input.ea-number-input');
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NumberInputComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(NumberInputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  describe('Rendering', () => {
    it('renders a bare native number input, with no stepper chrome', () => {
      expect(input().type).toBe('number');
      expect(fixture.nativeElement.querySelector('button')).toBeNull();
    });

    it('applies the size class', () => {
      fixture.componentRef.setInput('size', 'lg');
      fixture.detectChanges();

      expect(
        fixture.nativeElement.querySelector('.ea-number-input-wrapper').classList,
      ).toContain('ea-number-input-wrapper--lg');
    });

    it('renders the label when provided', () => {
      fixture.componentRef.setInput('label', 'Quantity');
      fixture.detectChanges();

      expect(
        fixture.nativeElement.querySelector('.ea-field-label')?.textContent,
      ).toContain('Quantity');
    });

    it('forwards min, max, and step to the native input', () => {
      fixture.componentRef.setInput('min', 1);
      fixture.componentRef.setInput('max', 9);
      fixture.componentRef.setInput('step', 2);
      fixture.detectChanges();

      expect(input().getAttribute('min')).toBe('1');
      expect(input().getAttribute('max')).toBe('9');
      expect(input().getAttribute('step')).toBe('2');
    });
  });

  describe('Value', () => {
    it('reflects the value in the input', () => {
      component.value.set(7);
      fixture.detectChanges();

      expect(input().value).toBe('7');
    });

    it('updates the value on input', () => {
      const el = input();
      el.value = '42';
      el.dispatchEvent(new Event('input'));

      expect(component.value()).toBe(42);
    });

    it('sets a null value for an empty input', () => {
      component.value.set(5);
      fixture.detectChanges();
      const el = input();
      el.value = '';
      el.dispatchEvent(new Event('input'));

      expect(component.value()).toBeNull();
    });

    it('clamps an out-of-range typed value on blur', () => {
      fixture.componentRef.setInput('min', 0);
      fixture.componentRef.setInput('max', 10);
      fixture.detectChanges();
      const el = input();
      el.value = '99';
      el.dispatchEvent(new Event('input'));
      el.dispatchEvent(new Event('blur'));

      expect(component.value()).toBe(10);
    });

    it('keeps the raw value on writeValue (clamps only on interaction)', () => {
      fixture.componentRef.setInput('min', 5);
      component.writeValue(1);

      expect(component.value()).toBe(1);
    });

    it('floors typed negatives at 0 when negatives are disallowed', () => {
      fixture.componentRef.setInput('allowNegative', false);
      fixture.detectChanges();
      const el = input();
      el.value = '-5';
      el.dispatchEvent(new Event('input'));
      el.dispatchEvent(new Event('blur'));

      expect(component.value()).toBe(0);
    });
  });

  describe('Forms', () => {
    it('calls onChange when a value is typed', () => {
      const onChange = vi.fn<(value: number | null) => void>();
      component.registerOnChange(onChange);

      const el = input();
      el.value = '2';
      el.dispatchEvent(new Event('input'));

      expect(onChange).toHaveBeenCalledWith(2);
    });

    // Stepping is the native control's own arrow-key behaviour now, so these
    // assert the state the browser gates that on
    it('disables the native input when disabled', () => {
      component.setDisabledState(true);
      fixture.detectChanges();

      expect(input().disabled).toBe(true);
    });

    it('marks the native input read-only when read-only', () => {
      fixture.componentRef.setInput('readonly', true);
      fixture.detectChanges();

      expect(input().readOnly).toBe(true);
    });

    it('does not emit on a no-op blur', () => {
      const onChange = vi.fn<(value: number | null) => void>();
      const changed = vi.fn<(value: number | null) => void>();
      component.registerOnChange(onChange);
      component.changed.subscribe(changed);

      input().dispatchEvent(new Event('blur'));

      expect(onChange).not.toHaveBeenCalled();
      expect(changed).not.toHaveBeenCalled();
    });
  });

  describe('Typing guards and commit', () => {
    function type(value: string): void {
      input().value = value;
      input().dispatchEvent(new Event('input'));
      fixture.detectChanges();
    }

    function keydown(key: string): KeyboardEvent {
      const event = new KeyboardEvent('keydown', { key, cancelable: true });
      input().dispatchEvent(event);
      fixture.detectChanges();
      return event;
    }

    it('blocks exponent notation, which would escape the bounds', () => {
      expect(keydown('e').defaultPrevented).toBe(true);
      expect(keydown('E').defaultPrevented).toBe(true);
    });

    it('blocks the minus sign only when negatives are disallowed', () => {
      fixture.componentRef.setInput('allowNegative', false);
      fixture.detectChanges();

      expect(keydown('-').defaultPrevented).toBe(true);

      fixture.componentRef.setInput('allowNegative', true);
      fixture.detectChanges();

      expect(keydown('-').defaultPrevented).toBe(false);
    });

    it('leaves ordinary digits alone', () => {
      expect(keydown('5').defaultPrevented).toBe(false);
    });

    it('swallows the wheel only while focused, so a page scroll cannot nudge it', () => {
      const away = new WheelEvent('wheel', { cancelable: true });
      input().dispatchEvent(away);

      expect(away.defaultPrevented).toBe(false);

      input().dispatchEvent(new Event('focus'));
      fixture.detectChanges();
      const focused = new WheelEvent('wheel', { cancelable: true });
      input().dispatchEvent(focused);

      expect(focused.defaultPrevented).toBe(true);
    });

    it('clamps into range on blur but not while typing', () => {
      fixture.componentRef.setInput('min', 0);
      fixture.componentRef.setInput('max', 10);
      fixture.detectChanges();

      type('50');

      expect(component.value()).toBe(50);

      input().dispatchEvent(new Event('blur'));
      fixture.detectChanges();

      expect(component.value()).toBe(10);
    });

    it('treats a cleared field as null', () => {
      type('7');

      type('');

      expect(component.value()).toBeNull();
    });

    it('stays quiet on a blur that changes nothing', () => {
      component.writeValue(5);
      fixture.detectChanges();
      const changed = vi.fn<(value: number | null) => void>();
      component.changed.subscribe(changed);

      input().dispatchEvent(new Event('blur'));
      fixture.detectChanges();

      expect(changed).not.toHaveBeenCalled();
    });

    it('accepts an out-of-range value written by the form without clamping it', () => {
      fixture.componentRef.setInput('max', 10);
      fixture.detectChanges();

      component.writeValue(99);
      fixture.detectChanges();

      expect(component.value()).toBe(99);
    });

    it('treats a non-numeric form value as empty', () => {
      component.writeValue(Number.NaN);

      expect(component.value()).toBeNull();
    });
  });

  describe('Fixed decimals', () => {
    function type(text: string): void {
      input().value = text;
      input().dispatchEvent(new Event('input'));
      fixture.detectChanges();
    }

    function focusField(): void {
      input().dispatchEvent(new Event('focus'));
      fixture.detectChanges();
    }

    function leaveField(): void {
      input().dispatchEvent(new Event('blur'));
      fixture.detectChanges();
    }

    function setInput(name: string, value: unknown): void {
      fixture.componentRef.setInput(name, value);
      fixture.detectChanges();
    }

    beforeEach(() => setInput('decimals', 2));

    it.each([
      [4.5, '4.50'],
      [4, '4.00'],
      [-4.5, '-4.50'],
      [1.005, '1.01'],
      [-0.001, '0.00'],
      [0.0000001, '0.00'],
    ])('shows %s as %s', (value, text) => {
      component.writeValue(value);
      fixture.detectChanges();

      expect(input().value).toBe(text);
    });

    it('shows whole numbers at 0 decimals', () => {
      setInput('decimals', 0);

      component.writeValue(4.5);
      fixture.detectChanges();

      expect(input().value).toBe('5');
    });

    it('follows a change of decimals', () => {
      component.writeValue(4.5);
      fixture.detectChanges();

      setInput('decimals', 3);

      expect(input().value).toBe('4.500');
    });

    it('leaves the text alone while typing', () => {
      focusField();

      type('4.5');

      expect(input().value).toBe('4.5');
      expect(component.value()).toBe(4.5);
    });

    it('rounds and fills in the decimals on blur', () => {
      focusField();
      type('4.567');

      leaveField();

      expect(component.value()).toBe(4.57);
      expect(input().value).toBe('4.57');
    });

    it('fills in the decimals on blur without reporting a change', () => {
      focusField();
      type('4.5');
      const changed = vi.fn<(value: number | null) => void>();
      component.changed.subscribe(changed);

      leaveField();

      expect(input().value).toBe('4.50');
      expect(changed).not.toHaveBeenCalled();
    });

    it('keeps a more precise value when the field is left untouched', () => {
      component.writeValue(4.567);
      fixture.detectChanges();
      const changed = vi.fn<(value: number | null) => void>();
      component.changed.subscribe(changed);

      focusField();
      leaveField();

      expect(component.value()).toBe(4.567);
      expect(changed).not.toHaveBeenCalled();
    });

    it('shows a clamped value with its decimals', () => {
      setInput('max', 10);
      focusField();
      type('12.5');

      leaveField();

      expect(component.value()).toBe(10);
      expect(input().value).toBe('10.00');
    });

    it('fills in the decimals after an arrow-key step', () => {
      focusField();
      input().dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp' }));

      type('5.5');

      expect(input().value).toBe('5.50');
    });

    it('lifts the whole step the browser would validate against', () => {
      expect(input().getAttribute('step')).toBe('any');

      setInput('step', 0.25);

      expect(input().getAttribute('step')).toBe('0.25');
    });

    it('keeps the number when maxDigits cuts it off at the point', () => {
      setInput('maxDigits', 4);
      focusField();

      type('100.5');

      expect(component.value()).toBe(100);
    });

    it('widens the field for the decimals unless maxDigits sets its width', () => {
      const field: HTMLElement = fixture.nativeElement.querySelector(
        '.ea-number-input-field',
      );

      expect(field.style.getPropertyValue('--ea-number-input-chars')).toBe('9');

      setInput('maxDigits', 5);

      expect(field.style.getPropertyValue('--ea-number-input-chars')).toBe('5');
    });
  });

  describe('Slots', () => {
    @Component({
      imports: [NumberInputComponent],
      template: `
        <ea-number-input label="Weight">
          <span slot="prefix">about</span>
          <span slot="suffix">kg</span>
        </ea-number-input>
      `,
    })
    class SlotsHostComponent {}

    it('places the prefix before the field and the suffix after it', () => {
      const host = TestBed.createComponent(SlotsHostComponent);

      host.detectChanges();

      const field: HTMLInputElement = host.nativeElement.querySelector('input');
      expect(field.previousElementSibling?.textContent).toBe('about');
      expect(field.nextElementSibling?.textContent).toBe('kg');
      host.destroy();
    });
  });

  describe('aria-labelledby', () => {
    @Component({
      imports: [NumberInputComponent],
      template: `
        <span id="quantity-label">Quantity</span>
        <ea-number-input aria-labelledby="quantity-label" />
      `,
    })
    class LabelledByHostComponent {}

    it('names the field from the given elements, leaving the host element bare', () => {
      const host = TestBed.createComponent(LabelledByHostComponent);

      host.detectChanges();

      const component: HTMLElement = host.nativeElement.querySelector('ea-number-input');
      const named = component.querySelector('input')!;
      expect(component.hasAttribute('aria-labelledby')).toBe(false);
      expect(named.getAttribute('aria-labelledby')).toBe('quantity-label');
      expect(named.hasAttribute('aria-label')).toBe(false);
      host.destroy();
    });
  });
});
