import type { Meta, StoryObj } from '@storybook/angular';

import { AvatarComponent } from '../avatar/avatar.component';
import { AvatarGroupComponent } from './avatar-group.component';
import { AVATAR_GROUP_KNOBS } from './avatar-group.component.knobs';

const meta: Meta<AvatarGroupComponent> = {
  title: 'Components/Avatar Group',
  component: AvatarGroupComponent,
  tags: ['autodocs'],
  argTypes: AVATAR_GROUP_KNOBS.argTypes,
  args: AVATAR_GROUP_KNOBS.args,
};

export default meta;
type Story = StoryObj<AvatarGroupComponent>;

export const Playground: Story = {
  render: args => ({
    props: args,
    moduleMetadata: { imports: [AvatarGroupComponent, AvatarComponent] },
    template: `
      <ea-avatar-group [aria-label]="ariaLabel" [size]="size" [shape]="shape" [max]="max">
        <ea-avatar initials="AK" />
        <ea-avatar initials="BL" />
        <ea-avatar initials="CM" />
        <ea-avatar initials="DN" />
        <ea-avatar initials="EO" />
      </ea-avatar-group>
    `,
  }),
};

export const AllShown: Story = {
  render: () => ({
    moduleMetadata: { imports: [AvatarGroupComponent, AvatarComponent] },
    template: `
      <ea-avatar-group aria-label="Reviewers">
        <ea-avatar initials="AK" />
        <ea-avatar initials="BL" />
        <ea-avatar initials="CM" />
      </ea-avatar-group>
    `,
  }),
};

export const Sizes: Story = {
  render: () => ({
    moduleMetadata: { imports: [AvatarGroupComponent, AvatarComponent] },
    template: `
      <div class="story-stack">
        @for (size of ['xs', 'sm', 'md', 'lg', 'xl']; track size) {
          <ea-avatar-group aria-label="Team members" [size]="size" [max]="2">
            <ea-avatar initials="AK" />
            <ea-avatar initials="BL" />
            <ea-avatar initials="CM" />
            <ea-avatar initials="DN" />
          </ea-avatar-group>
        }
      </div>
    `,
  }),
};
