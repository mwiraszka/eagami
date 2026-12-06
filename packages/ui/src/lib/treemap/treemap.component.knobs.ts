import type { ComponentKnobs } from '../../playground-knobs.types';

/**
 * Single source of truth for the Treemap demo's interactive controls.
 * Consumed by `treemap.component.stories.ts` (as Storybook `argTypes`/`args`)
 * and by the website's component playground.
 */
export const TREEMAP_KNOBS: ComponentKnobs = {
  argTypes: {
    size: {
      control: 'select',
      options: ['2xs', 'xs', 'sm', 'md', 'lg', 'xl'],
    },
    animation: {
      control: 'select',
      options: ['grow', 'fade', 'none'],
    },
    animationDuration: {
      control: 'number',
      unit: 'ms',
      min: 0,
      max: 5000,
      step: 100,
      maxLength: 4,
    },
    height: { control: 'number', unit: 'px', min: 120, max: 600, step: 20, maxLength: 3 },
    showValues: { control: 'boolean' },
    colorByChange: { control: 'boolean' },
  },
  args: {
    size: 'md',
    animation: 'grow',
    animationDuration: 600,
    height: 240,
    showValues: true,
    colorByChange: false,
  },
};
