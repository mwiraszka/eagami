import { type Meta, type StoryObj, argsToTemplate } from '@storybook/angular';

import { LABEL_ICON_STORY_ARGTYPE } from '../../label-icon-story';
import { SortableListComponent } from './sortable-list.component';
import { SORTABLE_LIST_KNOBS } from './sortable-list.component.knobs';

const items = [
  { id: 'plants', label: 'Water the plants' },
  { id: 'dog', label: 'Walk the dog' },
  { id: 'breakfast', label: 'Make breakfast' },
  { id: 'letters', label: 'Answer letters' },
  { id: 'chapter', label: 'Read a chapter' },
];

const meta: Meta<SortableListComponent> = {
  title: 'Components/Sortable List',
  component: SortableListComponent,
  tags: ['autodocs'],
  render: args => ({
    props: args,
    template: `<ea-sortable-list ${argsToTemplate(args)} class="story-medium" />`,
  }),
  argTypes: {
    ...SORTABLE_LIST_KNOBS.argTypes,
    labelIcon: LABEL_ICON_STORY_ARGTYPE,
    changed: { action: 'changed' },
  },
  args: { ...SORTABLE_LIST_KNOBS.args, items },
};

export default meta;
type Story = StoryObj<SortableListComponent>;

export const Playground: Story = {};

export const CustomContent: Story = {
  render: args => ({
    props: args,
    template: `
      <ea-sortable-list
        class="story-medium"
        label="Podium"
        [items]="items">
        <ng-template #item let-item let-index="index">
          <strong>{{ index + 1 }}.</strong> {{ item.label }}
        </ng-template>
      </ea-sortable-list>
    `,
  }),
};
