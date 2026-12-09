import { type Meta, type StoryObj, argsToTemplate } from '@storybook/angular';

import {
  type CandlestickChartCandle,
  CandlestickChartComponent,
} from './candlestick-chart.component';
import { CANDLESTICK_CHART_KNOBS } from './candlestick-chart.component.knobs';

// Two weeks of trading, as [open, high, low, close, volume]
const PRICES: [number, number, number, number, number][] = [
  [142.1, 144.8, 141.2, 144.2, 3_840_000],
  [144.2, 145.6, 142.9, 143.1, 2_910_000],
  [143.1, 143.9, 139.8, 140.4, 5_260_000],
  [140.4, 142.7, 140.1, 142.3, 3_120_000],
  [142.3, 146.2, 142.0, 145.9, 4_480_000],
  [145.9, 147.4, 144.6, 146.8, 3_370_000],
  [146.8, 148.1, 145.2, 145.5, 2_650_000],
  [145.5, 146.0, 142.4, 143.0, 4_090_000],
  [143.0, 145.1, 142.6, 144.7, 2_980_000],
  [144.7, 149.3, 144.5, 148.9, 6_120_000],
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

const DATA: CandlestickChartCandle[] = PRICES.map(
  ([open, high, low, close, volume], i) => ({
    label: DAYS[i],
    open,
    high,
    low,
    close,
    volume,
  }),
);

// Six months of trading days from a fixed walk, so every render draws the same candles
const HISTORY: CandlestickChartCandle[] = Array.from({ length: 120 }, (_, i) => {
  const price = (day: number) => 140 + 8 * Math.sin(day / 9) + 3 * Math.sin(day / 2.3);
  const open = price(i);
  const close = price(i + 1);
  const round = (value: number) => Math.round(value * 10) / 10;
  return {
    label: `Day ${i + 1}`,
    open: round(open),
    high: round(Math.max(open, close) + 0.5 + Math.abs(Math.sin(i * 1.7))),
    low: round(Math.min(open, close) - 0.5 - Math.abs(Math.cos(i * 1.3))),
    close: round(close),
    volume: Math.round(3_000_000 + 1_500_000 * Math.sin(i * 0.8)),
  };
});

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

export const WithoutVolume: Story = { args: { showVolume: false } };

export const VolumeInShares: Story = {
  args: {
    height: 320,
    formatVolume: (value: number) =>
      `${new Intl.NumberFormat('en-US', { notation: 'compact' }).format(value)} shares`,
  },
};

export const LongHistory: Story = {
  args: { visibleXSpan: 30 },
  render: args => ({
    props: { ...args, data: HISTORY },
    template: `<ea-candlestick-chart ${argsToTemplate(args)} [data]="data" />`,
  }),
};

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
