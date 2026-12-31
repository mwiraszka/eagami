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
    multiple: { control: 'boolean' },
    selectionStyle: {
      control: 'select',
      options: ['checkbox', 'highlight'],
    },
    disabled: { control: 'boolean' },
    readonly: { control: 'boolean' },
    optional: { control: 'boolean' },
    triggerError: { control: 'boolean', demoOnly: true },
    nodeClick: { action: 'nodeClick' },
    loadChildren: { action: 'loadChildren' },
  },
  args: {
    label: 'File tree',
    size: 'md',
    multiple: false,
    selectionStyle: 'checkbox',
    disabled: false,
    readonly: false,
    optional: false,
    triggerError: false,
  },
};
