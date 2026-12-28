import { Component, signal, viewChild } from '@angular/core';
import { type ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';

import type { CalendarDateRange, CalendarMode } from './calendar-types';
import { CalendarComponent } from './calendar.component';

@Component({
  imports: [CalendarComponent, ReactiveFormsModule],
  template: `
    <ea-calendar
      label="Arrival"
      hint="Check-in from 3 pm"
      [mode]="mode()"
      [readonly]="readonly()"
      [required]="true"
      [formControl]="control"
      (monthChanged)="months.push($event)" />
    <button class="after">After</button>
  `,
})
class HostComponent {
  readonly calendar = viewChild.required(CalendarComponent);
  readonly mode = signal<CalendarMode>('single');
  readonly readonly = signal(false);
  readonly control = new FormControl<Date | CalendarDateRange | null>(null, {
    validators: Validators.required,
  });
  readonly months: Date[] = [];
}

describe('CalendarComponent in a form', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;

  function query<T extends HTMLElement>(selector: string): T {
    return fixture.nativeElement.querySelector(selector);
  }

  function group(): HTMLElement {
    return query('.ea-calendar');
  }

  function day(number: number): HTMLButtonElement {
    const days: HTMLButtonElement[] = Array.from(
      fixture.nativeElement.querySelectorAll(
        '.ea-calendar__day:not(.ea-calendar__day--outside)',
      ),
    );
    return days[number - 1];
  }

  function describedBy(): string[] {
    return (group().getAttribute('aria-describedby') ?? '')
      .split(' ')
      .map(id => document.getElementById(id)?.textContent?.trim() ?? '');
  }

  function click(element: HTMLElement): void {
    element.click();
    fixture.detectChanges();
  }

  async function leave(): Promise<void> {
    host.calendar().focus();
    query('.after').focus();
    fixture.detectChanges();
    await fixture.whenStable();
  }

  beforeEach(async () => {
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    document.body.appendChild(fixture.nativeElement);
    host.control.setValue(new Date(2026, 5, 15));
    fixture.detectChanges();
    await fixture.whenStable();
  });

  afterEach(() => {
    fixture.nativeElement.remove();
    fixture.destroy();
  });

  it('shows the value of its control and reports a pick', () => {
    const selected = query('.ea-calendar__day--selected').textContent?.trim();

    click(day(20));

    expect(selected).toBe('15');
    expect(host.control.value).toEqual(new Date(2026, 5, 20));
    expect(host.control.dirty).toBe(true);
  });

  it('holds a range in range mode', () => {
    host.mode.set('range');
    fixture.detectChanges();

    click(day(12));
    click(day(9));

    expect(host.control.value).toEqual({
      start: new Date(2026, 5, 9),
      end: new Date(2026, 5, 12),
    });
  });

  it('is named by its label and described by its hint and requirement', () => {
    const name = document.getElementById(group().getAttribute('aria-labelledby')!);

    expect(name?.textContent?.trim()).toBe('Arrival');
    expect(describedBy()).toEqual(['Check-in from 3 pm', 'This field is required']);
  });

  it('shows the error of an empty required field once the form marks it touched', async () => {
    host.control.setValue(null);
    host.control.markAsTouched();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(group().getAttribute('aria-invalid')).toBe('true');
    expect(describedBy()).toEqual(['This field is required']);
    expect(query('[role="alert"]').textContent?.trim()).toBe('This field is required');
  });

  it('is touched once focus leaves it, not while focus moves inside', async () => {
    host.calendar().focus();
    query('.ea-calendar__today-btn').focus();
    const whileInside = host.control.touched;

    await leave();

    expect(whileInside).toBe(false);
    expect(host.control.touched).toBe(true);
  });

  it('is not touched when turning the month replaces the focused day', async () => {
    host.calendar().focus();
    const event = new FocusEvent('focusout', { bubbles: true, relatedTarget: null });

    document.activeElement?.dispatchEvent(event);
    fixture.detectChanges();
    await fixture.whenStable();

    expect(host.control.touched).toBe(false);
  });

  it('is touched when focus goes nowhere, as on a click beside it', async () => {
    host.calendar().focus();

    (document.activeElement as HTMLElement).blur();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(host.control.touched).toBe(true);
  });

  it('follows its control being disabled', () => {
    host.control.disable();
    fixture.detectChanges();

    click(day(20));

    expect(host.control.value).toEqual(new Date(2026, 5, 15));
    expect(group().getAttribute('aria-disabled')).toBe('true');
  });

  it('keeps its date but lets the months be browsed when readonly', () => {
    host.readonly.set(true);
    fixture.detectChanges();

    click(day(20));
    click(query('[aria-label="Next month"]'));

    expect(host.control.value).toEqual(new Date(2026, 5, 15));
    expect(query('.ea-calendar__heading span').textContent?.trim()).toBe('July 2026');
    expect(query('[role="grid"]').getAttribute('aria-readonly')).toBe('true');
  });

  it('reports the month it opens on and each one after', () => {
    click(query('[aria-label="Next month"]'));

    expect(host.months).toEqual([new Date(2026, 5, 1), new Date(2026, 6, 1)]);
  });

  it('moves focus to the selected day', () => {
    host.calendar().focus();

    expect(document.activeElement?.textContent?.trim()).toBe('15');
  });
});
