import { type Meta, type StoryObj, argsToTemplate } from '@storybook/angular';

import { LightboxComponent, type LightboxPhoto } from './lightbox.component';
import { LIGHTBOX_KNOBS } from './lightbox.component.knobs';

// Drawn in place of photos, so the snapshots need no network
function photo(alt: string, sky: string, ground: string): LightboxPhoto {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600"><rect width="900" height="600" fill="${sky}"/><circle cx="700" cy="150" r="60" fill="white"/><path d="M0 420 300 260 520 400 700 300 900 420V600H0Z" fill="${ground}"/></svg>`;
  return { src: `data:image/svg+xml,${encodeURIComponent(svg)}`, alt, caption: alt };
}

const photos: LightboxPhoto[] = [
  photo('Spring morning', '#a7d8f0', '#6fae5c'),
  photo('Summer noon', '#5fb3e6', '#3f8f3a'),
  photo('Autumn evening', '#f3b27a', '#a8562a'),
  photo('Winter dusk', '#8f9cc4', '#dfe7f2'),
];

const meta: Meta<LightboxComponent> = {
  title: 'Components/Lightbox',
  component: LightboxComponent,
  tags: ['autodocs'],
  render: ({ ariaLabel, ...args }) => ({
    props: { ...args, ariaLabel },
    template: `<ea-lightbox ${argsToTemplate(args)} [aria-label]="ariaLabel" />`,
  }),
  argTypes: LIGHTBOX_KNOBS.argTypes,
  args: { ...LIGHTBOX_KNOBS.args, photos },
};

export default meta;
type Story = StoryObj<LightboxComponent>;

export const Playground: Story = {};

export const Open: Story = {
  play: async ({ canvasElement }) => {
    canvasElement.querySelectorAll<HTMLButtonElement>('ea-lightbox button')[1].click();
  },
};
