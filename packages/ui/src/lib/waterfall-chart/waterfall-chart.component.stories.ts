import { type Meta, type StoryObj, argsToTemplate } from '@storybook/angular';

import {
  WaterfallChartComponent,
  type WaterfallChartStep,
} from './waterfall-chart.component';
import { WATERFALL_CHART_KNOBS } from './waterfall-chart.component.knobs';

// A newsletter's subscribers over a year, with the count at the half-year
const DATA: WaterfallChartStep[] = [
  { label: 'January', value: 1200, total: true },
  { label: 'Sign-ups', value: 860 },
  { label: 'Referrals', value: 340 },
  { label: 'Unsubscribed', value: -410 },
  { label: 'July', total: true },
  { label: 'Live event', value: 220 },
  { label: 'Inactive', value: -130 },
  { label: 'December', total: true },
];

const meta: Meta<WaterfallChartComponent> = {
  title: 'Components/Waterfall Chart',
  component: WaterfallChartComponent,
  tags: ['autodocs'],
  render: args => ({
    props: { ...args, data: DATA },
    template: `<ea-waterfall-chart ${argsToTemplate(args)} [data]="data" />`,
  }),
  argTypes: WATERFALL_CHART_KNOBS.argTypes,
  args: WATERFALL_CHART_KNOBS.args,
};

export default meta;
type Story = StoryObj<WaterfallChartComponent>;

export const Playground: Story = {};

export const Values: Story = { args: { showValues: true } };

export const ReferenceLines: Story = {
  args: {
    referenceLines: [{ value: 2000, label: 'Goal' }],
  },
};

export const CustomColors: Story = {
  args: {
    risingColor: 'var(--color-chart-3)',
    fallingColor: 'var(--color-chart-2)',
    totalColor: 'var(--color-chart-7)',
  },
};

export const CustomFormat: Story = {
  args: {
    showValues: true,
    formatValue: (value: number) =>
      new Intl.NumberFormat('en-US', { notation: 'compact' }).format(value),
  },
};

export const BelowZero: Story = {
  render: args => ({
    props: {
      ...args,
      data: [
        { label: 'Morning', value: 4, total: true },
        { label: 'Afternoon', value: 6 },
        { label: 'Cold front', value: -17 },
        { label: 'Night', total: true },
      ],
    },
    template: `<ea-waterfall-chart ${argsToTemplate(args)} [data]="data" />`,
  }),
};

export const Empty: Story = {
  render: args => ({
    props: args,
    template: `<ea-waterfall-chart ${argsToTemplate(args)} />`,
  }),
};
