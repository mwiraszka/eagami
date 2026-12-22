import { Component, signal } from '@angular/core';
import { type ComponentFixture, TestBed } from '@angular/core/testing';

import type { CalendarDateRange, CalendarMode } from './calendar-types';
import { CalendarComponent } from './calendar.component';

const MARKED = new Date(2026, 5, 12);

@Component({
  imports: [CalendarComponent],
  template: `
    <ea-calendar
      [mode]="mode()"
      [disabled]="disabled()"
      [minDate]="minDate()"
      [disabledDates]="disabledDates()"
      [(value)]="value"
      [(range)]="range"
      (changed)="changes.push($event)"
      (rangeChanged)="rangeChanges.push($event)">
      @if (marked()) {
        <ng-template
          #day
          let-date>
          @if (date.getTime() === markedDay) {
            <span class="mark">Market day</span>
          }
        </ng-template>
      }
    </ea-calendar>
  `,
})
class HostComponent {
  readonly markedDay = MARKED.getTime();
  readonly mode = signal<CalendarMode>('single');
  readonly disabled = signal(false);
  readonly marked = signal(false);
  readonly minDate = signal<Date | null>(null);
  readonly disabledDates = signal<Date[]>([]);
  readonly value = signal<Date | null>(new Date(2026, 5, 15));
  readonly range = signal<CalendarDateRange | null>(null);
  readonly changes: Date[] = [];
  readonly rangeChanges: CalendarDateRange[] = [];
}

describe('CalendarComponent', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;

  function query<T extends HTMLElement>(selector: string): T {
    return fixture.nativeElement.querySelector(selector);
  }

  function heading(): string {
    return query('.ea-calendar__heading span').textContent!.trim();
  }

  /** A day of the month on show, by its number. */
  function day(number: number): HTMLButtonElement {
    const days: HTMLButtonElement[] = Array.from(
      fixture.nativeElement.querySelectorAll(
        '.ea-calendar__day:not(.ea-calendar__day--outside)',
      ),
    );
    return days[number - 1];
  }

  function click(element: HTMLElement): void {
    element.click();
    fixture.detectChanges();
  }

  function tabStops(): string[] {
    return Array.from<HTMLElement>(
      fixture.nativeElement.querySelectorAll('.ea-calendar__day[tabindex="0"]'),
    ).map(cell => cell.textContent!.trim());
  }

  beforeEach(() => {
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    document.body.appendChild(fixture.nativeElement);
    fixture.detectChanges();
  });

  afterEach(() => {
    fixture.nativeElement.remove();
    fixture.destroy();
  });

  it('shows the month of the selected date, with that date as the tab stop', () => {
    expect(heading()).toBe('June 2026');
    expect(tabStops()).toEqual(['15']);
    expect(day(15).classList).toContain('ea-calendar__day--selected');
  });

  it('opens on the current month without a selection', () => {
    host.value.set(null);
    const bare = TestBed.createComponent(CalendarComponent);
    bare.detectChanges();

    const today: HTMLElement | null = bare.nativeElement.querySelector(
      '[aria-current="date"]',
    );

    expect(today?.getAttribute('tabindex')).toBe('0');
    bare.destroy();
  });

  it('takes its name from the locale, by mode', () => {
    const single = query('[role="group"]').getAttribute('aria-label');

    host.mode.set('range');
    fixture.detectChanges();

    expect(single).toBe('Choose date');
    expect(query('[role="group"]').getAttribute('aria-label')).toBe('Choose date range');
  });

  it('selects a date and stays on show', () => {
    click(day(20));

    expect(host.value()).toEqual(new Date(2026, 5, 20));
    expect(host.changes).toEqual([new Date(2026, 5, 20)]);
    expect(day(20).classList).toContain('ea-calendar__day--selected');
  });

  it('turns to the month of a picked day that spills over', () => {
    click(query('.ea-calendar__week:last-of-type .ea-calendar__day--outside'));

    expect(heading()).toBe('July 2026');
  });

  it('follows a value set from outside', () => {
    host.value.set(new Date(2027, 0, 3));
    fixture.detectChanges();

    expect(heading()).toBe('January 2027');
    expect(tabStops()).toEqual(['3']);
  });

  it('stays on the month being browsed when the selection does not change', () => {
    click(query('[aria-label="Next month"]'));

    expect(heading()).toBe('July 2026');
    expect(host.value()).toEqual(new Date(2026, 5, 15));
  });

  it('refuses days before minDate and disabled dates', () => {
    host.minDate.set(new Date(2026, 5, 10));
    host.disabledDates.set([new Date(2026, 5, 18)]);
    fixture.detectChanges();

    click(day(9));
    click(day(18));

    expect(host.changes).toEqual([]);
    expect(day(9).getAttribute('aria-disabled')).toBe('true');
    expect(day(18).getAttribute('aria-disabled')).toBe('true');
  });

  it('picks a range in two clicks, in either order', () => {
    host.mode.set('range');
    fixture.detectChanges();

    click(day(20));
    const asked = query('[role="status"]').textContent!.trim();
    click(day(17));

    const expected = { start: new Date(2026, 5, 17), end: new Date(2026, 5, 20) };
    expect(asked).toBe('Choose an end date');
    expect(host.range()).toEqual(expected);
    expect(host.rangeChanges).toEqual([expected]);
    expect(day(18).classList).toContain('ea-calendar__day--in-range');
  });

  it('keeps the month on show when a range ends in it', () => {
    host.mode.set('range');
    fixture.detectChanges();

    click(day(20));
    click(query('[aria-label="Next month"]'));
    click(day(4));

    expect(host.range()?.end).toEqual(new Date(2026, 6, 4));
    expect(heading()).toBe('July 2026');
  });

  it('selects the day the arrow keys reach', async () => {
    day(15).focus();
    day(15).dispatchEvent(
      new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }),
    );
    fixture.detectChanges();
    await fixture.whenStable();
    const reached = document.activeElement?.textContent?.trim();

    day(22).dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));

    expect(reached).toBe('22');
    expect(host.value()).toEqual(new Date(2026, 5, 22));
  });

  it('turns off every date and the navigation when disabled', () => {
    host.disabled.set(true);
    fixture.detectChanges();

    click(day(20));

    expect(host.changes).toEqual([]);
    expect(query<HTMLButtonElement>('[aria-label="Next month"]').disabled).toBe(true);
    expect(query<HTMLButtonElement>('.ea-calendar__today-btn').disabled).toBe(true);
  });

  it('draws the day template under its number, as part of the day’s name', () => {
    host.marked.set(true);
    fixture.detectChanges();

    const marks = fixture.nativeElement.querySelectorAll('.mark');

    expect(marks).toHaveLength(1);
    expect(day(12).textContent!.replace(/\s+/g, ' ').trim()).toBe('12 Market day');
    expect(day(12).hasAttribute('aria-label')).toBe(false);
  });

  it('names a marked end of a range by both', () => {
    host.marked.set(true);
    host.mode.set('range');
    host.range.set({ start: MARKED, end: new Date(2026, 5, 14) });
    fixture.detectChanges();

    const name = Array.from(day(12).children)
      .filter(child => child.getAttribute('aria-hidden') !== 'true')
      .map(child => child.textContent!.trim());

    expect(name).toEqual(['12, start date', 'Market day']);
  });
});
