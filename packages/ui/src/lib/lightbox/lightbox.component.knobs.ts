import type { ComponentKnobs } from '../../playground-knobs.types';

/**
 * Single source of truth for the Lightbox demo's interactive controls.
 * Consumed by `lightbox.component.stories.ts` (as Storybook `argTypes`/`args`)
 * and by the website's component playground.
 */
export const LIGHTBOX_KNOBS: ComponentKnobs = {
  argTypes: {
    size: {
      control: 'select',
      options: ['2xs', 'xs', 'sm', 'md', 'lg', 'xl'],
    },
    loop: { control: 'boolean' },
    opened: { action: 'opened' },
    closed: { action: 'closed' },
  },
  args: {
    ariaLabel: 'Travel photos',
    size: 'md',
    loop: true,
  },
};
