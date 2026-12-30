import { axe } from 'vitest-axe';

import { type ComponentFixture, TestBed } from '@angular/core/testing';

import { revealPopoverSurfaces } from '../../test-setup';
import type { DatePickerShortcut } from './date-picker-shortcut-types';
import { DatePickerComponent, type DatePickerMode } from './date-picker.component';

// A Wednesday
const NOW = new Date(2026, 2, 18, 15, 30);

function iso(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

describe('DatePickerComponent shortcuts', () => {
  let fixture: ComponentFixture<DatePickerComponent>;
  let component: DatePickerComponent;

  function open(
    mode: DatePickerMode,
    shortcuts: readonly DatePickerShortcut[],
    inputs: Record<string, unknown> = {},
  ): void {
    Object.entries({ label: 'Date', mode, shortcuts, ...inputs }).forEach(
      ([name, value]) => fixture.componentRef.setInput(name, value),
    );
    fixture.detectChanges();
    component.open();
    fixture.detectChanges();
  }

  function buttons(): HTMLButtonElement[] {
    return Array.from(document.querySelectorAll('.ea-date-picker__shortcut'));
  }

  function labels(): (string | undefined)[] {
    return buttons().map(button => button.textContent?.trim());
  }

  function pick(label: string): void {
    buttons()
      .find(button => button.textContent?.trim() === label)
      ?.click();
    fixture.detectChanges();
  }

  function pickedRange(): string | null {
    const range = component.range();
    return range && `${iso(range.start)}..${iso(range.end)}`;
  }

  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'], now: NOW });
    fixture = TestBed.createComponent(DatePickerComponent);
    component = fixture.componentInstance;
    document.body.appendChild(fixture.nativeElement);
  });

  afterEach(() => {
    fixture.nativeElement.remove();
    fixture.destroy();
    vi.useRealTimers();
  });

  it('shows no list without shortcuts', () => {
    open('single', []);

    expect(document.querySelector('.ea-date-picker__shortcuts')).toBeNull();
  });

  it.each([
    ['today', 'Today', '2026-03-18..2026-03-18'],
    ['yesterday', 'Yesterday', '2026-03-17..2026-03-17'],
    ['tomorrow', 'Tomorrow', '2026-03-19..2026-03-19'],
    ['thisWeek', 'This week', '2026-03-16..2026-03-22'],
    ['lastWeek', 'Last week', '2026-03-09..2026-03-15'],
    ['last7Days', 'Last 7 days', '2026-03-12..2026-03-18'],
    ['last30Days', 'Last 30 days', '2026-02-17..2026-03-18'],
    ['thisMonth', 'This month', '2026-03-01..2026-03-31'],
    ['lastMonth', 'Last month', '2026-02-01..2026-02-28'],
    ['thisYear', 'This year', '2026-01-01..2026-12-31'],
  ] as const)('picks %s as a range', (preset, label, expected) => {
    open('range', [preset]);

    pick(label);

    expect(pickedRange()).toBe(expected);
  });

  it('starts the week where the calendar does', () => {
    open('range', ['thisWeek'], { weekStartsOn: 0 });

    pick('This week');

    expect(pickedRange()).toBe('2026-03-15..2026-03-21');
  });

  it('picks a date, reports it, closes and returns to the field', () => {
    const changed: (Date | null)[] = [];
    component.changed.subscribe(date => changed.push(date));
    open('single', ['tomorrow']);

    pick('Tomorrow');

    expect(changed.map(date => date && iso(date))).toEqual(['2026-03-19']);
    expect(component.isOpen()).toBe(false);
    expect(document.activeElement).toBe(
      fixture.nativeElement.querySelector('.ea-date-picker__input'),
    );
  });

  it('leaves ranges out when one date is picked', () => {
    open('single', ['today', 'last7Days', 'thisMonth']);

    expect(labels()).toEqual(['Today']);
  });

  it('takes shortcuts with a label and dates of their own', () => {
    open('range', [
      {
        label: 'Festival',
        value: { start: new Date(2026, 7, 9), end: new Date(2026, 7, 7) },
      },
      {
        label: 'Next fortnight',
        value: () => ({ start: NOW, end: new Date(2026, 3, 1) }),
      },
    ]);

    pick('Festival');
    const festival = pickedRange();
    component.open();
    fixture.detectChanges();
    pick('Next fortnight');

    expect(festival).toBe('2026-08-07..2026-08-09');
    expect(pickedRange()).toBe('2026-03-18..2026-04-01');
  });

  it('stops a range at the bounds', () => {
    open('range', ['thisMonth'], {
      minDate: new Date(2026, 2, 5, 9),
      maxDate: NOW,
    });

    pick('This month');

    expect(pickedRange()).toBe('2026-03-05..2026-03-18');
  });

  it('disables a shortcut outside the bounds or ending on a disabled date', () => {
    open('range', ['today', 'yesterday', 'lastMonth'], {
      minDate: new Date(2026, 2, 1),
      disabledDates: [new Date(2026, 2, 17)],
    });

    expect(buttons().map(button => button.disabled)).toEqual([false, true, true]);
  });

  it('marks the shortcut that matches the current value', () => {
    component.range.set({ start: new Date(2026, 2, 12), end: new Date(2026, 2, 18) });
    open('range', ['last7Days', 'last30Days']);

    expect(buttons().map(button => button.getAttribute('aria-pressed'))).toEqual([
      'true',
      'false',
    ]);
  });

  it('works the dates out again on each opening', () => {
    open('single', ['today']);
    component.close();
    fixture.detectChanges();
    vi.setSystemTime(new Date(2026, 2, 19, 0, 5));

    component.open();
    fixture.detectChanges();
    pick('Today');

    expect(iso(component.value()!)).toBe('2026-03-19');
  });

  it('has no accessibility violations', async () => {
    open('range', ['today', 'last7Days'], { maxDate: new Date(2026, 2, 1) });
    revealPopoverSurfaces();

    const results = await axe(document.body, { rules: { region: { enabled: false } } });

    expect(results).toHaveNoViolations();
  });
});
