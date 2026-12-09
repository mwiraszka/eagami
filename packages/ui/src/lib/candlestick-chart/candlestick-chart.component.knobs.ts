import type { ComponentKnobs } from '../../playground-knobs.types';

/**
 * Single source of truth for the Candlestick Chart demo's interactive controls.
 * Consumed by `candlestick-chart.component.stories.ts` (as Storybook
 * `argTypes`/`args`) and by the website's component playground.
 */
export const CANDLESTICK_CHART_KNOBS: ComponentKnobs = {
  argTypes: {
    size: {
      control: 'select',
      options: ['2xs', 'xs', 'sm', 'md', 'lg', 'xl'],
    },
    animation: {
      control: 'select',
      options: ['grow', 'cascade', 'fade', 'none'],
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
    hollow: { control: 'boolean' },
    showVolume: { control: 'boolean' },
    showGrid: { control: 'boolean' },
    xLabelOrientation: {
      control: 'select',
      options: ['horizontal', 'diagonal', 'vertical', 'auto'],
    },
    visibleXSpan: {
      control: 'number',
      min: 2,
      max: 50,
      step: 1,
      maxLength: 2,
    },
  },
  args: {
    size: 'md',
    animation: 'grow',
    animationDuration: 600,
    height: 240,
    hollow: true,
    showVolume: true,
    showGrid: true,
    xLabelOrientation: 'horizontal',
    visibleXSpan: 8,
  },
};
