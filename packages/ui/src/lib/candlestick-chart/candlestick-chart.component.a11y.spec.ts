import { axe } from 'vitest-axe';

import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { type ChartReferenceLine } from '../chart/chart';
import {
  type CandlestickChartCandle,
  CandlestickChartComponent,
} from './candlestick-chart.component';

@Component({
  imports: [CandlestickChartComponent],
  template: `<ea-candlestick-chart
    [data]="data"
    [hollow]="hollow"
    [referenceLines]="referenceLines"
    [visibleXSpan]="visibleXSpan" />`,
})
class HostComponent {
  data: CandlestickChartCandle[] = [
    { label: 'Mon', open: 100, high: 108, low: 98, close: 106 },
    { label: 'Tue', open: 106, high: 107, low: 99, close: 101 },
    { label: 'Wed', open: 101, high: 105, low: 97, close: 103 },
  ];
  hollow = true;
  referenceLines: ChartReferenceLine[] = [];
  visibleXSpan: number | null = null;
}

describe('CandlestickChartComponent a11y', () => {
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

  it('has no detectable violations with a candle highlighted', async () => {
    const { fixture, el } = await render();
    el.querySelector('.ea-candlestick-chart__plot')!.dispatchEvent(
      new FocusEvent('focus'),
    );
    fixture.detectChanges();

    const results = await axe(el);

    expect(results).toHaveNoViolations();
  });

  it('has no detectable violations with solid candles and a reference line', async () => {
    const { el } = await render(host => {
      host.hollow = false;
      host.referenceLines = [{ value: 104, label: 'Buy' }];
    });

    const results = await axe(el);

    expect(results).toHaveNoViolations();
  });

  it('has no detectable violations with a volume pane and a candle highlighted', async () => {
    const { fixture, el } = await render(host => {
      host.data = host.data.map((candle, i) => ({ ...candle, volume: (i + 2) * 1000 }));
    });
    el.querySelector('.ea-candlestick-chart__plot')!.dispatchEvent(
      new FocusEvent('focus'),
    );
    fixture.detectChanges();

    const results = await axe(el);

    expect(results).toHaveNoViolations();
  });

  it('has no detectable violations in the empty state', async () => {
    const { el } = await render(host => (host.data = []));

    const results = await axe(el);

    expect(results).toHaveNoViolations();
  });

  it('has no detectable violations on a panned window', async () => {
    const { fixture, el } = await render(host => {
      host.visibleXSpan = 2;
    });
    el.querySelector('.ea-candlestick-chart__plot')!.dispatchEvent(
      new FocusEvent('focus'),
    );
    fixture.detectChanges();

    const results = await axe(el);

    expect(results).toHaveNoViolations();
    expect(el.querySelectorAll('.ea-candlestick-chart__table tbody tr')).toHaveLength(3);
  });
});
