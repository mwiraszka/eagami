import { type Meta, type StoryObj, argsToTemplate } from '@storybook/angular';

import { StatComponent } from './stat.component';
import { STAT_KNOBS } from './stat.component.knobs';

// Steps walked each day
const TREND = [6200, 7100, 5400, 8900, 9700, 6800, 7300, 7650, 8420];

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
  args: { label: 'Page views', value: 1840, previousValue: 2015 },
};

export const InvertedTone: Story = {
  args: {
    label: 'Screen time (min)',
    value: 126,
    previousValue: 112,
    invertTone: true,
    sparklineVariant: 'bar',
  },
};

export const AbsoluteChange: Story = {
  args: {
    label: 'Average rating',
    value: 4.6,
    previousValue: 4.3,
    changeFormat: 'absolute',
    caption: 'points vs last week',
  },
};

export const Unchanged: Story = {
  args: { value: 7650, previousValue: 7650 },
};

export const WithoutChange: Story = {
  render: args => ({
    props: args,
    template: `<ea-stat ${argsToTemplate(args)} />`,
  }),
  args: { previousValue: null, caption: 'So far today' },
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
            label="Steps today"
            caption="vs yesterday"
            [value]="8420"
            [previousValue]="7650"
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
            label="Steps today"
            caption="vs yesterday"
            [value]="8420"
            [previousValue]="7650"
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
  args: { label: 'خطوات اليوم', caption: 'مقارنة بالأمس' },
};
