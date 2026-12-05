import { type Meta, type StoryObj, argsToTemplate } from '@storybook/angular';

import { type GaugeBand, GaugeComponent } from './gauge.component';
import { GAUGE_KNOBS } from './gauge.component.knobs';

const RISK_BANDS: GaugeBand[] = [
  { from: 0, to: 40, label: 'Low risk', color: 'var(--color-success-default)' },
  { from: 40, to: 70, label: 'Medium risk', color: 'var(--color-warning-default)' },
  { from: 70, to: 100, label: 'High risk', color: 'var(--color-error-default)' },
];

const meta: Meta<GaugeComponent> = {
  title: 'Components/Gauge',
  component: GaugeComponent,
  tags: ['autodocs'],
  render: args => ({
    props: args,
    template: `<ea-gauge ${argsToTemplate(args)} />`,
  }),
  argTypes: GAUGE_KNOBS.argTypes,
  args: GAUGE_KNOBS.args,
};

export default meta;
type Story = StoryObj<GaugeComponent>;

export const Playground: Story = {};

export const WithBands: Story = {
  render: args => ({
    props: { ...args, bands: RISK_BANDS },
    template: `<ea-gauge ${argsToTemplate(args)} [bands]="bands" />`,
  }),
  args: { value: 74 },
};

export const PaletteBands: Story = {
  render: args => ({
    props: {
      ...args,
      bands: [
        { from: 0, to: 50 },
        { from: 50, to: 80 },
        { from: 80, to: 100 },
      ],
    },
    template: `<ea-gauge ${argsToTemplate(args)} [bands]="bands" />`,
  }),
  args: { value: 35 },
};

export const WithCaption: Story = {
  args: { value: 1840, min: 0, max: 2500, caption: 'Daily active users' },
};

export const CustomFormat: Story = {
  render: args => ({
    props: { ...args, format: (value: number) => `${value}%` },
    template: `<ea-gauge ${argsToTemplate(args)} [formatValue]="format" />`,
  }),
  args: { value: 87, caption: 'Uptime' },
};

export const OutOfRange: Story = {
  args: { value: 128, caption: 'Over the maximum' },
};

export const WithoutLimits: Story = {
  args: { showLimits: false },
};

export const Sizes: Story = {
  render: () => ({
    props: { bands: RISK_BANDS },
    template: `
      <div class="sb-gauge-row">
        @for (size of ['xs', 'md', 'xl']; track size) {
          <ea-gauge
            caption="Risk score"
            [value]="74"
            [bands]="bands"
            [size]="size" />
        }
      </div>
    `,
    styles: [
      `
        .sb-gauge-row {
          display: flex;
          flex-wrap: wrap;
          gap: 32px;
        }
      `,
    ],
  }),
};
