import { type Type } from '@angular/core';
import { type ComponentFixture, TestBed } from '@angular/core/testing';

import { BarChartComponent } from '../bar-chart/bar-chart.component';
import { CandlestickChartComponent } from '../candlestick-chart/candlestick-chart.component';
import { GaugeComponent } from '../gauge/gauge.component';
import { HeatmapComponent } from '../heatmap/heatmap.component';
import { LineChartComponent } from '../line-chart/line-chart.component';
import { PieChartComponent } from '../pie-chart/pie-chart.component';
import { ScatterChartComponent } from '../scatter-chart/scatter-chart.component';
import { SparklineComponent } from '../sparkline/sparkline.component';
import { TreemapComponent } from '../treemap/treemap.component';
import { WaterfallChartComponent } from '../waterfall-chart/waterfall-chart.component';
import { type ChartExport } from './chart-export.directive';

interface Case {
  name: string;
  type: Type<ChartExport>;
  inputs: Record<string, unknown>;
  csv: string[];
}

const SERIES = [
  { name: 'Walking', data: [1234.5, null] },
  { name: 'Cycling', data: [20, 30] },
];

const CASES: Case[] = [
  {
    name: 'line chart',
    type: LineChartComponent,
    inputs: { labels: ['Mon', 'Tue'], series: SERIES },
    csv: ['Category,Walking,Cycling', 'Mon,1234.5,20', 'Tue,,30'],
  },
  {
    name: 'stacked line chart',
    type: LineChartComponent,
    inputs: { labels: ['Mon', 'Tue'], series: SERIES, stacked: true },
    csv: ['Category,Walking,Cycling,Total', 'Mon,1234.5,20,1254.5', 'Tue,,30,30'],
  },
  {
    name: 'bar chart',
    type: BarChartComponent,
    inputs: { labels: ['Mon', 'Tue'], series: SERIES },
    csv: ['Category,Walking,Cycling', 'Mon,1234.5,20', 'Tue,,30'],
  },
  {
    name: 'pie chart',
    type: PieChartComponent,
    inputs: { data: [{ label: 'Bread', value: 3 }] },
    csv: ['Category,Value', 'Bread,3'],
  },
  {
    name: 'heatmap',
    type: HeatmapComponent,
    inputs: { rows: ['AM', 'PM'], columns: ['Mon', 'Tue'], values: [[1, null], [3]] },
    csv: [',Mon,Tue', 'AM,1,', 'PM,3,'],
  },
  {
    name: 'treemap',
    type: TreemapComponent,
    inputs: { data: [{ label: 'Photos', value: 9, change: -2 }] },
    csv: ['Category,Value,Change', 'Photos,9,-2'],
  },
  {
    name: 'scatter chart',
    type: ScatterChartComponent,
    inputs: {
      xTitle: 'Length',
      yTitle: 'Climb',
      series: [{ name: 'Trails', points: [{ x: 5, y: 300, label: 'Ridge' }] }],
    },
    csv: ['Category,Length,Climb', 'Ridge,5,300'],
  },
  {
    name: 'waterfall chart',
    type: WaterfallChartComponent,
    inputs: {
      data: [
        { label: 'Start', value: 10, total: true },
        { label: 'Joined', value: 4 },
      ],
    },
    csv: ['Category,Change,Running total', 'Start,,10', 'Joined,4,14'],
  },
  {
    name: 'candlestick chart',
    type: CandlestickChartComponent,
    inputs: { data: [{ label: 'Mon', open: 1, high: 4, low: 0.5, close: 3 }] },
    csv: ['Period,Open,High,Low,Close', 'Mon,1,4,0.5,3'],
  },
  {
    name: 'sparkline',
    type: SparklineComponent,
    inputs: { data: [1, null, 3] },
    csv: ['Value', '1', '', '3'],
  },
  {
    name: 'gauge',
    type: GaugeComponent,
    inputs: { value: 42 },
    csv: ['Value', '42'],
  },
];

describe('Saving a chart', () => {
  let fixture: ComponentFixture<ChartExport>;

  function render(type: Type<ChartExport>, inputs: Record<string, unknown>): ChartExport {
    fixture = TestBed.createComponent(type);
    Object.entries({ animation: 'none', ...inputs }).forEach(([name, value]) =>
      fixture.componentRef.setInput(name, value),
    );
    document.body.appendChild(fixture.nativeElement);
    fixture.detectChanges();
    return fixture.componentInstance;
  }

  async function csvOf(chart: ChartExport): Promise<string[]> {
    const text = await (await chart.toFile('csv')).text();
    return text
      .replace(/^\uFEFF/, '')
      .split('\r\n')
      .slice(0, -1);
  }

  afterEach(() => {
    vi.restoreAllMocks();
    fixture.nativeElement.remove();
    fixture.destroy();
  });

  it.each(CASES)('gives a $name’s numbers as CSV', async ({ type, inputs, csv }) => {
    const chart = render(type, inputs);

    const rows = await csvOf(chart);

    expect(rows).toEqual(csv);
  });

  it.each(CASES)(
    'draws a $name on its own, without the page',
    async ({ type, inputs }) => {
      const chart = render(type, inputs);

      const blob = await chart.toFile('svg');
      const svg = new DOMParser().parseFromString(await blob.text(), 'image/svg+xml');

      expect(blob.type).toBe('image/svg+xml');
      expect(svg.querySelector('parsererror')).toBeNull();
      expect(svg.documentElement.querySelector('svg')).not.toBeNull();
      expect(svg.documentElement.outerHTML).not.toMatch(/\sclass=|\sstyle=|_ng|aria-/);
    },
  );

  it('quotes what would break a cell, and holds formulas back from a spreadsheet', async () => {
    const chart = render(PieChartComponent, {
      data: [
        { label: 'Tea, "green"', value: 1 },
        { label: '=SUM(A1)', value: 2 },
        { label: '-5 to 0', value: 3 },
      ],
    });

    const rows = await csvOf(chart);

    expect(rows.slice(1)).toEqual(['"Tea, ""green""",1', "'=SUM(A1),2", '-5 to 0,3']);
  });

  it('leaves the table kept for screen readers out of the image', async () => {
    const chart = render(PieChartComponent, { data: [{ label: 'Bread', value: 3 }] });
    const table: HTMLElement = fixture.nativeElement.querySelector('table');
    table.style.clip = 'rect(0px, 0px, 0px, 0px)';

    const markup = await (await chart.toFile('svg')).text();

    expect(markup).not.toContain('Share');
  });

  it.each([
    ['its accessible name', {}, 'Bread: this week.csv', 'Bread this week.csv'],
    ['a name of its own', { name: 'baking' }, 'ignored', 'baking.csv'],
  ])('downloads under %s', async (_, options, label, expected) => {
    const chart = render(GaugeComponent, {
      value: 1,
      'aria-label': label.replace('.csv', ''),
    });
    const names: string[] = [];
    vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function (
      this: HTMLAnchorElement,
    ) {
      names.push(this.download);
    });

    await chart.save('csv', options);

    expect(names).toEqual([expected]);
  });
});
