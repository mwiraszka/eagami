import { axe } from 'vitest-axe';

import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { type GaugeBand, GaugeComponent } from './gauge.component';

@Component({
  imports: [GaugeComponent],
  template: `<ea-gauge
    [value]="value()"
    [bands]="bands()"
    [caption]="caption()" />`,
})
class HostComponent {
  readonly value = signal(62);
  readonly bands = signal<GaugeBand[]>([]);
  readonly caption = signal<string | undefined>(undefined);
}

describe('GaugeComponent a11y', () => {
  async function render(setup?: (host: HostComponent) => void) {
    await TestBed.configureTestingModule({
      imports: [HostComponent],
    }).compileComponents();
    const fixture = TestBed.createComponent(HostComponent);
    setup?.(fixture.componentInstance);
    fixture.detectChanges();
    return { fixture, el: fixture.nativeElement as HTMLElement };
  }

  it('has no detectable violations by default', async () => {
    const { el } = await render();

    const results = await axe(el);

    expect(results).toHaveNoViolations();
  });

  it('has no detectable violations with a caption', async () => {
    const { el } = await render(host => host.caption.set('Risk score'));

    const results = await axe(el);

    expect(results).toHaveNoViolations();
  });

  it('has no detectable violations with bands', async () => {
    const { el } = await render(host =>
      host.bands.set([
        { from: 0, to: 40, label: 'Low risk' },
        { from: 40, to: 70, label: 'Medium risk' },
        { from: 70, to: 100, label: 'High risk' },
      ]),
    );

    const results = await axe(el);

    expect(results).toHaveNoViolations();
  });

  it('has no detectable violations with a value outside the scale', async () => {
    const { el } = await render(host => host.value.set(140));

    const results = await axe(el);

    expect(results).toHaveNoViolations();
  });
});
