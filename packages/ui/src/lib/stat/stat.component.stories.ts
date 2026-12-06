import { type Meta, type StoryObj, argsToTemplate } from '@storybook/angular';

import { StatComponent } from './stat.component';
import { STAT_KNOBS } from './stat.component.knobs';

const TREND = [31200, 33800, 32900, 36400, 38100, 37500, 40200, 42900, 48200];

const meta: Meta<StatComponent> = {
  title: 'Components/Stat',
  component: StatComponent,
  tags: ['autodocs'],
  render: args => ({
    props: { ...args, trend: TREND },
    template: `<ea-stat ${argsToTemplate(args)} [sparkline]="trend" />`,
  }),
  argTypes: STAT_KNOBS.argTypes,
  args: STAT_KNOBS.args,
};

export default meta;
type Story = StoryObj<StatComponent>;

export const Playground: Story = {};

export const Fall: Story = {
  args: { label: 'Active users', value: 1840, previousValue: 2015 },
};

export const InvertedTone: Story = {
  args: {
    label: 'Costs',
    value: 12600,
    previousValue: 11200,
    invertTone: true,
    sparklineVariant: 'bar',
  },
};

export const AbsoluteChange: Story = {
  args: {
    label: 'Conversion rate',
    value: 3.4,
    previousValue: 3.1,
    changeFormat: 'absolute',
    caption: 'points vs last week',
  },
};

export const Unchanged: Story = {
  args: { value: 42900, previousValue: 42900 },
};

export const WithoutChange: Story = {
  render: args => ({
    props: args,
    template: `<ea-stat ${argsToTemplate(args)} />`,
  }),
  args: { previousValue: null, caption: 'Year to date' },
};

const GRID_STYLES = [
  `
    .sb-stat-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
      gap: 16px;
    }
  `,
];

export const Sizes: Story = {
  render: () => ({
    props: { trend: TREND },
    template: `
      <div class="sb-stat-grid">
        @for (size of ['xs', 'sm', 'md', 'lg', 'xl']; track size) {
          <ea-stat
            label="Revenue"
            caption="vs last month"
            [value]="48200"
            [previousValue]="42900"
            [sparkline]="trend"
            [size]="size" />
        }
      </div>
    `,
    styles: GRID_STYLES,
  }),
};

export const Variants: Story = {
  render: () => ({
    props: { trend: TREND },
    template: `
      <div class="sb-stat-grid">
        @for (variant of ['outlined', 'filled', 'plain']; track variant) {
          <ea-stat
            label="Revenue"
            caption="vs last month"
            [value]="48200"
            [previousValue]="42900"
            [sparkline]="trend"
            [variant]="variant" />
        }
      </div>
    `,
    styles: GRID_STYLES,
  }),
};

export const RightToLeft: Story = {
  render: args => ({
    props: { ...args, trend: TREND },
    template: `
      <div dir="rtl">
        <ea-stat ${argsToTemplate(args)} [sparkline]="trend" />
      </div>
    `,
  }),
  args: { label: 'الإيرادات', caption: 'مقارنة بالشهر الماضي' },
};
