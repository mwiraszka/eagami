import type { ComponentKnobs } from '../../playground-knobs.types';

/**
 * Single source of truth for the Stat demo's interactive controls.
 * Consumed by `stat.component.stories.ts` (as Storybook `argTypes`/`args`)
 * and by the website's component playground.
 */
export const STAT_KNOBS: ComponentKnobs = {
  argTypes: {
    label: { control: 'text' },
    value: { control: 'number', step: 100, maxLength: 9 },
    previousValue: { control: 'number', step: 100, maxLength: 9 },
    changeFormat: {
      control: 'select',
      options: ['percent', 'absolute'],
    },
    invertTone: { control: 'boolean' },
    caption: { control: 'text' },
    sparklineVariant: {
      control: 'select',
      options: ['line', 'area', 'bar'],
    },
    variant: {
      control: 'select',
      options: ['outlined', 'filled', 'plain'],
    },
    size: {
      control: 'select',
      options: ['2xs', 'xs', 'sm', 'md', 'lg', 'xl'],
    },
  },
  args: {
    label: 'Steps today',
    value: 8420,
    previousValue: 7650,
    changeFormat: 'percent',
    invertTone: false,
    caption: 'vs yesterday',
    sparklineVariant: 'area',
    variant: 'outlined',
    size: 'md',
  },
};
