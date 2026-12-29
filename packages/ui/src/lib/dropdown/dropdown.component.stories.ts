import { type Meta, type StoryObj, argsToTemplate } from '@storybook/angular';

import { LABEL_ICON_STORY_ARGTYPE } from '../../label-icon-story';
import { MoonIconComponent } from '../icons/moon.component';
import { SunIconComponent } from '../icons/sun.component';
import { ZapIconComponent } from '../icons/zap.component';
import { DropdownComponent } from './dropdown.component';
import { DROPDOWN_KNOBS } from './dropdown.component.knobs';

const fruitOptions = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'cherry', label: 'Cherry' },
  { value: 'date', label: 'Date' },
  { value: 'elderberry', label: 'Elderberry' },
];

const meta: Meta<DropdownComponent> = {
  title: 'Components/Dropdown',
  component: DropdownComponent,
  tags: ['autodocs'],
  parameters: {
    docs: { story: { height: '22rem' } },
  },
  render: args => ({
    props: args,
    template: `<ea-dropdown ${argsToTemplate(args)} class="story-narrow"></ea-dropdown>`,
  }),
  argTypes: {
    ...DROPDOWN_KNOBS.argTypes,
    labelIcon: LABEL_ICON_STORY_ARGTYPE,
  },
  args: {
    ...DROPDOWN_KNOBS.args,
    options: fruitOptions,
  },
};

export default meta;
type Story = StoryObj<DropdownComponent>;

export const Playground: Story = {};

export const Clearable: Story = {
  args: { clearable: true, value: 'cherry' },
};

export const Searchable: Story = {
  args: { searchable: true },
};

export const Grouped: Story = {
  args: {
    options: [
      { label: 'Recently used', options: [fruitOptions[2]] },
      { label: 'All fruits', options: fruitOptions },
    ],
  },
};

export const IconsAndDescriptions: Story = {
  args: {
    label: 'Theme',
    value: 'system',
    options: [
      {
        value: 'light',
        label: 'Light',
        icon: SunIconComponent,
        description: 'Bright surfaces all day',
      },
      {
        value: 'dark',
        label: 'Dark',
        icon: MoonIconComponent,
        description: 'Easier on the eyes at night',
      },
      {
        value: 'system',
        label: 'System',
        icon: ZapIconComponent,
        description: 'Follows the device setting',
      },
    ],
  },
};

export const GroupedWithoutHeadings: Story = {
  args: {
    options: [{ options: [fruitOptions[2]] }, { options: fruitOptions }],
  },
};

export const LoadingOptions: Story = {
  args: { options: [], searchable: true, remoteSearch: true, loading: true },
};

/** Thousands of options, of which only the rows in view are drawn. */
export const ThousandsOfOptions: Story = {
  args: {
    label: 'Book',
    searchable: true,
    options: Array.from({ length: 5000 }, (_, i) => ({
      value: `book-${i + 1}`,
      label: `Book ${i + 1}`,
      ...(i % 7 === 0 && { description: 'Out on loan' }),
    })),
  },
};
