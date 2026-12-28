import type { ComponentKnobs } from '../../playground-knobs.types';

/**
 * Single source of truth for the Tag Input demo's interactive controls.
 * Consumed by `tag-input.component.stories.ts` (as Storybook `argTypes`/`args`)
 * and by the website's component playground.
 */
export const TAG_INPUT_KNOBS: ComponentKnobs = {
  argTypes: {
    size: {
      control: 'select',
      options: ['2xs', 'xs', 'sm', 'md', 'lg', 'xl'],
    },
    separators: { control: 'text', demoOnly: true },
    maxTags: { control: 'number', min: 1, max: 100, maxLength: 3 },
    disabled: { control: 'boolean' },
    readonly: { control: 'boolean' },
    required: { control: 'boolean' },
    optional: { control: 'boolean' },
    minTagLength: { control: 'number', min: 1, max: 20, maxLength: 2, demoOnly: true },
    triggerError: { control: 'boolean', demoOnly: true },
  },
  args: {
    label: 'Ingredients',
    placeholder: 'Type one and press Enter',
    hint: 'Separate several with commas.',
    size: 'md',
    separators: ',',
    maxTags: 8,
    disabled: false,
    readonly: false,
    required: false,
    optional: false,
    minTagLength: 2,
    triggerError: false,
  },
};
