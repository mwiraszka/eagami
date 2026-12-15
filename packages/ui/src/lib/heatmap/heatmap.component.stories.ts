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

// How far each month's temperature strayed from its average, in degrees, with this
// year's last months still to come
const DEPARTURES: (number | null)[][] = [
  [-0.4, 0.9, -0.6, -1.8, -1.9, 1.4, 0.2, -0.9, 0.7, 0.1, -0.3, 0.6],
  [1.2, 2.1, 0.5, -0.4, 1.6, 2.2, 1.5, 2.4, -0.6, 2.7, 1.3, 0.4],
  [2.4, 0.8, 1.1, -0.7, 0.3, 2.0, 1.2, 1.1, 3.1, 2.3, 0.9, 1.8],
  [0.5, 3.6, 2.5, 1.0, 0.9, 0.6, 1.4, 2.3, 0.8, 1.2, -0.2, 0.7],
  [1.3, -0.5, 1.9, 1.5, -0.8, 1.9, 0.4, 0.9, 1.0, null, null, null],
];

const degrees = (value: number) => `${value > 0 ? '+' : ''}${value.toFixed(1)}°`;

const meta: Meta<HeatmapComponent> = {
  title: 'Components/Heatmap',
  component: HeatmapComponent,
  tags: ['autodocs'],
  render: args => ({
    props: {
      ...args,
      rows: YEARS,
      columns: MONTHS,
      values: DEPARTURES,
      formatValue: degrees,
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
      // Visits to a library by weekday and time of day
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

export const FixedRange: Story = { args: { min: -2, max: 2 } };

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
