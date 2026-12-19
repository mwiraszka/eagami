import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';

/**
 * Gathers related items in an `ea-menu` under a visible label, which also names
 * the group for screen readers. Of the `radio` items inside, the one whose value
 * matches `value` is checked, and picking another changes it.
 */
@Component({
  selector: 'ea-menu-group',
  templateUrl: './menu-group.component.html',
  styleUrl: './menu-group.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MenuGroupComponent {
  /** Heading shown above the group's items, and its accessible name. */
  readonly label = input<string>('');
  /** Value of the checked `radio` item, two-way bindable via `[(value)]`. */
  readonly value = model<string | null>(null);
}
