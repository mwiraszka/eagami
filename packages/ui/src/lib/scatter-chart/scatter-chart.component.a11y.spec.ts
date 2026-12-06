import { axe } from 'vitest-axe';

import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { type ChartReferenceLine } from '../chart/chart';
import {
  ScatterChartComponent,
  type ScatterChartSeries,
} from './scatter-chart.component';

@Component({
  imports: [ScatterChartComponent],
  template: `<ea-scatter-chart
    [series]="series"
    [xTitle]="xTitle"
    [yTitle]="yTitle"
    [referenceLines]="referenceLines"
    [xReferenceLines]="xReferenceLines" />`,
})
class HostComponent {
  series: ScatterChartSeries[] = [
    {
      name: 'Equities',
      points: [
        { x: 18, y: 9, size: 1200, label: 'Growth' },
        { x: 12, y: 7, size: 800, label: 'Value' },
      ],
    },
    {
      name: 'Bonds',
      points: [{ x: 4, y: 3, size: 1500, label: 'Treasuries' }],
    },
  ];
  xTitle = '';
  yTitle = '';
  referenceLines: ChartReferenceLine[] = [];
  xReferenceLines: ChartReferenceLine[] = [];
}

describe('ScatterChartComponent a11y', () => {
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

  it('has no detectable violations with a point highlighted', async () => {
    const { fixture, el } = await render();
    el.querySelector('.ea-scatter-chart__plot')!.dispatchEvent(new FocusEvent('focus'));
    fixture.detectChanges();

    const results = await axe(el);

    expect(results).toHaveNoViolations();
  });

  it('has no detectable violations with axis titles and reference lines', async () => {
    const { el } = await render(host => {
      host.xTitle = 'Risk';
      host.yTitle = 'Return';
      host.referenceLines = [{ value: 8, label: 'Target' }];
      host.xReferenceLines = [{ value: 15, label: 'Limit' }];
    });

    const results = await axe(el);

    expect(results).toHaveNoViolations();
  });

  it('has no detectable violations in the empty state', async () => {
    const { el } = await render(host => (host.series = []));

    const results = await axe(el);

    expect(results).toHaveNoViolations();
  });
});
