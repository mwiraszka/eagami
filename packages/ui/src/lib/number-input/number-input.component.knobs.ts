import type { ComponentKnobs } from '../../playground-knobs.types';

/**
 * Single source of truth for the Number Input demo's interactive controls.
 * Consumed by `number-input.component.stories.ts` (as Storybook
 * `argTypes`/`args`) and by the website's component playground. `prefixText` and
 * `suffixText` fill the slots of those names.
 */
export const NUMBER_INPUT_KNOBS: ComponentKnobs = {
  argTypes: {
    size: {
      control: 'select',
      options: ['2xs', 'xs', 'sm', 'md', 'lg', 'xl'],
    },
    min: { control: 'number' },
    max: { control: 'number' },
    step: { control: 'number', min: 0, max: 1000, maxLength: 4 },
    decimals: { control: 'number', min: 0, max: 6, maxLength: 1 },
    maxDigits: { control: 'number', min: 1, max: 12, maxLength: 2 },
    allowNegative: { control: 'boolean' },
    prefixText: { control: 'text', demoOnly: true },
    suffixText: { control: 'text', demoOnly: true },
    triggerError: { control: 'boolean', demoOnly: true },
    changed: { action: 'changed' },
    focused: { action: 'focused' },
    blurred: { action: 'blurred' },
  },
  args: {
    label: 'Value',
    placeholder: '0',
    size: 'md',
    min: -100,
    max: 100,
    step: 1,
    decimals: 1,
    maxDigits: 6,
    allowNegative: true,
    disabled: false,
    readonly: false,
    required: false,
    optional: false,
    prefixText: '',
    suffixText: '%',
    triggerError: false,
  },
};
