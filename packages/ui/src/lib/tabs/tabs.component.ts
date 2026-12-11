import {
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChildren,
  forwardRef,
  input,
  model,
  output,
} from '@angular/core';

import { isRtl } from '../direction';
import { type EaSize } from '../sizes';
import { TabComponent } from './tab.component';
import { EA_TABS } from './tabs.token';

/** Visual style of the tab bar. */
export type TabsVariant = 'underline' | 'filled';
/** Visual size of the tabs. */
export type TabsSize = EaSize;
/** Whether the tab bar runs along the top of the panel or down its side. */
export type TabsOrientation = 'horizontal' | 'vertical';

/**
 * Tab bar paired with content panels. Child `ea-tab` components appear in the
 * tab bar in document order and the active panel is shown based on the
 * `activeTab` two-way binding. Supports keyboard navigation
 * (arrow keys, Home/End).
 */
@Component({
  selector: 'ea-tabs',
  templateUrl: './tabs.component.html',
  styleUrl: './tabs.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[attr.aria-labelledby]': 'null',
  },
  providers: [{ provide: EA_TABS, useExisting: forwardRef(() => TabsComponent) }],
})
export class TabsComponent {
  // Also matches a nested ea-tabs' tabs, which belong to that group
  private readonly contentTabs = contentChildren(TabComponent, { descendants: true });
  protected readonly tabs = computed(() =>
    this.contentTabs().filter(tab => tab.group === this && tab.isReady()),
  );

  readonly variant = input<TabsVariant>('underline');
  readonly size = input<TabsSize>('md');
  /** Places the tab bar above the panel, or in a column beside it. */
  readonly orientation = input<TabsOrientation>('horizontal');
  /** Accessible name for the tablist, announced by screen readers. */
  readonly ariaLabel = input<string | undefined>(undefined);
  /** Space-separated ids of the elements whose text names the tab list, such as a heading; wins over `ariaLabel`. */
  readonly ariaLabelledby = input<string | undefined>(undefined, {
    alias: 'aria-labelledby',
  });

  readonly activeTab = model<string>('');

  readonly selectedTab = computed(() => {
    const tabs = this.tabs();
    const active = this.activeTab();
    if (tabs.some(t => t.value() === active)) {
      return active;
    }
    return tabs.find(t => !t.disabled())?.value();
  });

  /** Fires with the value of the newly active tab. */
  readonly changed = output<string>();

  /** Programmatically activates the tab with the given value. */
  selectTab(value: string): void {
    this.activeTab.set(value);
    this.changed.emit(value);
  }

  handleKeydown(event: KeyboardEvent): void {
    const tabList = this.tabs().filter(t => !t.disabled());
    const currentIndex = tabList.findIndex(t => t.value() === this.selectedTab());
    let forwardKey = 'ArrowDown';
    let backwardKey = 'ArrowUp';
    if (this.orientation() === 'horizontal') {
      const rtl = isRtl(event.currentTarget as Element);
      forwardKey = rtl ? 'ArrowLeft' : 'ArrowRight';
      backwardKey = rtl ? 'ArrowRight' : 'ArrowLeft';
    }
    let nextIndex = -1;

    if (event.key === forwardKey) {
      event.preventDefault();
      nextIndex = currentIndex < tabList.length - 1 ? currentIndex + 1 : 0;
    } else if (event.key === backwardKey) {
      event.preventDefault();
      nextIndex = currentIndex > 0 ? currentIndex - 1 : tabList.length - 1;
    } else if (event.key === 'Home') {
      event.preventDefault();
      nextIndex = 0;
    } else if (event.key === 'End') {
      event.preventDefault();
      nextIndex = tabList.length - 1;
    }

    if (nextIndex >= 0) {
      const tab = tabList[nextIndex];
      this.selectTab(tab.value());
      const buttons = (
        event.currentTarget as HTMLElement
      ).querySelectorAll<HTMLButtonElement>('[role="tab"]:not([disabled])');
      buttons[nextIndex]?.focus();
    }
  }
}
