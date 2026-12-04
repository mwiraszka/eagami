import { axe } from 'vitest-axe';

import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { type ChartReferenceLine } from '../chart/chart';
import {
  WaterfallChartComponent,
  type WaterfallChartStep,
} from './waterfall-chart.component';

@Component({
  imports: [WaterfallChartComponent],
  template: `<ea-waterfall-chart
    [data]="data"
    [showValues]="showValues"
    [referenceLines]="referenceLines" />`,
})
class HostComponent {
  data: WaterfallChartStep[] = [
    { label: 'Opening', value: 100, total: true },
    { label: 'Sales', value: 60 },
    { label: 'Refunds', value: -20 },
    { label: 'Closing', total: true },
  ];
  showValues = false;
  referenceLines: ChartReferenceLine[] = [];
}

describe('WaterfallChartComponent a11y', () => {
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

  it('has no detectable violations with a step highlighted', async () => {
    const { fixture, el } = await render();
    el.querySelector('.ea-waterfall-chart__plot')!.dispatchEvent(new FocusEvent('focus'));
    fixture.detectChanges();

    const results = await axe(el);

    expect(results).toHaveNoViolations();
  });

  it('has no detectable violations with values and a reference line', async () => {
    const { el } = await render(host => {
      host.showValues = true;
      host.referenceLines = [{ value: 120, label: 'Budget' }];
    });

    const results = await axe(el);

    expect(results).toHaveNoViolations();
  });

  it('has no detectable violations in the empty state', async () => {
    const { el } = await render(host => (host.data = []));

    const results = await axe(el);

    expect(results).toHaveNoViolations();
  });
});
