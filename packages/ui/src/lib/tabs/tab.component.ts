import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
} from '@angular/core';

import { uniqueId } from '../unique-id';
import { TabsComponent } from './tabs.component';

/**
 * Single tab within an `ea-tabs` group. Exposes its `value` and `label` to the
 * parent's tab bar and shows its projected content when active.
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
export class TabComponent {
  readonly group = inject(TabsComponent);

  readonly value = input.required<string>();
  readonly label = input.required<string>();
  readonly disabled = input<boolean>(false);
  readonly id = input<string>(uniqueId('ea-tab'));

  readonly isActive = computed(() => this.group.selectedTab() === this.value());
  protected readonly vertical = computed(() => this.group.orientation() === 'vertical');
}
