import { axe } from 'vitest-axe';

import { Component } from '@angular/core';
import { type ComponentFixture, TestBed } from '@angular/core/testing';

import { revealPopoverSurfaces } from '../../test-setup';
import {
  DatePickerComponent,
  type DatePickerDateRange,
  type DatePickerMode,
} from './date-picker.component';

@Component({
  imports: [DatePickerComponent],
  template: `
    <ea-date-picker
      [label]="label"
      [aria-label]="ariaLabel"
      [hint]="hint"
      [errorMsg]="errorMsg"
      [disabled]="disabled"
      [mode]="mode"
      [(range)]="range" />
  `,
})
class HostComponent {
  mode: DatePickerMode = 'single';
  range: DatePickerDateRange | null = null;
  label: string | undefined = 'Start date';
  ariaLabel: string | undefined = undefined;
  hint: string | undefined = undefined;
  errorMsg: string | undefined = undefined;
  disabled = false;
}

@Component({
  imports: [DatePickerComponent],
  template: `
    <label
      id="start-date-label"
      for="start-date"
      >Start date</label
    >
    <ea-date-picker
      aria-labelledby="start-date-label"
      [id]="'start-date'" />
  `,
})
class LabelledByHostComponent {}

describe('DatePickerComponent a11y', () => {
  let fixture: ComponentFixture<HostComponent>;

  async function render(setup?: (host: HostComponent) => void) {
    await TestBed.configureTestingModule({
      imports: [HostComponent],
    }).compileComponents();
    fixture = TestBed.createComponent(HostComponent);
    setup?.(fixture.componentInstance);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }

  /** Opens the calendar and hands back the portaled surface holding the grid. */
  function openCalendar(el: HTMLElement): HTMLElement {
    el.querySelector<HTMLElement>('.ea-date-picker__calendar-button')!.click();
    fixture.detectChanges();
    const [surface] = revealPopoverSurfaces();
    return surface;
  }

  it('has no detectable violations in the default state', async () => {
    const el = await render();

    const results = await axe(el);

    expect(results).toHaveNoViolations();
  });

  it('has no detectable violations when named by a label outside it', async () => {
    await TestBed.configureTestingModule({
      imports: [LabelledByHostComponent],
    }).compileComponents();
    const labelled = TestBed.createComponent(LabelledByHostComponent);
    labelled.detectChanges();

    const results = await axe(labelled.nativeElement);

    expect(results).toHaveNoViolations();
  });

  it('has no detectable violations when named by aria-label without a visible label', async () => {
    const el = await render(host => {
      host.label = undefined;
      host.ariaLabel = 'Start date';
    });

    const results = await axe(el);

    expect(results).toHaveNoViolations();
  });

  it('has no detectable violations with a hint', async () => {
    const el = await render(host => (host.hint = 'Pick any date'));

    const results = await axe(el);

    expect(results).toHaveNoViolations();
  });

  it('has no detectable violations in the error state', async () => {
    const el = await render(host => (host.errorMsg = 'Required'));

    const results = await axe(el);

    expect(results).toHaveNoViolations();
  });

  it('has no detectable violations when disabled', async () => {
    const el = await render(host => (host.disabled = true));

    const results = await axe(el);

    expect(results).toHaveNoViolations();
  });

  it('has no detectable violations with the calendar open', async () => {
    const el = await render();

    const results = await axe(openCalendar(el));

    expect(results).toHaveNoViolations();
  });

  it('has no detectable violations while choosing a month, and then a year', async () => {
    const el = await render();
    const surface = openCalendar(el);

    for (const view of ['months', 'years']) {
      surface.querySelector<HTMLElement>('.ea-date-picker__heading')!.click();
      fixture.detectChanges();

      const results = await axe(surface);

      expect(surface.querySelector('.ea-date-picker__period'), view).not.toBeNull();
      expect(results).toHaveNoViolations();
    }
  });

  it('has no detectable violations with a range open in the calendar', async () => {
    const el = await render(host => {
      host.mode = 'range';
      host.range = { start: new Date(2026, 3, 10), end: new Date(2026, 3, 14) };
    });

    const results = await axe(openCalendar(el));

    expect(results).toHaveNoViolations();
  });
});
