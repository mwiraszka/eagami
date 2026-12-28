import { axe } from 'vitest-axe';

import { TestBed } from '@angular/core/testing';

import { LightboxComponent } from './lightbox.component';

describe('LightboxComponent a11y', () => {
  it.each([false, true])('has no detectable violations, open %s', async open => {
    const fixture = TestBed.createComponent(LightboxComponent);
    fixture.componentRef.setInput('photos', [
      { src: 'tulips.jpg', alt: 'Tulips', caption: 'April' },
      { src: 'roses.jpg', alt: 'Roses' },
    ]);
    fixture.detectChanges();
    if (open) {
      fixture.componentInstance.open(0);
      fixture.detectChanges();
      await fixture.whenStable();
    }

    const results = await axe(fixture.nativeElement as HTMLElement);

    expect(results).toHaveNoViolations();
    fixture.destroy();
  });
});
