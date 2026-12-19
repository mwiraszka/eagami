import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  type ElementRef,
  Injector,
  afterNextRender,
  computed,
  effect,
  inject,
  input,
  model,
  output,
  signal,
  viewChild,
} from '@angular/core';

import { resolveAriaTarget } from '../aria-target';
import { EagamiI18nService } from '../i18n/i18n.service';
import { focusOnReveal } from '../popover/focus-on-reveal';
import { type PopoverAnchorPoint } from '../popover/popover-positioning';
import { PopoverComponent } from '../popover/popover.component';
import { type EaSize } from '../sizes';
import { Typeahead } from '../typeahead';
import { uniqueId } from '../unique-id';

/** Placement of the menu list relative to its trigger. */
export type MenuPlacement = 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end';

/** Visual size of the menu, shared by all of its items. */
export type MenuSize = EaSize;

const ITEM_SELECTOR = ['menuitem', 'menuitemcheckbox', 'menuitemradio']
  .map(role => `[role="${role}"]:not([disabled])`)
  .join(', ');

/**
 * Popup action menu attached to any focusable element via the
 * `[eaMenuTrigger]` directive. Holds `ea-menu-item`s, which can be actions,
 * checkboxes or radios, split up by `ea-menu-separator` and gathered into
 * labelled `ea-menu-group`s. Supports keyboard navigation (arrow keys,
 * Home/End, typeahead on item labels), closes on outside click or Escape, and
 * restores focus to the trigger on close. Positioning, dismissal, and SSR-safe
 * scroll handling are provided by `<ea-popover>`.
 */
@Component({
  selector: 'ea-menu',
  imports: [PopoverComponent],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[attr.aria-label]': 'null',
    '(document:keydown)': 'onKeydown($event)',
    '(document:keydown.escape)': 'onEscape($event)',
  },
})
export class MenuComponent {
  private readonly document = inject(DOCUMENT);
  private readonly injector = inject(Injector);
  private readonly i18n = inject(EagamiI18nService);
  private readonly listEl = viewChild<ElementRef<HTMLElement>>('listEl');
  private readonly popover = viewChild(PopoverComponent);
  private readonly focusFirstItemOnReveal = focusOnReveal(
    () => this.open(),
    () => this.popover(),
    () => this.focusFirstItem(),
  );
  private readonly typeahead = new Typeahead();

  readonly placement = input<MenuPlacement>('bottom-start');
  /** Visual size of the menu; every item inherits it. */
  readonly size = input<MenuSize>('md');
  /** Max height of the scrollable list as a CSS length; tall menus scroll past it. */
  readonly maxHeight = input<string>('20rem');
  readonly disabled = input<boolean>(false);
  readonly ariaLabel = input<string | undefined>(undefined, {
    alias: 'aria-label',
  });
  readonly id = input<string>(uniqueId('ea-menu'));

  /** Accessible label for the menu, falling back to the active locale. */
  readonly resolvedAriaLabel = computed(
    () => this.ariaLabel() ?? this.i18n.messages().menu.label,
  );

  readonly open = model<boolean>(false);
  /** Fires when the menu opens. */
  readonly opened = output<void>();
  /** Fires when the menu closes. */
  readonly closed = output<void>();

  /** Trigger element currently anchoring the menu. Signal-typed so `<ea-popover>` reacts when it changes. */
  protected readonly triggerEl = signal<HTMLElement | undefined>(undefined);

  // Set while the menu is open as a context menu, at the point it was requested at if any
  protected readonly asContextMenu = signal(false);
  protected readonly anchorPoint = signal<PopoverAnchorPoint | null>(null);

  private readonly openedWith = signal<unknown>(undefined);
  /**
   * The `contextMenuData` of the `[eaContextMenuTrigger]` host that last opened the
   * menu, so one menu can act on whichever of many hosts it was opened from. Kept
   * after the menu closes, and cleared when a trigger button opens it instead.
   */
  readonly triggerData = this.openedWith.asReadonly();

  // Read by each item's [attr.tabindex] binding so the roving state survives re-renders
  readonly activeItemId = signal<string | null>(null);

  constructor() {
    // Consumers can open via the [(open)] model without openAt(), so the roving
    // tab stop must be assigned whenever the menu opens, not only on openAt()
    effect(() => {
      if (!this.open()) {
        this.typeahead.reset();
        this.activeItemId.set(null);
        this.asContextMenu.set(false);
        this.anchorPoint.set(null);
        return;
      }
      afterNextRender(
        () => {
          if (this.open() && !this.activeItemId()) {
            const first = this.getEnabledItems()[0];
            if (first) {
              this.activeItemId.set(first.id);
            }
          }
        },
        { injector: this.injector },
      );
    });
  }

  /** Toggles the menu open state, anchoring it to the given trigger element. */
  toggleAt(triggerEl: HTMLElement): void {
    if (this.disabled()) {
      return;
    }
    if (this.open()) {
      this.close();
    } else {
      this.openAt(triggerEl);
    }
  }

