import type { ComponentKnobs } from '../../playground-knobs.types';

/**
 * Single source of truth for the Scatter Chart demo's interactive controls.
 * Consumed by `scatter-chart.component.stories.ts` (as Storybook
 * `argTypes`/`args`) and by the website's component playground.
 */
export const SCATTER_CHART_KNOBS: ComponentKnobs = {
  argTypes: {
    size: {
      control: 'select',
      options: ['2xs', 'xs', 'sm', 'md', 'lg', 'xl'],
    },
    animation: {
      control: 'select',
      options: ['pop', 'fade', 'none'],
    },
    animationDuration: {
      control: 'number',
      unit: 'ms',
      min: 0,
      max: 5000,
      step: 100,
      maxLength: 4,
    },
    height: { control: 'number', unit: 'px', min: 160, max: 600, step: 20, maxLength: 3 },
    maxBubbleRadius: {
      control: 'number',
      unit: 'px',
      min: 8,
      max: 60,
      step: 2,
      maxLength: 2,
    },
    showGrid: { control: 'boolean' },
    showLegend: { control: 'boolean' },
  },
  args: {
    size: 'md',
    animation: 'pop',
    animationDuration: 600,
    height: 280,
    maxBubbleRadius: 24,
    showGrid: true,
    showLegend: true,
  },
};
