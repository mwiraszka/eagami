import type { ComponentKnobs } from '../../playground-knobs.types';

/**
 * Single source of truth for the Tree demo's interactive controls.
 * Consumed by `tree.component.stories.ts` (as Storybook `argTypes`/`args`)
 * and by the website's component playground.
 */
export const TREE_KNOBS: ComponentKnobs = {
  argTypes: {
    size: {
      control: 'select',
      options: ['2xs', 'xs', 'sm', 'md', 'lg', 'xl'],
    },
    disabled: { control: 'boolean' },
    readonly: { control: 'boolean' },
    optional: { control: 'boolean' },
    triggerError: { control: 'boolean', demoOnly: true },
    nodeClick: { action: 'nodeClick' },
  },
  args: {
    label: 'File tree',
    size: 'md',
    disabled: false,
    readonly: false,
    optional: false,
    triggerError: false,
  },
};
