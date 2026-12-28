import { type Meta, type StoryObj, argsToTemplate } from '@storybook/angular';

import { LABEL_ICON_STORY_ARGTYPE } from '../../label-icon-story';
import { TagInputComponent } from './tag-input.component';
import { TAG_INPUT_KNOBS } from './tag-input.component.knobs';

const meta: Meta<TagInputComponent> = {
  title: 'Components/Tag Input',
  component: TagInputComponent,
  tags: ['autodocs'],
  parameters: {
    docs: { story: { height: '22rem' } },
  },
  render: args => ({
    props: args,
    template: `<ea-tag-input ${argsToTemplate(args)} class="story-narrow" />`,
  }),
  argTypes: {
    ...TAG_INPUT_KNOBS.argTypes,
    labelIcon: LABEL_ICON_STORY_ARGTYPE,
    changed: { action: 'changed' },
  },
  args: {
    ...TAG_INPUT_KNOBS.args,
    value: ['Tomatoes', 'Basil'],
    suggestions: ['Garlic', 'Mozzarella', 'Olive oil', 'Oregano', 'Red onion'],
  },
};

export default meta;
type Story = StoryObj<TagInputComponent>;

export const Playground: Story = {};

export const Validated: Story = {
  args: {
    label: 'Invite by email',
    placeholder: 'name@example.com',
    hint: 'Paste a list to add several at once.',
    value: ['robin@example.com'],
    suggestions: [],
    validateTag: (tag: string) =>
      /^\S+@\S+\.\S+$/.test(tag) ? null : `${tag} is not an email address`,
  },
};
