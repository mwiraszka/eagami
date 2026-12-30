import type { Meta, StoryObj } from '@storybook/angular';

import { TableOfContentsComponent } from './table-of-contents.component';
import { TABLE_OF_CONTENTS_KNOBS } from './table-of-contents.component.knobs';

const text =
  'The first ferry leaves at eight and the crossing takes an hour, with gulls the whole way. '.repeat(
    5,
  );

const meta: Meta<TableOfContentsComponent> = {
  title: 'Components/Table of Contents',
  component: TableOfContentsComponent,
  tags: ['autodocs'],
  argTypes: TABLE_OF_CONTENTS_KNOBS.argTypes,
  args: TABLE_OF_CONTENTS_KNOBS.args,
  render: args => ({
    props: { ...args, text },
    template: `
      <div class="story-article">
        <article #article class="story-article__text" tabindex="0" role="region" aria-label="A weekend on the island">
          <h2>Getting there</h2>
          <p>{{ text }}</p>
          <h3>By ferry</h3>
          <p>{{ text }}</p>
          <h3>By bicycle</h3>
          <p>{{ text }}</p>
          <h2>What to see</h2>
          <p>{{ text }}</p>
          <h2>Where to eat</h2>
          <p>{{ text }}</p>
        </article>
        <ea-table-of-contents
          [target]="article"
          [heading]="heading"
          [size]="size"
          [minLevel]="minLevel"
          [maxLevel]="maxLevel"
          [offset]="offset"
          (activeChange)="activeChange($event)" />
      </div>
    `,
  }),
};

export default meta;
type Story = StoryObj<TableOfContentsComponent>;

export const Playground: Story = {};
