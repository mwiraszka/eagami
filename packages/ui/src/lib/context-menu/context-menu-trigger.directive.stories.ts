import type { Meta, StoryObj } from '@storybook/angular';

import { ButtonComponent } from '../button/button.component';
import { CardComponent } from '../card/card.component';
import { MenuItemComponent } from '../menu/menu-item.component';
import { MenuComponent } from '../menu/menu.component';
import { ContextMenuTriggerDirective } from './context-menu-trigger.directive';

const meta: Meta<ContextMenuTriggerDirective> = {
  title: 'Components/Context Menu Trigger',
  component: ContextMenuTriggerDirective,
  tags: ['autodocs'],
  parameters: {
    docs: { story: { height: '20rem' } },
  },
  argTypes: {
    target: { control: false },
    contextMenuData: { control: false },
    contextMenuPosition: { control: 'select', options: ['pointer', 'anchor'] },
  },
  args: { contextMenuPosition: 'pointer' },
};

export default meta;
type Story = StoryObj<ContextMenuTriggerDirective>;

export const Playground: Story = {
  render: args => ({
    props: args,
    moduleMetadata: {
      imports: [
        ButtonComponent,
        CardComponent,
        ContextMenuTriggerDirective,
        MenuComponent,
        MenuItemComponent,
      ],
    },
    template: `
      <ea-card [eaContextMenuTrigger]="m" [contextMenuPosition]="contextMenuPosition">
        <p>Right-click or long-press this card, or tab to its button and press Shift+F10.</p>
        <ea-button variant="secondary">Focus me</ea-button>
      </ea-card>
      <ea-menu #m>
        <ea-menu-item>Edit</ea-menu-item>
        <ea-menu-item>Duplicate</ea-menu-item>
        <ea-menu-item>Archive</ea-menu-item>
        <ea-menu-item variant="danger">Delete</ea-menu-item>
      </ea-menu>
    `,
  }),
};

/** `anchor` opens the menu at its own placement against the host, wherever the request came from. */
export const AtAnchor: Story = {
  ...Playground,
  args: { contextMenuPosition: 'anchor' },
};

/**
 * One menu serves every host: each passes its own `contextMenuData`, and the menu's
 * `triggerData()` reads back the data of whichever host opened it.
 */
export const SharedMenu: Story = {
  render: args => ({
    props: { ...args, files: ['report.pdf', 'budget.xlsx', 'notes.txt'] },
    moduleMetadata: {
      imports: [
        ButtonComponent,
        ContextMenuTriggerDirective,
        MenuComponent,
        MenuItemComponent,
      ],
    },
    template: `
      <div class="sb-context-menu-files">
        @for (file of files; track file) {
          <ea-button
            variant="secondary"
            [eaContextMenuTrigger]="actions"
            [contextMenuPosition]="contextMenuPosition"
            [contextMenuData]="file">
            {{ file }}
          </ea-button>
        }
      </div>
      <ea-menu #actions>
        <ea-menu-item>Rename {{ actions.triggerData() }}</ea-menu-item>
        <ea-menu-item>Download {{ actions.triggerData() }}</ea-menu-item>
        <ea-menu-item variant="danger">Delete {{ actions.triggerData() }}</ea-menu-item>
      </ea-menu>
    `,
    styles: [
      `
        .sb-context-menu-files {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
      `,
    ],
  }),
};

/** With no target, the directive stands aside and the browser shows its own menu. */
export const NoTarget: Story = {
  render: args => ({
    props: args,
    moduleMetadata: {
      imports: [CardComponent, ContextMenuTriggerDirective],
    },
    template: `
      <ea-card [eaContextMenuTrigger]="null" [contextMenuPosition]="contextMenuPosition">
        <p>Right-click this card to get the browser's own menu.</p>
      </ea-card>
    `,
  }),
};
