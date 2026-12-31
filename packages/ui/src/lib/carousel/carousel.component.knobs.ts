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
    slidesPerView: { control: 'number', min: 1, max: 6, maxLength: 1 },
    minSlideWidth: {
      control: 'number',
      min: 80,
      max: 600,
      step: 20,
      maxLength: 3,
      unit: 'px',
    },
    peek: { control: 'number', min: 0, max: 200, step: 8, maxLength: 3, unit: 'px' },
    gap: { control: 'number', min: 0, max: 64, step: 4, maxLength: 2, unit: 'px' },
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
    slidesPerView: 1,
    minSlideWidth: 240,
    peek: 0,
    gap: 16,
    interval: 5000,
    loop: false,
    autoplay: false,
  },
};
