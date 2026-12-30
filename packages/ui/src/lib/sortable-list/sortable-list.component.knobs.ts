import type { ComponentKnobs } from '../../playground-knobs.types';

/**
 * Single source of truth for the Sortable List demo's interactive controls.
 * Consumed by `sortable-list.component.stories.ts` (as Storybook `argTypes`/`args`)
 * and by the website's component playground.
 */
export const SORTABLE_LIST_KNOBS: ComponentKnobs = {
  argTypes: {
    size: {
      control: 'select',
      options: ['2xs', 'xs', 'sm', 'md', 'lg', 'xl'],
    },
    disabled: { control: 'boolean' },
    readonly: { control: 'boolean' },
    required: { control: 'boolean' },
    optional: { control: 'boolean' },
    triggerError: { control: 'boolean', demoOnly: true },
  },
  args: {
    label: 'Plan for the day',
    hint: 'Put what matters most first.',
    size: 'md',
    disabled: false,
    readonly: false,
    required: false,
    optional: false,
    triggerError: false,
  },
};
