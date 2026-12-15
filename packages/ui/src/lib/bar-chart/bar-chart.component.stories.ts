import { type Meta, type StoryObj, argsToTemplate } from '@storybook/angular';

import { type ChartSeries } from '../chart/chart';
import { BarChartComponent } from './bar-chart.component';
import { BAR_CHART_KNOBS } from './bar-chart.component.knobs';

// Books read in each season
const LABELS = ['Spring', 'Summer', 'Autumn', 'Winter'];

const SERIES: ChartSeries[] = [
  { name: 'Fiction', data: [4, 7, 5, 9] },
  { name: 'Non-fiction', data: [2, 3, 4, 6] },
  { name: 'Comics', data: [3, 5, 2, 4] },
];

const meta: Meta<BarChartComponent> = {
  title: 'Components/Bar Chart',
  component: BarChartComponent,
  tags: ['autodocs'],
  render: args => ({
    props: { ...args, labels: LABELS, series: SERIES },
    template: `<ea-bar-chart ${argsToTemplate(args)} [labels]="labels" [series]="series" />`,
  }),
  argTypes: BAR_CHART_KNOBS.argTypes,
  args: BAR_CHART_KNOBS.args,
};

export default meta;
type Story = StoryObj<BarChartComponent>;

export const Playground: Story = {};

export const Stacked: Story = { args: { stacked: true, showValues: true } };

export const Horizontal: Story = { args: { orientation: 'horizontal' } };

export const ReferenceLines: Story = {
  args: {
    referenceLines: [
      { value: 8, label: 'Goal' },
      { value: 4.5, label: 'Average', color: 'var(--color-chart-4)' },
    ],
  },
};

export const NegativeValues: Story = {
  render: args => ({
    props: {
      ...args,
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
      series: [{ name: 'Net change', data: [12, -8, 5, -14, 9] }],
    },
    template: `<ea-bar-chart ${argsToTemplate(args)} [labels]="labels" [series]="series" />`,
  }),
  args: { showValues: true },
};

export const Empty: Story = {
  render: args => ({
    props: args,
    template: `<ea-bar-chart ${argsToTemplate(args)} />`,
  }),
};
