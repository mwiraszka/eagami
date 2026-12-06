import { type Meta, type StoryObj, argsToTemplate } from '@storybook/angular';

import {
  ScatterChartComponent,
  type ScatterChartSeries,
} from './scatter-chart.component';
import { SCATTER_CHART_KNOBS } from './scatter-chart.component.knobs';

// Annual volatility against annual return per holding, in percent
const SERIES: ScatterChartSeries[] = [
  {
    name: 'Equities',
    points: [
      { x: 16.2, y: 9.4, label: 'Global equity' },
      { x: 19.8, y: 11.2, label: 'Emerging markets' },
      { x: 14.1, y: 8.1, label: 'Dividend income' },
      { x: 22.5, y: 12.6, label: 'Small cap' },
      { x: 17.4, y: 7.2, label: 'Value' },
    ],
  },
  {
    name: 'Bonds',
    points: [
      { x: 4.2, y: 3.1, label: 'Government' },
      { x: 6.8, y: 4.6, label: 'Corporate' },
      { x: 9.5, y: 6.3, label: 'High yield' },
    ],
  },
  {
    name: 'Alternatives',
    points: [
      { x: 12.3, y: 6.8, label: 'Real estate' },
      { x: 15.6, y: 5.2, label: 'Commodities' },
    ],
  },
];

// The same holdings, sized by the value held in each
const SIZES = [42000, 18000, 26000, 9000, 15000, 30000, 22000, 8000, 12000, 6000];

const BUBBLES: ScatterChartSeries[] = (() => {
  let next = 0;
  return SERIES.map(s => ({
    ...s,
    points: s.points.map(point => ({ ...point, size: SIZES[next++] })),
  }));
})();

const CUSTOM_COLORS = [
  'var(--color-chart-4)',
  'var(--color-chart-6)',
  'var(--color-chart-8)',
];

const percent = (value: number) => `${value}%`;

const meta: Meta<ScatterChartComponent> = {
  title: 'Components/Scatter Chart',
  component: ScatterChartComponent,
  tags: ['autodocs'],
  render: args => ({
    props: { ...args, series: SERIES },
    template: `<ea-scatter-chart ${argsToTemplate(args)} [series]="series" />`,
  }),
  argTypes: SCATTER_CHART_KNOBS.argTypes,
  args: {
    ...SCATTER_CHART_KNOBS.args,
    xTitle: 'Risk',
    yTitle: 'Return',
    formatX: percent,
    formatY: percent,
  },
};

export default meta;
type Story = StoryObj<ScatterChartComponent>;

export const Playground: Story = {};

export const Bubbles: Story = {
  render: args => ({
    props: { ...args, series: BUBBLES },
    template: `<ea-scatter-chart ${argsToTemplate(args)} [series]="series" />`,
  }),
  args: {
    sizeTitle: 'Value',
    formatSize: (value: number) =>
      new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        notation: 'compact',
      }).format(value),
  },
};

export const ReferenceLines: Story = {
  args: {
    referenceLines: [{ value: 7, label: 'Target return' }],
    xReferenceLines: [{ value: 18, label: 'Risk limit' }],
  },
};

export const SingleSeries: Story = {
  render: args => ({
    props: { ...args, series: [SERIES[0]] },
    template: `<ea-scatter-chart ${argsToTemplate(args)} [series]="series" />`,
  }),
};

export const CustomColors: Story = {
  render: args => ({
    props: {
      ...args,
      series: SERIES.map((s, i) => ({ ...s, color: CUSTOM_COLORS[i] })),
    },
    template: `<ea-scatter-chart ${argsToTemplate(args)} [series]="series" />`,
  }),
};

export const Empty: Story = {
  render: args => ({
    props: { ...args, series: [] },
    template: `<ea-scatter-chart ${argsToTemplate(args)} [series]="series" />`,
  }),
};
