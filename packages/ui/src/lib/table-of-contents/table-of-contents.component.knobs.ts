import type { ComponentKnobs } from '../../playground-knobs.types';

/**
 * Single source of truth for the Table of Contents demo's interactive controls.
 * Consumed by `table-of-contents.component.stories.ts` (as Storybook `argTypes`/`args`)
 * and by the website's component playground.
 */
export const TABLE_OF_CONTENTS_KNOBS: ComponentKnobs = {
  argTypes: {
    size: {
      control: 'select',
      options: ['2xs', 'xs', 'sm', 'md', 'lg', 'xl'],
    },
    minLevel: { control: 'number', min: 1, max: 6, maxLength: 1 },
    maxLevel: { control: 'number', min: 1, max: 6, maxLength: 1 },
    offset: { control: 'number', unit: 'px', min: 0, max: 200, maxLength: 3 },
    activeChange: { action: 'activeChange' },
  },
  args: {
    heading: 'On this page',
    size: 'md',
    minLevel: 2,
    maxLevel: 3,
    offset: 0,
  },
};
