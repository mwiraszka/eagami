import { type Meta, type StoryObj } from '@storybook/angular';

import { StarIconComponent } from '../icons/star.component';
import { CopyButtonComponent } from './copy-button.component';
import { COPY_BUTTON_KNOBS } from './copy-button.component.knobs';

const meta: Meta<CopyButtonComponent> = {
  title: 'Components/Copy Button',
  component: CopyButtonComponent,
  tags: ['autodocs'],
  render: args => ({
    props: args,
    template: `
      <ea-copy-button
        [value]="value"
        [size]="size"
        [aria-label]="ariaLabel || undefined" />
    `,
  }),
  argTypes: COPY_BUTTON_KNOBS.argTypes,
  args: COPY_BUTTON_KNOBS.args,
};

export default meta;
type Story = StoryObj<CopyButtonComponent>;

export const Playground: Story = {};

export const Sizes: Story = {
  render: () => ({
    template: `
      <div class="story-row">
        @for (size of ['2xs', 'xs', 'sm', 'md', 'lg', 'xl']; track size) {
          <ea-copy-button
            value="npm install @eagami/ui"
            [size]="size" />
        }
      </div>
    `,
  }),
};

export const CustomContent: Story = {
  render: () => ({
    moduleMetadata: {
      imports: [StarIconComponent],
    },
    template: `
      <ea-copy-button
        value="ea-icon-star"
        aria-label="ea-icon-star"
        size="xl">
        <ea-icon-star />
      </ea-copy-button>
    `,
  }),
};
