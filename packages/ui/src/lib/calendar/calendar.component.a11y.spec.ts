import { axe } from 'vitest-axe';

import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import type { CalendarMode } from './calendar-types';
import { CalendarComponent } from './calendar.component';

@Component({
  imports: [CalendarComponent],
  template: `
    <ea-calendar
      aria-label="Community events"
      [mode]="mode"
      [disabled]="disabled"
      [value]="value"
      [range]="range">
      @if (marked) {
        <ng-template #day><span>Free</span></ng-template>
      }
    </ea-calendar>
  `,
})
class HostComponent {
  mode: CalendarMode = 'single';
  disabled = false;
  marked = false;
  value = new Date(2026, 5, 15);
  range = { start: new Date(2026, 5, 8), end: new Date(2026, 5, 11) };
}

describe('CalendarComponent a11y', () => {
  it.each<Partial<HostComponent>>([
    {},
    { mode: 'range' },
    { disabled: true },
    { mode: 'range', marked: true },
  ])('has no detectable violations with %o', async inputs => {
    const fixture = TestBed.createComponent(HostComponent);
    Object.assign(fixture.componentInstance, inputs);
    fixture.detectChanges();

    const results = await axe(fixture.nativeElement as HTMLElement);

    expect(results).toHaveNoViolations();
  });
});
