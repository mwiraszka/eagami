import { type Meta, type StoryObj, argsToTemplate } from '@storybook/angular';

import {
  WaterfallChartComponent,
  type WaterfallChartStep,
} from './waterfall-chart.component';
import { WATERFALL_CHART_KNOBS } from './waterfall-chart.component.knobs';

// A quarter's cash flow, from the opening balance to the closing one
const DATA: WaterfallChartStep[] = [
  { label: 'Opening', value: 42000, total: true },
  { label: 'Sales', value: 38500 },
  { label: 'Services', value: 12200 },
  { label: 'Payroll', value: -27400 },
  { label: 'Rent', value: -8600 },
  { label: 'Operating', total: true },
  { label: 'Equipment', value: -14800 },
  { label: 'Tax', value: -6300 },
  { label: 'Closing', total: true },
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
    referenceLines: [{ value: 50000, label: 'Target' }],
  },
};

export const CustomColors: Story = {
  args: {
    risingColor: 'var(--color-chart-3)',
    fallingColor: 'var(--color-chart-2)',
    totalColor: 'var(--color-chart-7)',
  },
};

export const Currency: Story = {
  args: {
    showValues: true,
    formatValue: (value: number) =>
      new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        notation: 'compact',
      }).format(value),
  },
};

export const BelowZero: Story = {
  render: args => ({
    props: {
      ...args,
      data: [
        { label: 'Opening', value: 6000, total: true },
        { label: 'Revenue', value: 9500 },
        { label: 'Costs', value: -21000 },
        { label: 'Closing', total: true },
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
