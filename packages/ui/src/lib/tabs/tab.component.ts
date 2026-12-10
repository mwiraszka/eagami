import {
  ChangeDetectionStrategy,
  Component,
  type OnInit,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';

import { uniqueId } from '../unique-id';
import { EA_TABS } from './tabs.token';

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
export class TabComponent implements OnInit {
  readonly group = inject(EA_TABS);

  readonly value = input.required<string>();
  readonly label = input.required<string>();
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
