import { type Meta, type StoryObj, argsToTemplate } from '@storybook/angular';

import { TreemapComponent, type TreemapItem } from './treemap.component';
import { TREEMAP_KNOBS } from './treemap.component.knobs';

// Disk space by folder in gigabytes, with each one's change over the month in percent
const DATA: TreemapItem[] = [
  { label: 'Videos', value: 142, change: 7.5 },
  { label: 'Photos', value: 96, change: 4.2 },
  { label: 'Backups', value: 74, change: 6 },
  { label: 'Games', value: 58, change: -2.1 },
  { label: 'Apps', value: 41, change: 1.3 },
  { label: 'Music', value: 27, change: 0 },
  { label: 'Documents', value: 12, change: 0.8 },
  { label: 'Downloads', value: 9, change: -8.4 },
];

const gigabytes = (value: number) => `${value} GB`;

const percent = (change: number) => `${change.toFixed(1)}%`;

const meta: Meta<TreemapComponent> = {
  title: 'Components/Treemap',
  component: TreemapComponent,
  tags: ['autodocs'],
  render: args => ({
    props: { ...args, data: DATA, formatValue: gigabytes, formatChange: percent },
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
      formatValue: gigabytes,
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
