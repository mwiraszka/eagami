import type { ComponentKnobs } from '../../playground-knobs.types';

/**
 * Single source of truth for the Copy Button demo's interactive controls.
 * Consumed by `copy-button.component.stories.ts` (as Storybook `argTypes`/`args`)
 * and by the website's component playground.
 */
export const COPY_BUTTON_KNOBS: ComponentKnobs = {
  argTypes: {
    value: { control: 'text' },
    size: {
      control: 'select',
      options: ['2xs', 'xs', 'sm', 'md', 'lg', 'xl'],
    },
    ariaLabel: { control: 'text' },
  },
  args: {
    value: 'npm install @eagami/ui',
    size: 'md',
    ariaLabel: '',
  },
};
