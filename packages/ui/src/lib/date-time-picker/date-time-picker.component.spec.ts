import type { Mock } from 'vitest';

import { type ComponentFixture, TestBed } from '@angular/core/testing';

import { DateTimePickerComponent } from './date-time-picker.component';

describe('DateTimePickerComponent', () => {
  let fixture: ComponentFixture<DateTimePickerComponent>;
  let component: DateTimePickerComponent;
  let onChange: Mock;
  let changed: Mock;

  const afternoon = new Date(2026, 3, 15, 14, 30);

  function getInput(): HTMLInputElement {
    return fixture.nativeElement.querySelector('.ea-date-time-picker__input');
  }

  function getCalendarButton(): HTMLButtonElement {
    return fixture.nativeElement.querySelector('.ea-date-time-picker__calendar-button');
  }

  function getClearButton(): HTMLButtonElement | null {
    return fixture.nativeElement.querySelector('.ea-date-time-picker__clear');
  }

  function getAll<T extends HTMLElement>(selector: string): T[] {
    return Array.from(
      document.body.querySelectorAll<T>(`.ea-popover__surface ${selector}`),
    );
  }

  function getDay(day: number): HTMLButtonElement {
    return getAll<HTMLButtonElement>('.ea-calendar__day:not(.ea-calendar__day--outside)')[
      day - 1
    ];
  }

  function getColumns(): HTMLInputElement[] {
    return getAll<HTMLInputElement>('.ea-time-columns__value');
  }

  function getDoneButton(): HTMLButtonElement {
    return getAll<HTMLButtonElement>('.ea-date-time-picker__side .ea-button')[0];
  }

  function press(el: HTMLElement, key: string): void {
    el.dispatchEvent(
      new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }),
    );
    fixture.detectChanges();
  }

  function type(el: HTMLInputElement, text: string): void {
    el.value = text;
    el.dispatchEvent(new Event('input', { bubbles: true }));
    fixture.detectChanges();
  }

  function enter(text: string): void {
    type(getInput(), text);
    press(getInput(), 'Enter');
  }

  function pickDay(day: number): void {
    getDay(day).click();
    fixture.detectChanges();
  }

  function setInput(name: string, value: unknown): void {
    fixture.componentRef.setInput(name, value);
    fixture.detectChanges();
  }

  function write(value: Date | string | null): void {
    component.writeValue(value);
    fixture.detectChanges();
  }

  function open(): void {
    getCalendarButton().click();
    fixture.detectChanges();
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DateTimePickerComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DateTimePickerComponent);
    component = fixture.componentInstance;
    onChange = vi.fn();
    changed = vi.fn();
    component.registerOnChange(onChange);
    component.changed.subscribe(changed);
    setInput('locale', 'en-US');
  });

  afterEach(() => {
    fixture.destroy();
  });

  describe('Field', () => {
    it('shows the date and the time together', () => {
      write(afternoon);

      expect(getInput().value).toBe('Apr 15, 2026 14:30');
    });

    it('shows the time on the 12-hour clock', () => {
      setInput('timeFormat', '12h');

      write(afternoon);

      expect(getInput().value).toBe('Apr 15, 2026 2:30 PM');
    });

    it('shows seconds when they are included', () => {
      setInput('includeSeconds', true);

      write(new Date(2026, 3, 15, 14, 30, 5));

      expect(getInput().value).toBe('Apr 15, 2026 14:30:05');
    });

    it('accepts a string value', () => {
      write('2026-04-15T14:30');

      expect(component.value()).toEqual(afternoon);
    });

    it('treats an unreadable string as no value', () => {
      write('soon');

      expect(component.value()).toBeNull();
    });
  });

  describe('Popover', () => {
    beforeEach(() => write(afternoon));

    it('keeps the time and stays open when a day is picked', () => {
      open();

      pickDay(20);

      expect(component.value()).toEqual(new Date(2026, 3, 20, 14, 30));
      expect(component.isOpen()).toBe(true);
    });

    it('keeps the date when the hours are stepped', () => {
      open();

      press(getColumns()[0], 'ArrowUp');

      expect(component.value()).toEqual(new Date(2026, 3, 15, 15, 30));
    });

    it('keeps the hours to the left of the minutes on a right-to-left page', () => {
      open();

      expect(getColumns()[0].closest('[dir]')?.getAttribute('dir')).toBe('ltr');
    });

    it('steps the minutes by minuteStep', () => {
      setInput('minuteStep', 15);
      open();

      press(getColumns()[1], 'ArrowUp');

      expect(component.value()).toEqual(new Date(2026, 3, 15, 14, 45));
    });

    it('takes digits typed into a column', () => {
      open();

      type(getColumns()[0], '09');

      expect(component.value()).toEqual(new Date(2026, 3, 15, 9, 30));
    });

    it('closes from the Done button', () => {
      open();

      getDoneButton().click();
      fixture.detectChanges();

      expect(component.isOpen()).toBe(false);
    });

    it('closes on Enter in a column', () => {
      open();

      press(getColumns()[1], 'Enter');

      expect(component.isOpen()).toBe(false);
    });

    it('closes on Escape and returns focus to the field', () => {
      document.body.appendChild(fixture.nativeElement);
      open();

      press(getColumns()[0], 'Escape');

      expect(component.isOpen()).toBe(false);
      expect(document.activeElement).toBe(getInput());
    });

    it.each(['disabled', 'readonly'])('does not open when %s', name => {
      setInput(name, true);

      component.open();

      expect(component.isOpen()).toBe(false);
    });
  });

  describe('Without a value', () => {
    function openOnApril(): void {
      component.open();
      component['calendar'].showMonthOf(afternoon);
      fixture.detectChanges();
    }

    it('starts a picked day at defaultTime', () => {
      setInput('defaultTime', '19:30');
      openOnApril();

      pickDay(15);

      expect(component.value()).toEqual(new Date(2026, 3, 15, 19, 30));
    });

    it('holds a time set first until a day is picked', () => {
      openOnApril();

      press(getColumns()[0], 'ArrowUp');

      expect(component.value()).toBeNull();
      expect(onChange).not.toHaveBeenCalled();

      pickDay(15);

      expect(component.value()).toEqual(new Date(2026, 3, 15, 13, 0));
    });

    it('stays open on Enter in a column', () => {
      openOnApril();

      press(getColumns()[0], 'Enter');

      expect(component.isOpen()).toBe(true);
    });

    it('disables Done until there is a value', () => {
      openOnApril();

      expect(getDoneButton().disabled).toBe(true);

      pickDay(15);

      expect(getDoneButton().disabled).toBe(false);
    });
  });

  describe('Bounds', () => {
    beforeEach(() => {
      setInput('minDate', new Date(2026, 3, 15, 10, 29, 40));
      setInput('maxDate', new Date(2026, 3, 20, 18, 0));
    });

    it('moves a time before minDate to the first whole minute after it', () => {
      write(new Date(2026, 3, 16, 9, 0));
      open();

      pickDay(15);

      expect(component.value()).toEqual(new Date(2026, 3, 15, 10, 30));
    });

    it('moves a time after maxDate back to it', () => {
      write(new Date(2026, 3, 16, 21, 0));
      open();

      pickDay(20);

      expect(component.value()).toEqual(new Date(2026, 3, 20, 18, 0));
    });

    it('does not pick a day outside the bounds', () => {
      write(new Date(2026, 3, 16, 12, 0));
      open();

      pickDay(21);

      expect(component.value()).toEqual(new Date(2026, 3, 16, 12, 0));
    });

    it.each(['Apr 21, 2026 12:00', 'Apr 15, 2026 10:00', 'Apr 20, 2026 18:01'])(
      'drops "%s" typed outside them',
      text => {
        const value = new Date(2026, 3, 16, 12, 0);
        write(value);

        enter(text);

        expect(component.value()).toEqual(value);
        expect(getInput().value).toBe('Apr 16, 2026 12:00');
      },
    );
  });

  describe('Typing', () => {
    it('reads a date and a time', () => {
      enter('4/15/2026 2:30 pm');

      expect(component.value()).toEqual(afternoon);
      expect(getInput().value).toBe('Apr 15, 2026 14:30');
    });

    it('keeps the time when only a date is typed', () => {
      write(afternoon);

      enter('Apr 20, 2026');

      expect(component.value()).toEqual(new Date(2026, 3, 20, 14, 30));
    });

    it('restores the value when the entry cannot be read', () => {
      write(afternoon);

      enter('Apr 15, 2026 25:00');

      expect(getInput().value).toBe('Apr 15, 2026 14:30');
      expect(onChange).not.toHaveBeenCalled();
    });

    it('clears the value when the field is emptied', () => {
      write(afternoon);

      enter('');

      expect(component.value()).toBeNull();
    });

    it('drops the entry on Escape', () => {
      write(afternoon);
      type(getInput(), 'Apr 20');

      press(getInput(), 'Escape');

      expect(getInput().value).toBe('Apr 15, 2026 14:30');
    });
  });

  describe('Reporting', () => {
    it('reports a change once to the form and through changed', () => {
      enter('Apr 15, 2026 14:30');
      enter('Apr 15, 2026 14:30');

      expect(onChange).toHaveBeenCalledExactlyOnceWith(afternoon);
      expect(changed).toHaveBeenCalledExactlyOnceWith(afternoon);
    });

    it('does not report a written value', () => {
      write(afternoon);

      expect(onChange).not.toHaveBeenCalled();
      expect(changed).not.toHaveBeenCalled();
    });

    it('reports null when cleared', () => {
      write(afternoon);

      getClearButton()!.click();
      fixture.detectChanges();

      expect(onChange).toHaveBeenCalledExactlyOnceWith(null);
      expect(changed).toHaveBeenCalledExactlyOnceWith(null);
      expect(getClearButton()).toBeNull();
    });

    it('marks the control as touched on blur', () => {
      const onTouched = vi.fn();
      component.registerOnTouched(onTouched);

      getInput().dispatchEvent(new Event('blur'));

      expect(onTouched).toHaveBeenCalledOnce();
    });
  });
});
