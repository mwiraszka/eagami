import { axe } from 'vitest-axe';

import { TestBed } from '@angular/core/testing';

import { revealPopoverSurfaces } from '../../test-setup';
import { TagInputComponent } from './tag-input.component';

describe('TagInputComponent a11y', () => {
  it.each([
    ['empty', {}],
    ['with tags', { value: ['Basil', 'Garlic'], hint: 'Anything goes' }],
    ['invalid', { value: ['Basil'], errorMsg: 'Add one more' }],
    ['disabled', { value: ['Basil'], disabled: true }],
    ['read-only', { value: ['Basil'], readonly: true }],
  ])('has no detectable violations %s', async (_, inputs) => {
    const fixture = TestBed.createComponent(TagInputComponent);
    for (const [name, value] of Object.entries({ label: 'Ingredients', ...inputs })) {
      fixture.componentRef.setInput(name, value);
    }
    fixture.detectChanges();

    const results = await axe(fixture.nativeElement as HTMLElement);

    expect(results).toHaveNoViolations();
    fixture.destroy();
  });

  it('has no detectable violations with its suggestions open', async () => {
    const fixture = TestBed.createComponent(TagInputComponent);
    fixture.componentRef.setInput('label', 'Ingredients');
    fixture.componentRef.setInput('suggestions', ['Basil', 'Garlic']);
    document.body.appendChild(fixture.nativeElement);
    fixture.detectChanges();
    fixture.componentInstance.focus();
    fixture.detectChanges();
    revealPopoverSurfaces();

    const field = await axe(fixture.nativeElement as HTMLElement);
    const list = await axe(document.querySelector<HTMLElement>('.ea-popover__surface')!);

    expect(field).toHaveNoViolations();
    expect(list).toHaveNoViolations();
    fixture.nativeElement.remove();
    fixture.destroy();
  });
});
