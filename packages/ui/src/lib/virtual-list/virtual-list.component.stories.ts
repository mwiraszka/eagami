import type { Meta, StoryObj } from '@storybook/angular';

import { VirtualListComponent } from './virtual-list.component';
import { VIRTUAL_LIST_KNOBS } from './virtual-list.component.knobs';

interface Row {
  id: number;
  label: string;
  detail: string;
}

const LONG_LIST: Row[] = Array.from({ length: 10_000 }, (_, i) => ({
  id: i,
  label: `Item ${i + 1}`,
  detail: `Detail row ${i + 1}`,
}));

const meta: Meta<VirtualListComponent> = {
  title: 'Components/Virtual List',
  component: VirtualListComponent,
  tags: ['autodocs'],
  argTypes: VIRTUAL_LIST_KNOBS.argTypes,
  args: {
    ...VIRTUAL_LIST_KNOBS.args,
    items: LONG_LIST,
  },
};

export default meta;
type Story = StoryObj<VirtualListComponent>;

export const Playground: Story = {
  render: args => ({
    props: args,
    template: `
      <ea-virtual-list
        class="story-medium"
        [items]="items"
        [itemHeight]="itemHeight"
        [viewportHeight]="viewportHeight"
        [overscan]="overscan">
        <ng-template #item let-row let-i="index">
          <div class="vl-row">
            <strong>{{ row.label }}</strong>
            <span>{{ row.detail }}</span>
          </div>
        </ng-template>
      </ea-virtual-list>

      <style>
        .vl-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 var(--space-3);
          height: 100%;
          border-bottom: 1px solid var(--color-border-default);
          font-size: var(--font-size-sm);
        }
      </style>
    `,
  }),
};

const REVIEWS: Row[] = Array.from({ length: 5000 }, (_, i) => ({
  id: i,
  label: `Review ${i + 1}`,
  detail: 'A warm, funny book that is hard to put down. '.repeat(1 + ((i * 7) % 5)),
}));

/** Rows as tall as their text, measured as they come into view. */
export const VariableHeight: Story = {
  args: { items: REVIEWS, itemHeight: 96, variableHeight: true },
  render: args => ({
    props: args,
    template: `
      <ea-virtual-list
        #list
        class="story-medium"
        [items]="items"
        [itemHeight]="itemHeight"
        [variableHeight]="variableHeight"
        [viewportHeight]="viewportHeight"
        [overscan]="overscan">
        <ng-template #item let-row>
          <div class="vl-review">
            <strong>{{ row.label }}</strong>
            <span>{{ row.detail }}</span>
          </div>
        </ng-template>
      </ea-virtual-list>
      <button type="button" (click)="list.scrollToIndex(2500)">Go to review 2501</button>
      <button type="button" (click)="list.scrollToIndex(4999)">Go to the last review</button>

      <style>
        .vl-review {
          display: flex;
          flex-direction: column;
          padding: var(--space-2) var(--space-3);
          font-size: var(--font-size-sm);
          border-bottom: 1px solid var(--color-border-default);
        }
      </style>
    `,
  }),
};
