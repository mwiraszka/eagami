import type { Meta, StoryObj } from '@storybook/angular';

import { ButtonComponent } from '../button/button.component';
import { CardComponent } from '../card/card.component';
import { ContextMenuTriggerDirective } from '../context-menu/context-menu-trigger.directive';
import { MenuGroupComponent } from './menu-group.component';
import { MenuItemComponent } from './menu-item.component';
import { MenuSeparatorComponent } from './menu-separator.component';
import { MenuTriggerDirective } from './menu-trigger.directive';
import { MenuComponent } from './menu.component';
import { MENU_KNOBS } from './menu.component.knobs';

const meta: Meta<MenuComponent> = {
  title: 'Components/Menu',
  component: MenuComponent,
  tags: ['autodocs'],
  parameters: {
    docs: { story: { height: '20rem' } },
  },
  argTypes: { ...MENU_KNOBS.argTypes },
  args: MENU_KNOBS.args,
};

export default meta;
type Story = StoryObj<MenuComponent>;

export const Playground: Story = {
  render: args => ({
    props: args,
    moduleMetadata: {
      imports: [MenuComponent, MenuTriggerDirective, MenuItemComponent, ButtonComponent],
    },
    template: `
      <ea-button [eaMenuTrigger]="m" variant="secondary">Actions</ea-button>
      <ea-menu #m [placement]="placement" [size]="size" [disabled]="disabled">
        <ea-menu-item>Edit</ea-menu-item>
        <ea-menu-item>Duplicate</ea-menu-item>
        <ea-menu-item>Archive</ea-menu-item>
        <ea-menu-item variant="danger">Delete</ea-menu-item>
      </ea-menu>
    `,
  }),
};

/**
 * `[eaContextMenuTrigger]` opens the menu as the card's context menu: at the pointer
 * on a right-click or long press, or below the focused button on Shift+F10. Focus
 * returns to where it was when the menu closes.
 */
export const ContextMenu: Story = {
  render: args => ({
    props: args,
    moduleMetadata: {
      imports: [
        MenuComponent,
        MenuItemComponent,
        ButtonComponent,
        CardComponent,
        ContextMenuTriggerDirective,
      ],
    },
    template: `
      <ea-card [eaContextMenuTrigger]="m">
        <p>Right-click this card, or tab to its button and press Shift+F10.</p>
        <ea-button variant="secondary">Focus me</ea-button>
      </ea-card>
      <ea-menu #m [placement]="placement" [size]="size" [disabled]="disabled">
        <ea-menu-item>Edit</ea-menu-item>
        <ea-menu-item>Duplicate</ea-menu-item>
        <ea-menu-item>Archive</ea-menu-item>
        <ea-menu-item variant="danger">Delete</ea-menu-item>
      </ea-menu>
    `,
  }),
};

/**
 * `ea-menu-separator` splits the items into sets, and `ea-menu-group` gathers them
 * under a label that also names the group for screen readers. `checkbox` items
 * turn an option on or off, and `radio` items pick one value of their group. Space
 * changes a checkable item without closing the menu; a click or Enter closes it.
 */
export const GroupsAndCheckableItems: Story = {
  render: args => ({
    props: { ...args, showGrid: true, showRulers: false, sortBy: 'name' },
    moduleMetadata: {
      imports: [
        MenuComponent,
        MenuTriggerDirective,
        MenuGroupComponent,
        MenuItemComponent,
        MenuSeparatorComponent,
        ButtonComponent,
      ],
    },
    template: `
      <ea-button [eaMenuTrigger]="m" variant="secondary">View</ea-button>
      <ea-menu #m [placement]="placement" [size]="size" [disabled]="disabled">
        <ea-menu-item>Refresh</ea-menu-item>
        <ea-menu-separator />
        <ea-menu-group label="Show">
          <ea-menu-item type="checkbox" [(checked)]="showGrid">Grid</ea-menu-item>
          <ea-menu-item type="checkbox" [(checked)]="showRulers">Rulers</ea-menu-item>
        </ea-menu-group>
        <ea-menu-separator />
        <ea-menu-group label="Sort by" [(value)]="sortBy">
          <ea-menu-item type="radio" value="name">Name</ea-menu-item>
          <ea-menu-item type="radio" value="date">Date modified</ea-menu-item>
          <ea-menu-item type="radio" value="size">Size</ea-menu-item>
        </ea-menu-group>
        <ea-menu-separator />
        <ea-menu-item variant="danger">Clear history</ea-menu-item>
      </ea-menu>
    `,
  }),
};

export const Submenus: Story = {
  render: () => ({
    moduleMetadata: {
      imports: [ButtonComponent, MenuComponent, MenuItemComponent, MenuTriggerDirective],
    },
    template: `
      <ea-button [eaMenuTrigger]="menu">Recipe</ea-button>
      <ea-menu #menu>
        <ea-menu-item>Print</ea-menu-item>
        <ea-menu-item [submenu]="share">Share</ea-menu-item>
        <ea-menu-item>Delete</ea-menu-item>
      </ea-menu>
      <ea-menu #share aria-label="Share">
        <ea-menu-item>Copy link</ea-menu-item>
        <ea-menu-item [submenu]="book">Add to cookbook</ea-menu-item>
      </ea-menu>
      <ea-menu #book aria-label="Cookbooks">
        <ea-menu-item>Weeknights</ea-menu-item>
        <ea-menu-item>Baking</ea-menu-item>
      </ea-menu>
    `,
  }),
};
