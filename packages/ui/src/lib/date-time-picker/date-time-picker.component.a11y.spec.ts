import { axe } from 'vitest-axe';

import { type ComponentFixture, TestBed } from '@angular/core/testing';

import { revealPopoverSurfaces } from '../../test-setup';
import { DateTimePickerComponent } from './date-time-picker.component';

describe('DateTimePickerComponent a11y', () => {
  let fixture: ComponentFixture<DateTimePickerComponent>;

  async function render(inputs: Record<string, unknown> = {}): Promise<HTMLElement> {
    await TestBed.configureTestingModule({
      imports: [DateTimePickerComponent],
    }).compileComponents();
    fixture = TestBed.createComponent(DateTimePickerComponent);
    for (const [name, value] of Object.entries({ label: 'Rehearsal', ...inputs })) {
      fixture.componentRef.setInput(name, value);
    }
    fixture.detectChanges();
    return fixture.nativeElement;
  }

  it.each([
    ['empty', {}],
    ['filled in', { value: new Date(2026, 3, 15, 14, 30) }],
    ['with a hint', { hint: 'Doors open half an hour earlier' }],
    ['with an error message', { errorMsg: 'Pick a date and time' }],
    ['disabled', { disabled: true }],
    ['named by aria-label', { label: undefined, 'aria-label': 'Rehearsal' }],
  ])('has no detectable violations when %s', async (_state, inputs) => {
    const el = await render(inputs);

    const results = await axe(el);

    expect(results).toHaveNoViolations();
  });

  it('has no detectable violations with the popover open', async () => {
    await render({
      value: new Date(2026, 3, 15, 14, 30),
      timeFormat: '12h',
      includeSeconds: true,
    });
    fixture.componentInstance.open();
    fixture.detectChanges();
    const [surface] = revealPopoverSurfaces();
    // jsdom mis-evaluates the button label's `:empty` rule in getComputedStyle, so axe
    // would treat a labelled button as unnamed. Strip styles so it reads the DOM alone
    document.querySelectorAll('style').forEach(el => el.remove());

    const results = await axe(surface);

    expect(results).toHaveNoViolations();
  });
});
