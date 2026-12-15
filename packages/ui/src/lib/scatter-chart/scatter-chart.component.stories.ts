import { type Meta, type StoryObj, argsToTemplate } from '@storybook/angular';

import {
  ScatterChartComponent,
  type ScatterChartSeries,
} from './scatter-chart.component';
import { SCATTER_CHART_KNOBS } from './scatter-chart.component.knobs';

// Distance in kilometres against climb in metres per trail
const SERIES: ScatterChartSeries[] = [
  {
    name: 'Day hikes',
    points: [
      { x: 6, y: 340, label: 'Lake loop' },
      { x: 9.5, y: 480, label: 'Forest path' },
      { x: 13, y: 760, label: 'Ridge walk' },
      { x: 15.5, y: 1150, label: 'Summit climb' },
      { x: 11, y: 390, label: 'Meadow trail' },
    ],
  },
  {
    name: 'Overnight hikes',
    points: [
      { x: 28, y: 540, label: 'Coastal path' },
      { x: 34, y: 900, label: 'Valley trail' },
      { x: 24, y: 1420, label: 'Glacier hut' },
    ],
  },
  {
    name: 'Trail runs',
    points: [
      { x: 8, y: 360, label: 'River run' },
      { x: 21, y: 640, label: 'Half marathon' },
    ],
  },
];

// The same trails, sized by the hours each takes
const SIZES = [2, 3, 5, 7, 3.5, 10, 12, 11, 1, 3];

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

const kilometres = (value: number) => `${value} km`;
const metres = (value: number) => `${value} m`;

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
    xTitle: 'Distance',
    yTitle: 'Climb',
    formatX: kilometres,
    formatY: metres,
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
    sizeTitle: 'Duration',
    formatSize: (value: number) => `${value} h`,
  },
};

export const ReferenceLines: Story = {
  args: {
    referenceLines: [{ value: 1000, label: 'Steep' }],
    xReferenceLines: [{ value: 20, label: 'Day limit' }],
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
