import type { ComponentKnobs } from '../../playground-knobs.types';

/**
 * Single source of truth for the Gauge demo's interactive controls.
 * Consumed by `gauge.component.stories.ts` (as Storybook `argTypes`/`args`)
 * and by the website's component playground.
 */
export const GAUGE_KNOBS: ComponentKnobs = {
  argTypes: {
    value: { control: 'number', step: 1, maxLength: 6 },
    min: { control: 'number', step: 1, maxLength: 6 },
    max: { control: 'number', step: 1, maxLength: 6 },
    caption: { control: 'text' },
    showLimits: { control: 'boolean' },
    width: { control: 'number', unit: 'px', min: 120, max: 480, step: 20, maxLength: 3 },
    size: {
      control: 'select',
      options: ['2xs', 'xs', 'sm', 'md', 'lg', 'xl'],
    },
    animation: {
      control: 'select',
      options: ['sweep', 'fade', 'none'],
    },
    animationDuration: {
      control: 'number',
      unit: 'ms',
      min: 0,
      max: 5000,
      step: 100,
      maxLength: 4,
    },
    color: { control: 'color' },
  },
  args: {
    value: 62,
    min: 0,
    max: 100,
    caption: '',
    showLimits: true,
    width: 240,
    size: 'md',
    animation: 'sweep',
    animationDuration: 600,
    color: '',
  },
};
