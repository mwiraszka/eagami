import { axe } from 'vitest-axe';

import { Component } from '@angular/core';
import { type ComponentFixture, TestBed } from '@angular/core/testing';

import { CopyButtonComponent } from './copy-button.component';

@Component({
  imports: [CopyButtonComponent],
  template: `
    <ea-copy-button value="npm install @eagami/ui" />
    <ea-copy-button
      value="ea-icon-star"
      aria-label="ea-icon-star">
      <span>*</span>
    </ea-copy-button>
  `,
})
class HostComponent {}

describe('CopyButtonComponent a11y', () => {
  const writeText = vi.fn<(text: string) => Promise<void>>();

  async function render(): Promise<ComponentFixture<HostComponent>> {
    await TestBed.configureTestingModule({
      imports: [HostComponent],
    }).compileComponents();
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    return fixture;
  }

  beforeEach(() => {
    writeText.mockReset().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });
  });

  afterEach(() => {
    Reflect.deleteProperty(navigator, 'clipboard');
  });

  it('has no detectable violations in the default state', async () => {
    const fixture = await render();

    const results = await axe(fixture.nativeElement as HTMLElement);

    expect(results).toHaveNoViolations();
  });

  it('has no detectable violations once copied', async () => {
    const fixture = await render();
    (fixture.nativeElement.querySelector('button') as HTMLButtonElement).click();
    await writeText.mock.results[0]?.value;
    fixture.detectChanges();

    const results = await axe(fixture.nativeElement as HTMLElement);

    expect(results).toHaveNoViolations();
  });
});
