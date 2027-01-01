import {
  ChangeDetectionStrategy,
  Component,
  type OnInit,
  type Type,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';

import { uniqueId } from '../unique-id';
import { EA_TABS } from './tabs.token';

/**
 * Single tab within an `ea-tabs` group. Exposes its `value`, `label`, `icon` and
 * `count` to the parent's tab bar and shows its projected content when active.
 */
@Component({
  selector: 'ea-tab',
  host: {
    '[style.display]': 'isActive() ? null : "none"',
    '[class.ea-tab--vertical]': 'vertical()',
  },
  styles: `
    :host(.ea-tab--vertical) {
      flex: 1;
      min-width: 0;
    }
  `,
  template: `
    @if (isActive()) {
      <div
        class="ea-tab__panel"
        role="tabpanel"
        [id]="id() + '-panel'"
        [attr.aria-labelledby]="id() + '-tab'"
        tabindex="0">
        <ng-content />
      </div>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TabComponent implements OnInit {
  readonly group = inject(EA_TABS);

  readonly value = input.required<string>();
  readonly label = input.required<string>();
  /** Optional icon component rendered before the label in the tab button. */
  readonly icon = input<Type<unknown> | undefined>(undefined);
  /**
   * Count shown in a badge after the label and read out as part of the tab's
   * name. A number is grouped for the active locale, and text such as `99+` is
   * shown as given.
   */
  readonly count = input<string | number | null | undefined>(undefined);
  readonly disabled = input<boolean>(false);
  readonly id = input<string>(uniqueId('ea-tab'));

  readonly isActive = computed(() => this.group.selectedTab() === this.value());
  protected readonly vertical = computed(() => this.group.orientation() === 'vertical');

  // The group's content query holds a tab from creation, before its inputs are bound
  private readonly ready = signal(false);

  ngOnInit(): void {
    this.ready.set(true);
  }

  isReady(): boolean {
    return this.ready();
  }
}
