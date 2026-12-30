import type { Meta, StoryObj } from '@storybook/angular';

import { SplitterPaneComponent } from './splitter-pane.component';
import { SplitterComponent } from './splitter.component';
import { SPLITTER_KNOBS } from './splitter.component.knobs';

const meta: Meta<SplitterComponent> = {
  title: 'Components/Splitter',
  component: SplitterComponent,
  tags: ['autodocs'],
  argTypes: { ...SPLITTER_KNOBS.argTypes, changed: { action: 'changed' } },
  args: SPLITTER_KNOBS.args,
  render: args => ({
    props: { ...args, paneSizes: [25, 35, 40] },
    moduleMetadata: { imports: [SplitterPaneComponent] },
    template: `
      <div class="story-splitter">
        <ea-splitter
          [orientation]="orientation"
          [disabled]="disabled"
          [(paneSizes)]="paneSizes"
          (changed)="changed($event)">
          <ea-splitter-pane label="Folders" [collapsible]="true" [minSize]="15">
            <p>Inbox</p>
            <p>Drafts</p>
            <p>Sent</p>
          </ea-splitter-pane>
          <ea-splitter-pane label="Messages" [minSize]="20">
            <p>Picnic on Sunday</p>
            <p>Your library book is ready</p>
          </ea-splitter-pane>
          <ea-splitter-pane label="Message" [minSize]="20">
            <p>Shall we meet by the lake at noon? I will bring the bread and cheese.</p>
          </ea-splitter-pane>
        </ea-splitter>
      </div>
    `,
  }),
};

export default meta;
type Story = StoryObj<SplitterComponent>;

export const Playground: Story = {};

export const Vertical: Story = { args: { orientation: 'vertical' } };
