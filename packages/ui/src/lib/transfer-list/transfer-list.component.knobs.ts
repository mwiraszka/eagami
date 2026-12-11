import type { ComponentKnobs } from '../../playground-knobs.types';

/**
 * Single source of truth for the Transfer List demo's interactive controls.
 * Consumed by `transfer-list.component.stories.ts` (as Storybook `argTypes`/`args`)
 * and by the website's component playground.
 */
export const TRANSFER_LIST_KNOBS: ComponentKnobs = {
  argTypes: {
    size: {
      control: 'select',
      options: ['2xs', 'xs', 'sm', 'md', 'lg', 'xl'],
    },
    disabled: { control: 'boolean' },
    readonly: { control: 'boolean' },
    optional: { control: 'boolean' },
    triggerError: { control: 'boolean', demoOnly: true },
    sourceLabel: { control: 'text' },
    targetLabel: { control: 'text' },
    headingLevel: {
      control: 'select',
      options: ['h2', 'h3', 'h4', 'h5', 'h6'],
    },
  },
  args: {
    label: 'Roles',
    size: 'md',
    disabled: false,
    readonly: false,
    optional: false,
    triggerError: false,
    sourceLabel: '',
    targetLabel: '',
    headingLevel: 'h2',
  },
};
