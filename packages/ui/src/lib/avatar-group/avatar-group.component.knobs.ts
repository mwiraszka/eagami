import type { ComponentKnobs } from '../../playground-knobs.types';

/**
 * Single source of truth for the Avatar Group demo's interactive controls.
 * Consumed by `avatar-group.component.stories.ts` (as Storybook `argTypes`/`args`)
 * and by the website's component playground.
 */
export const AVATAR_GROUP_KNOBS: ComponentKnobs = {
  argTypes: {
    size: {
      control: 'select',
      options: ['2xs', 'xs', 'sm', 'md', 'lg', 'xl'],
    },
    shape: {
      control: 'select',
      options: ['circle', 'square'],
    },
    max: { control: 'number', min: 1, max: 10, maxLength: 2 },
  },
  args: {
    ariaLabel: 'Team members',
    size: 'md',
    shape: 'circle',
    max: 3,
  },
};
