import { type Meta, type StoryObj, argsToTemplate } from '@storybook/angular';

import { HeatmapComponent } from './heatmap.component';
import { HEATMAP_KNOBS } from './heatmap.component.knobs';

const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

const YEARS = ['2021', '2022', '2023', '2024', '2025'];

// Monthly returns of a portfolio, in percent, with this year's last months still to come
const RETURNS: (number | null)[][] = [
  [-0.8, 2.9, 3.4, 4.1, 0.6, 1.9, 2.1, 2.6, -4.6, 6.4, -0.9, 4.2],
  [-5.6, -3.1, 3.2, -8.8, 0.1, -8.4, 8.9, -4.2, -9.3, 7.8, 5.4, -5.9],
  [6.2, -2.6, 3.5, 1.5, 0.3, 6.5, 3.1, -1.8, -4.9, -2.2, 8.9, 4.4],
  [1.6, 5.2, 3.1, -4.2, 4.8, 3.5, 1.1, 2.3, 2.0, -1.0, 5.7, -2.5],
  [2.7, -1.4, -5.8, -0.8, 6.2, 5.0, 2.2, 1.9, 3.5, null, null, null],
];

const percent = (value: number) => `${value > 0 ? '+' : ''}${value.toFixed(1)}%`;

const meta: Meta<HeatmapComponent> = {
  title: 'Components/Heatmap',
  component: HeatmapComponent,
  tags: ['autodocs'],
  render: args => ({
    props: {
      ...args,
      rows: YEARS,
      columns: MONTHS,
      values: RETURNS,
      formatValue: percent,
    },
    template: `<ea-heatmap ${argsToTemplate(args)} [rows]="rows" [columns]="columns" [values]="values" [formatValue]="formatValue" />`,
  }),
  argTypes: HEATMAP_KNOBS.argTypes,
  args: HEATMAP_KNOBS.args,
};

export default meta;
type Story = StoryObj<HeatmapComponent>;

export const Playground: Story = {};

export const Sequential: Story = {
  render: args => ({
    props: {
      ...args,
      rows: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      columns: ['6am', '9am', '12pm', '3pm', '6pm', '9pm'],
      // Visits to a store by weekday and time of day
      values: [
        [12, 48, 95, 70, 82, 30],
        [10, 52, 88, 66, 79, 28],
        [14, 45, 92, 72, 85, 33],
        [11, 50, 97, 75, 90, 41],
        [16, 58, 104, 88, 112, 64],
        [8, 34, 128, 136, 118, 72],
        [5, 22, 96, 110, 74, 38],
      ],
    },
    template: `<ea-heatmap ${argsToTemplate(args)} [rows]="rows" [columns]="columns" [values]="values" />`,
  }),
  args: { scale: 'sequential', showValues: true },
};

export const FixedRange: Story = { args: { min: -5, max: 5 } };

export const CustomColors: Story = {
  args: {
    lowColor: 'var(--color-chart-2)',
    highColor: 'var(--color-chart-1)',
  },
};

export const Cascade: Story = { args: { animation: 'cascade', showValues: false } };

export const DiagonalLabels: Story = { args: { xLabelOrientation: 'diagonal' } };

export const Empty: Story = {
  render: args => ({
    props: args,
    template: `<ea-heatmap ${argsToTemplate(args)} />`,
  }),
};
