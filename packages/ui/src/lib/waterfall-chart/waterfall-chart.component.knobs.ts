import type { ComponentKnobs } from '../../playground-knobs.types';

/**
 * Single source of truth for the Waterfall Chart demo's interactive controls.
 * Consumed by `waterfall-chart.component.stories.ts` (as Storybook
 * `argTypes`/`args`) and by the website's component playground.
 */
export const WATERFALL_CHART_KNOBS: ComponentKnobs = {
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
    showValues: { control: 'boolean' },
    showConnectors: { control: 'boolean' },
    showGrid: { control: 'boolean' },
    xLabelOrientation: {
      control: 'select',
      options: ['horizontal', 'diagonal', 'vertical', 'auto'],
    },
  },
  args: {
    size: 'md',
    animation: 'grow',
    animationDuration: 600,
    height: 240,
    showValues: false,
    showConnectors: true,
    showGrid: true,
    xLabelOrientation: 'horizontal',
  },
};
