import { axe } from 'vitest-axe';

import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { StatComponent, type StatVariant } from './stat.component';

@Component({
  imports: [StatComponent],
  template: `<ea-stat
    label="Revenue"
    caption="vs last month"
    [value]="value()"
    [previousValue]="previousValue()"
    [invertTone]="invertTone()"
    [variant]="variant()"
    [sparkline]="sparkline()" />`,
})
class HostComponent {
  readonly value = signal(48200);
  readonly previousValue = signal<number | null>(42900);
  readonly invertTone = signal(false);
  readonly variant = signal<StatVariant>('outlined');
  readonly sparkline = signal<(number | null)[]>([]);
}

describe('StatComponent a11y', () => {
  async function render(setup?: (host: HostComponent) => void) {
    await TestBed.configureTestingModule({
      imports: [HostComponent],
    }).compileComponents();
    const fixture = TestBed.createComponent(HostComponent);
    setup?.(fixture.componentInstance);
    fixture.detectChanges();
    return { fixture, el: fixture.nativeElement as HTMLElement };
  }

  it('has no detectable violations with a rise', async () => {
    const { el } = await render();

    const results = await axe(el);

    expect(results).toHaveNoViolations();
  });

  it('has no detectable violations with a fall in the inverted tone', async () => {
    const { el } = await render(host => {
      host.value.set(38100);
      host.invertTone.set(true);
    });

    const results = await axe(el);

    expect(results).toHaveNoViolations();
  });

  it('has no detectable violations with no change', async () => {
    const { el } = await render(host => host.previousValue.set(null));

    const results = await axe(el);

    expect(results).toHaveNoViolations();
  });

  it('has no detectable violations with a sparkline', async () => {
    const { el } = await render(host => {
      host.variant.set('filled');
      host.sparkline.set([31200, 33800, 32900, 36400, 42900, 48200]);
    });

    const results = await axe(el);

    expect(results).toHaveNoViolations();
  });
});
