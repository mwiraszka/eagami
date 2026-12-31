import { type Meta, type StoryObj, argsToTemplate } from '@storybook/angular';

import { LABEL_ICON_STORY_ARGTYPE } from '../../label-icon-story';
import { NumberInputComponent } from './number-input.component';
import { NUMBER_INPUT_KNOBS } from './number-input.component.knobs';

type NumberInputStoryArgs = NumberInputComponent & {
  prefixText: string;
  suffixText: string;
};

const meta: Meta<NumberInputStoryArgs> = {
  title: 'Components/Number Input',
  component: NumberInputComponent,
  tags: ['autodocs'],
  render: args => ({
    props: args,
    template: `
      <ea-number-input ${argsToTemplate(args, { exclude: ['prefixText', 'suffixText'] })} class="story-narrow">
        @if (prefixText) {
          <span slot="prefix">{{ prefixText }}</span>
        }
        @if (suffixText) {
          <span slot="suffix">{{ suffixText }}</span>
        }
      </ea-number-input>
    `,
  }),
  argTypes: {
    ...NUMBER_INPUT_KNOBS.argTypes,
    labelIcon: LABEL_ICON_STORY_ARGTYPE,
  },
  args: NUMBER_INPUT_KNOBS.args,
};

export default meta;
type Story = StoryObj<NumberInputStoryArgs>;

export const Playground: Story = {};

export const Weight: Story = {
  args: {
    label: 'Pumpkin weight',
    value: 12.5,
    decimals: 2,
    min: 0,
    max: 999,
    suffixText: 'kg',
  },
};

export const Coordinate: Story = {
  args: {
    label: 'Latitude',
    value: 42.98,
    decimals: 4,
    min: 0,
    max: 90,
    maxDigits: 8,
    prefixText: 'N',
    suffixText: '°',
  },
};
