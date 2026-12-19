import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  model,
  output,
} from '@angular/core';

import { CheckIconComponent } from '../icons/check.component';
import { uniqueId } from '../unique-id';
import { MenuGroupComponent } from './menu-group.component';
import { MenuComponent } from './menu.component';

/** Visual style of a menu item; `danger` for destructive actions. */
export type MenuItemVariant = 'default' | 'danger';

/**
 * What a menu item does: `action` runs a command, `checkbox` turns an option on
 * or off, and `radio` picks one option of its `ea-menu-group`.
 */
export type MenuItemType = 'action' | 'checkbox' | 'radio';

const ROLES: Readonly<Record<MenuItemType, string>> = {
  action: 'menuitem',
  checkbox: 'menuitemcheckbox',
  radio: 'menuitemradio',
};

/**
 * Selectable row inside an `ea-menu`. Supports leading icons via the `icon`
 * content slot, a disabled state, and a `danger` variant for destructive
 * actions. A `checkbox` or `radio` item shows a mark while checked. Inherits its
 * size from the parent menu, and activating an item closes that menu, except
 * that Space toggles a `checkbox` or `radio` item and leaves the menu open.
 */
@Component({
  selector: 'ea-menu-item',
  templateUrl: './menu-item.component.html',
  styleUrl: './menu-item.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CheckIconComponent],
})
export class MenuItemComponent {
  private readonly menu = inject(MenuComponent, { optional: true });
  private readonly group = inject(MenuGroupComponent, { optional: true });

  protected readonly itemId = uniqueId('ea-menu-item');
  protected readonly tabIndex = computed(() =>
    this.menu?.activeItemId() === this.itemId ? 0 : -1,
  );

  readonly disabled = input<boolean>(false);
  readonly variant = input<MenuItemVariant>('default');
  /** Whether the item runs a command, turns an option on or off, or picks one of a group. */
  readonly type = input<MenuItemType>('action');
  /** Whether a `checkbox` item is on, two-way bindable via `[(checked)]`. */
  readonly checked = model<boolean>(false);
  /** The value a `radio` item gives its `ea-menu-group` when picked. */
  readonly value = input<string>('');

  /** Fires when the item is activated; the parent menu closes immediately afterwards. */
  readonly clicked = output<MouseEvent>();

  protected readonly role = computed(() => ROLES[this.type()]);
  protected readonly isChecked = computed(() => {
    switch (this.type()) {
      case 'checkbox':
        return this.checked();
      case 'radio':
        return this.group !== null && this.group.value() === this.value();
      default:
        return false;
    }
  });

  handleClick(event: MouseEvent): void {
    if (this.disabled()) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    this.toggle();
    this.clicked.emit(event);
    this.menu?.close(true);
  }

  // Space on a checkable item changes it in place, as the WAI-ARIA menu pattern
  // allows, unless it extends a typeahead query
  protected handleKeydown(event: KeyboardEvent): void {
    if (
      event.key !== ' ' ||
      this.type() === 'action' ||
      this.menu?.isTypeaheadKey(event)
    ) {
      return;
    }
    event.preventDefault();
    if (!event.repeat) {
      this.toggle();
    }
  }

  private toggle(): void {
    switch (this.type()) {
      case 'checkbox':
        this.checked.update(checked => !checked);
        break;
      case 'radio':
        this.group?.value.set(this.value());
        break;
    }
  }
}
