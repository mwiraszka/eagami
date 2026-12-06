import { type Meta, type StoryObj, argsToTemplate } from '@storybook/angular';

import { TreemapComponent, type TreemapItem } from './treemap.component';
import { TREEMAP_KNOBS } from './treemap.component.knobs';

// A portfolio's holdings by market value, with each one's change over the day in percent
const DATA: TreemapItem[] = [
  { label: 'US equities', value: 48200, change: 1.4 },
  { label: 'International equities', value: 21600, change: -0.6 },
  { label: 'Bonds', value: 18900, change: 0.2 },
  { label: 'Real estate', value: 8400, change: -1.9 },
  { label: 'Emerging markets', value: 6100, change: 2.7 },
  { label: 'Gold', value: 3800, change: 0.9 },
  { label: 'Cash', value: 2500, change: 0 },
  { label: 'Commodities', value: 1400, change: -3.2 },
];

const currency = (value: number) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);

const percent = (change: number) => `${change.toFixed(1)}%`;

const meta: Meta<TreemapComponent> = {
  title: 'Components/Treemap',
  component: TreemapComponent,
  tags: ['autodocs'],
  render: args => ({
    props: { ...args, data: DATA, formatValue: currency, formatChange: percent },
    template: `<ea-treemap ${argsToTemplate(args)} [data]="data" [formatValue]="formatValue" [formatChange]="formatChange" />`,
  }),
  argTypes: TREEMAP_KNOBS.argTypes,
  args: TREEMAP_KNOBS.args,
};

export default meta;
type Story = StoryObj<TreemapComponent>;

export const Playground: Story = {};

export const ByChange: Story = { args: { colorByChange: true } };

export const ChangeRange: Story = { args: { colorByChange: true, changeRange: 5 } };

export const CustomColors: Story = {
  args: {
    colorByChange: true,
    risingColor: 'var(--color-chart-1)',
    fallingColor: 'var(--color-chart-2)',
  },
};

export const ItemColors: Story = {
  render: args => ({
    props: {
      ...args,
      data: DATA.map((item, i) => ({ ...item, color: `var(--color-chart-${i + 1})` })),
      formatValue: currency,
    },
    template: `<ea-treemap ${argsToTemplate(args)} [data]="data" [formatValue]="formatValue" />`,
  }),
};

export const LabelsOnly: Story = { args: { showValues: false } };

export const Empty: Story = {
  render: args => ({
    props: args,
    template: `<ea-treemap ${argsToTemplate(args)} />`,
  }),
};
