import { type Meta, type StoryObj, argsToTemplate } from '@storybook/angular';

import {
  type CandlestickChartCandle,
  CandlestickChartComponent,
} from './candlestick-chart.component';
import { CANDLESTICK_CHART_KNOBS } from './candlestick-chart.component.knobs';

// Two weeks of trading, as [open, high, low, close]
const PRICES: [number, number, number, number][] = [
  [142.1, 144.8, 141.2, 144.2],
  [144.2, 145.6, 142.9, 143.1],
  [143.1, 143.9, 139.8, 140.4],
  [140.4, 142.7, 140.1, 142.3],
  [142.3, 146.2, 142.0, 145.9],
  [145.9, 147.4, 144.6, 146.8],
  [146.8, 148.1, 145.2, 145.5],
  [145.5, 146.0, 142.4, 143.0],
  [143.0, 145.1, 142.6, 144.7],
  [144.7, 149.3, 144.5, 148.9],
];

const DAYS = [
  'Mar 2',
  'Mar 3',
  'Mar 4',
  'Mar 5',
  'Mar 6',
  'Mar 9',
  'Mar 10',
  'Mar 11',
  'Mar 12',
  'Mar 13',
];

const DATA: CandlestickChartCandle[] = PRICES.map(([open, high, low, close], i) => ({
  label: DAYS[i],
  open,
  high,
  low,
  close,
}));

const meta: Meta<CandlestickChartComponent> = {
  title: 'Components/Candlestick Chart',
  component: CandlestickChartComponent,
  tags: ['autodocs'],
  render: args => ({
    props: { ...args, data: DATA },
    template: `<ea-candlestick-chart ${argsToTemplate(args)} [data]="data" />`,
  }),
  argTypes: CANDLESTICK_CHART_KNOBS.argTypes,
  args: CANDLESTICK_CHART_KNOBS.args,
};

export default meta;
type Story = StoryObj<CandlestickChartComponent>;

export const Playground: Story = {};

export const Solid: Story = { args: { hollow: false } };

export const ReferenceLines: Story = {
  args: {
    referenceLines: [
      { value: 143.5, label: 'Buy price' },
      { value: 148, label: 'Target', color: 'var(--color-chart-4)' },
    ],
  },
};

// Some markets show a rise in red and a fall in green
export const SwappedColors: Story = {
  args: {
    risingColor: 'var(--color-error-default)',
    fallingColor: 'var(--color-success-default)',
  },
};

export const Currency: Story = {
  args: {
    formatValue: (value: number) =>
      new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(
        value,
      ),
  },
};

export const Gaps: Story = {
  render: args => ({
    props: {
      ...args,
      data: DATA.map((candle, i) => (i === 4 ? { ...candle, high: NaN } : candle)),
    },
    template: `<ea-candlestick-chart ${argsToTemplate(args)} [data]="data" />`,
  }),
};

export const Empty: Story = {
  render: args => ({
    props: args,
    template: `<ea-candlestick-chart ${argsToTemplate(args)} />`,
  }),
};
