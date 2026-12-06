import { axe } from 'vitest-axe';

import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { HeatmapComponent, type HeatmapScale } from './heatmap.component';

@Component({
  imports: [HeatmapComponent],
  template: `<ea-heatmap
    [rows]="rows"
    [columns]="columns"
    [values]="values"
    [scale]="scale"
    [showValues]="showValues" />`,
})
class HostComponent {
  rows = ['2024', '2025'];
  columns = ['Q1', 'Q2', 'Q3'];
  values: (number | null)[][] = [
    [1.2, -0.4, 2.8],
    [-1.6, null, 0.9],
  ];
  scale: HeatmapScale = 'sequential';
  showValues = false;
}

describe('HeatmapComponent a11y', () => {
  async function render(setup?: (host: HostComponent) => void) {
    await TestBed.configureTestingModule({
      imports: [HostComponent],
    }).compileComponents();
    const fixture = TestBed.createComponent(HostComponent);
    setup?.(fixture.componentInstance);
    fixture.detectChanges();
    return { fixture, el: fixture.nativeElement as HTMLElement };
  }

  it('has no detectable violations in the default state', async () => {
    const { el } = await render();

    const results = await axe(el);

    expect(results).toHaveNoViolations();
  });

  it('has no detectable violations with a cell highlighted', async () => {
    const { fixture, el } = await render();
    el.querySelector('.ea-heatmap__plot')!.dispatchEvent(new FocusEvent('focus'));
    fixture.detectChanges();

    const results = await axe(el);

    expect(results).toHaveNoViolations();
  });

  it('has no detectable violations on a diverging scale with values', async () => {
    const { el } = await render(host => {
      host.scale = 'diverging';
      host.showValues = true;
    });

    const results = await axe(el);

    expect(results).toHaveNoViolations();
  });

  it('has no detectable violations in the empty state', async () => {
    const { el } = await render(host => (host.values = []));

    const results = await axe(el);

    expect(results).toHaveNoViolations();
  });
});
