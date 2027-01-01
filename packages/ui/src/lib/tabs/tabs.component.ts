import { NgComponentOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  type ElementRef,
  afterRenderEffect,
  computed,
  contentChildren,
  forwardRef,
  inject,
  input,
  model,
  output,
  signal,
  untracked,
  viewChild,
  viewChildren,
} from '@angular/core';

import { BadgeComponent } from '../badge/badge.component';
import { isRtl } from '../direction';
import { formatGroupedNumber } from '../i18n/format-number';
import { EagamiI18nService } from '../i18n/i18n.service';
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
 * (arrow keys, Home/End). A tab can carry an icon before its label and a count in
 * a badge after it. Tabs that do not fit scroll within the bar, which
 * keeps the active one in view and fades the edge that has more behind it. A
 * vertical bar scrolls once `ea-tabs` is given a height shorter than its tabs.
 */
@Component({
  selector: 'ea-tabs',
  templateUrl: './tabs.component.html',
  styleUrl: './tabs.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BadgeComponent, NgComponentOutlet],
  host: {
    '[attr.aria-label]': 'null',
    '[attr.aria-labelledby]': 'null',
  },
  providers: [{ provide: EA_TABS, useExisting: forwardRef(() => TabsComponent) }],
})
export class TabsComponent {
  private readonly i18n = inject(EagamiI18nService);

  // Also matches a nested ea-tabs' tabs, which belong to that group
  private readonly contentTabs = contentChildren(TabComponent, { descendants: true });
  protected readonly tabs = computed(() =>
    this.contentTabs().filter(tab => tab.group === this && tab.isReady()),
  );
  private readonly listEl = viewChild<ElementRef<HTMLElement>>('listEl');
  private readonly triggerEls = viewChildren<ElementRef<HTMLButtonElement>>('triggerEl');

  readonly variant = input<TabsVariant>('underline');
  readonly size = input<TabsSize>('md');
  /** Places the tab bar above the panel, or in a column beside it. */
  readonly orientation = input<TabsOrientation>('horizontal');
  /** Accessible name for the tablist, announced by screen readers. */
  readonly ariaLabel = input<string | undefined>(undefined, { alias: 'aria-label' });
  /** @deprecated Use `aria-label`, which wins when both are set. */
  readonly legacyAriaLabel = input<string | undefined>(undefined, { alias: 'ariaLabel' });
  /** Space-separated ids of the elements whose text names the tab list, such as a heading; wins over `aria-label`. */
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

  protected readonly resolvedAriaLabel = computed(
    () => this.ariaLabel() ?? this.legacyAriaLabel(),
  );

  // Ends of the bar with tabs scrolled out of view behind them
  protected readonly clippedStart = signal(false);
  protected readonly clippedEnd = signal(false);

  constructor() {
    // Observing the tabs as well as the bar catches a label or font change,
    // which moves tabs out of view without resizing the bar
    afterRenderEffect(onCleanup => {
      const list = this.listEl()?.nativeElement;
      const triggers = this.triggerEls();
      if (!list || typeof ResizeObserver === 'undefined') {
        return;
      }
      const observer = new ResizeObserver(() => this.revealSelectedTab());
      observer.observe(list);
      for (const trigger of triggers) {
        observer.observe(trigger.nativeElement);
      }
      onCleanup(() => observer.disconnect());
    });

    afterRenderEffect(() => {
      this.selectedTab();
      untracked(() => this.revealSelectedTab());
    });
  }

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

  protected countText(tab: TabComponent): string {
    const count = tab.count();
    return typeof count === 'number'
      ? formatGroupedNumber(count, this.i18n.locale(), this.i18n.messages().numberFormat)
      : (count ?? '');
  }

  protected updateClippedEnds(): void {
    const list = this.listEl()?.nativeElement;
    if (!list) {
      return;
    }
    const vertical = this.orientation() === 'vertical';
    const visible = vertical ? list.clientHeight : list.clientWidth;
    const total = vertical ? list.scrollHeight : list.scrollWidth;
    const scrolled = Math.abs(vertical ? list.scrollTop : list.scrollLeft);
    // The pixel of slack absorbs fractional layout rounding
    this.clippedStart.set(scrolled > 1);
    this.clippedEnd.set(total - visible - scrolled > 1);
  }

  // Scrolls the bar alone, where scrollIntoView would move the page too
  private revealSelectedTab(): void {
    const list = this.listEl()?.nativeElement;
    const tab =
      this.triggerEls()[this.tabs().findIndex(t => t.isActive())]?.nativeElement;
    if (!list || !tab) {
      return;
    }

    const vertical = this.orientation() === 'vertical';
    const rtl = !vertical && isRtl(list);
    const style = getComputedStyle(list);
    const margin =
      parseFloat(vertical ? style.scrollPaddingTop : style.scrollPaddingLeft) || 0;
    const visible = vertical ? list.clientHeight : list.clientWidth;
    const size = vertical ? tab.offsetHeight : tab.offsetWidth;
    // Distances run from the start of the bar, which is its right edge in RTL
    const fromLeft = rtl ? visible - tab.offsetLeft - size : tab.offsetLeft;
    const before = (vertical ? tab.offsetTop : fromLeft) - margin;
    const after = before + size + 2 * margin;
    const scrolled = Math.abs(vertical ? list.scrollTop : list.scrollLeft);

    let target = scrolled;
    if (before < scrolled) {
      target = Math.max(before, 0);
    } else if (after > scrolled + visible) {
      target = Math.min(before, after - visible);
    }

    if (target !== scrolled) {
      if (vertical) {
        list.scrollTop = target;
      } else {
        list.scrollLeft = rtl ? -target : target;
      }
    }
    this.updateClippedEnds();
  }
}
