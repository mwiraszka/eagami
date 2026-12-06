import type { ComponentKnobs } from '../../playground-knobs.types';

/**
 * Single source of truth for the Heatmap demo's interactive controls.
 * Consumed by `heatmap.component.stories.ts` (as Storybook `argTypes`/`args`)
 * and by the website's component playground.
 */
export const HEATMAP_KNOBS: ComponentKnobs = {
  argTypes: {
    scale: {
      control: 'select',
      options: ['sequential', 'diverging'],
    },
    size: {
      control: 'select',
      options: ['2xs', 'xs', 'sm', 'md', 'lg', 'xl'],
    },
    animation: {
      control: 'select',
      options: ['fade', 'cascade', 'none'],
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
    showLegend: { control: 'boolean' },
    xLabelOrientation: {
      control: 'select',
      options: ['horizontal', 'diagonal', 'vertical', 'auto'],
    },
  },
  args: {
    scale: 'diverging',
    size: 'md',
    animation: 'fade',
    animationDuration: 600,
    height: 240,
    showValues: true,
    showLegend: true,
    xLabelOrientation: 'horizontal',
  },
};
