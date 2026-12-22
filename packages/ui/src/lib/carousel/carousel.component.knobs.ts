import type { ComponentKnobs } from '../../playground-knobs.types';

/**
 * Single source of truth for the Carousel demo's interactive controls.
 * Consumed by `carousel.component.stories.ts` (as Storybook `argTypes`/`args`)
 * and by the website's component playground.
 */
export const CAROUSEL_KNOBS: ComponentKnobs = {
  argTypes: {
    size: {
      control: 'select',
      options: ['2xs', 'xs', 'sm', 'md', 'lg', 'xl'],
    },
    interval: {
      control: 'number',
      min: 1000,
      max: 20000,
      step: 500,
      maxLength: 5,
      unit: 'ms',
      if: { arg: 'autoplay', eq: true },
    },
    loop: { control: 'boolean' },
    autoplay: { control: 'boolean' },
  },
  args: {
    ariaLabel: 'Weekend walks',
    size: 'md',
    interval: 5000,
    loop: false,
    autoplay: false,
  },
};