  /** Opens the menu anchored to the given trigger element and focuses the first item. */
  openAt(triggerEl: HTMLElement): void {
    if (this.disabled()) {
      return;
    }
    this.asContextMenu.set(false);
    this.anchorPoint.set(null);
    this.openedWith.set(undefined);
    this.show(triggerEl);
  }

  /**
   * Opens the menu as the context menu of `anchorEl`: at `point` when given (a
   * pointer position, in viewport coordinates), else at its placement against the
   * anchor. Focuses the first item, closes on any click or context-menu request
   * outside the menu, and hands focus back to wherever it was on close. `data`
   * becomes `triggerData()`.
   */
  openAsContextMenu(
    anchorEl: HTMLElement,
    point: PopoverAnchorPoint | null = null,
    data: unknown = undefined,
  ): void {
    if (this.disabled()) {
      return;
    }
    this.asContextMenu.set(true);
    this.anchorPoint.set(point);
    this.openedWith.set(data);
    this.show(anchorEl);
  }

  private show(triggerEl: HTMLElement): void {
    this.triggerEl.set(triggerEl);
    this.open.set(true);
    this.opened.emit();
    this.focusFirstItemOnReveal();
  }

  /**
   * Closes the menu if it is open. Pass `restoreFocus: true` to return focus
   * to the trigger element (used when closing via Escape or item activation;
   * not used on outside click, where the user has chosen a new focus target).
   */
  close(restoreFocus = false): void {
    if (!this.open()) {
      return;
    }
    // A context menu's popover hands focus back to wherever it was before opening
    const focusTrigger = restoreFocus && !this.asContextMenu();
    this.open.set(false);
    this.closed.emit();
    const trigger = this.triggerEl();
    if (focusTrigger && trigger) {
      // A component trigger such as <ea-button> takes focus on the control inside it
      resolveAriaTarget(trigger).focus({ preventScroll: true });
    }
  }

  /** Called by `<ea-popover>` when the user clicks outside the menu. */
  onPopoverCloseRequested(): void {
    this.close();
  }

  // Lets an item leave a key that extends the typeahead query to the menu
  isTypeaheadKey(event: KeyboardEvent): boolean {
    return this.typeahead.accepts(event);
  }

  // Separators and group labels are not items, so arrow keys and typeahead pass them by
  private getEnabledItems(): HTMLButtonElement[] {
    const list = this.listEl()?.nativeElement;
    if (!list) {
      return [];
    }
    return Array.from(list.querySelectorAll<HTMLButtonElement>(ITEM_SELECTOR));
  }

  /**
   * `preventScroll: true` is critical here. The menu list is `position: fixed`
   * but its DOM ancestor is whatever element hosts the menu (often a sticky
   * header). When `.focus()` is called without `preventScroll`, Chromium uses
   * the focused element's DOM-tree position (inside the sticky ancestor) rather
   * than its rendered fixed position to decide whether to scroll, which on a
   * scrolled page nudges the document up by a few pixels per open, until the
   * trigger reaches the top edge. The same guard applies to keyboard navigation
   * and restoring focus on close.
   */
  private focusFirstItem(): void {
    this.focusItem(this.getEnabledItems()[0]);
  }

  private focusItem(item: HTMLButtonElement | undefined): void {
    if (!item) {
      return;
    }
    this.activeItemId.set(item.id);
    item.focus({ preventScroll: true });
  }

  onKeydown(event: KeyboardEvent): void {
    if (!this.open()) {
      return;
    }
    const list = this.listEl()?.nativeElement;
    const active = this.document.activeElement as HTMLElement | null;
    if (!list || !active || !list.contains(active)) {
      return;
    }
    if (event.key === 'Tab') {
      // Focusing the trigger first makes Tab continue from it, not the portaled list.
      // A context menu's popover returns focus too late for the Tab, so it stays open.
      if (!this.asContextMenu()) {
        this.close(true);
      }
      return;
    }
    const items = this.getEnabledItems();
    if (items.length === 0) {
      return;
    }

    const current = items.indexOf(active as HTMLButtonElement);
    let next = -1;

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        next = current < items.length - 1 ? current + 1 : 0;
        break;
      case 'ArrowUp':
        event.preventDefault();
        next = current > 0 ? current - 1 : items.length - 1;
        break;
      case 'Home':
        event.preventDefault();
        next = 0;
        break;
      case 'End':
        event.preventDefault();
        next = items.length - 1;
        break;
      default:
        if (this.typeahead.accepts(event)) {
          event.preventDefault();
          const labels = items.map(
            item => item.querySelector('.ea-menu-item__label')?.textContent?.trim() ?? '',
          );
          next = this.typeahead.match(event.key, labels, current);
        }
        break;
    }

    if (next >= 0) {
      this.focusItem(items[next]);
    }
  }

  onEscape(event: Event): void {
    if (!this.open()) {
      return;
    }
    // Consume the key, or a native modal hosting this menu reads the same
    // Escape as its own close request and both shut at once
    event.preventDefault();
    this.close(true);
  }
}
