import { Component, signal, viewChild } from '@angular/core';
import { type ComponentFixture, TestBed } from '@angular/core/testing';

import { ButtonComponent } from '../button/button.component';
import { MenuGroupComponent } from './menu-group.component';
import { MenuItemComponent } from './menu-item.component';
import { MenuSeparatorComponent } from './menu-separator.component';
import { MenuTriggerDirective } from './menu-trigger.directive';
import { MenuComponent, type MenuPlacement } from './menu.component';

@Component({
  selector: 'ea-test-host',
  imports: [MenuComponent, MenuTriggerDirective, MenuItemComponent],
  template: `
    <button [eaMenuTrigger]="menu">Open</button>
    <ea-menu
      #menu
      [(open)]="isOpen"
      [placement]="placement()"
      [disabled]="disabled()">
      <ea-menu-item (clicked)="onEdit()">Edit</ea-menu-item>
      <ea-menu-item [disabled]="itemDisabled()">Archive</ea-menu-item>
      <ea-menu-item
        variant="danger"
        (clicked)="onDelete()">
        Delete
      </ea-menu-item>
    </ea-menu>
  `,
})
class TestHostComponent {
  readonly menu = viewChild.required(MenuComponent);
  isOpen = signal(false);
  placement = signal<MenuPlacement>('bottom-start');
  disabled = signal(false);
  itemDisabled = signal(false);
  editCount = 0;
  deleteCount = 0;

  onEdit(): void {
    this.editCount++;
  }

  onDelete(): void {
    this.deleteCount++;
  }
}

@Component({
  selector: 'ea-typeahead-test-host',
  imports: [MenuComponent, MenuTriggerDirective, MenuItemComponent],
  template: `
    <button [eaMenuTrigger]="menu">File</button>
    <ea-menu #menu>
      <ea-menu-item>New</ea-menu-item>
      <ea-menu-item>Save</ea-menu-item>
      <ea-menu-item>Save as</ea-menu-item>
      <ea-menu-item [disabled]="true">Share</ea-menu-item>
      <ea-menu-item>Settings</ea-menu-item>
    </ea-menu>
  `,
})
class TypeaheadHostComponent {}

@Component({
  selector: 'ea-checkable-test-host',
  imports: [
    MenuComponent,
    MenuTriggerDirective,
    MenuItemComponent,
    MenuGroupComponent,
    MenuSeparatorComponent,
  ],
  template: `
    <button [eaMenuTrigger]="menu">View</button>
    <ea-menu
      #menu
      [(open)]="isOpen">
      <ea-menu-item>Refresh</ea-menu-item>
      <ea-menu-separator />
      <ea-menu-group label="Show">
        <ea-menu-item
          type="checkbox"
          [(checked)]="showGrid">
          Grid
        </ea-menu-item>
        <ea-menu-item
          type="checkbox"
          [disabled]="rulersDisabled()"
          [(checked)]="showRulers">
          Rulers
        </ea-menu-item>
      </ea-menu-group>
      <ea-menu-separator />
      <ea-menu-group
        label="Sort by"
        [(value)]="sortBy">
        <ea-menu-item
          type="radio"
          value="name">
          Name
        </ea-menu-item>
        <ea-menu-item
          type="radio"
          value="date">
          Date
        </ea-menu-item>
        <ea-menu-item
          type="radio"
          value="size">
          Size
        </ea-menu-item>
      </ea-menu-group>
    </ea-menu>
  `,
})
class CheckableHostComponent {
  readonly isOpen = signal(false);
  readonly showGrid = signal(true);
  readonly showRulers = signal(false);
  readonly rulersDisabled = signal(false);
  readonly sortBy = signal<string | null>('name');
}

describe('MenuComponent', () => {
  let fixture: ComponentFixture<TestHostComponent>;
  let host: TestHostComponent;

  function getTrigger(): HTMLButtonElement {
    return fixture.nativeElement.querySelector('button');
  }

  function getList(): HTMLElement | null {
    // List lives in the popover surface, which renders unconditionally and hides via
    // `display: none`; treat a hidden one as "no list".
    const surface = document.body.querySelector<HTMLElement>('.ea-popover__surface');
    if (!surface || surface.style.display === 'none') {
      return null;
    }
    return surface.querySelector<HTMLElement>('.ea-menu__list');
  }

  function getItems(): HTMLButtonElement[] {
    const surface = document.body.querySelector<HTMLElement>('.ea-popover__surface');
    if (!surface || surface.style.display === 'none') {
      return [];
    }
    return Array.from(surface.querySelectorAll('.ea-menu-item'));
  }

  // The popover reveals its surface on the frame after opening, and focus follows it in
  async function revealSurface(): Promise<void> {
    await new Promise<void>(resolve => requestAnimationFrame(() => resolve()));
    fixture.detectChanges();
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TestHostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    // Destroy tears down the teleported surface; sweep any that survived so the next test starts clean
    fixture.destroy();
    document.querySelectorAll('.ea-popover__surface').forEach(node => node.remove());
  });

  describe('Rendering', () => {
    it('renders the trigger', () => {
      expect(getTrigger()).toBeTruthy();
    });

    it('exposes aria-haspopup on the trigger', () => {
      expect(getTrigger().getAttribute('aria-haspopup')).toBe('menu');
    });

    it('tracks the open state on the trigger via aria-expanded', () => {
      expect(getTrigger().getAttribute('aria-expanded')).toBe('false');

      host.isOpen.set(true);
      fixture.detectChanges();

      expect(getTrigger().getAttribute('aria-expanded')).toBe('true');
    });

    it('does not render the menu list when closed', () => {
      expect(getList()).toBeNull();
    });

    it('renders the menu list when open', () => {
      host.isOpen.set(true);
      fixture.detectChanges();

      expect(getList()).toBeTruthy();
    });

    it('renders all menu items when open', () => {
      host.isOpen.set(true);
      fixture.detectChanges();

      expect(getItems().length).toBe(3);
    });

    it('forwards the default placement to the popover surface', () => {
      host.isOpen.set(true);
      fixture.detectChanges();

      const surface = document.body.querySelector('.ea-popover__surface');

      expect(surface?.classList).toContain('ea-popover__surface--bottom-start');
    });

    it('forwards the placement input to the popover surface', () => {
      host.isOpen.set(true);
      host.placement.set('bottom-end');
      fixture.detectChanges();

      const surface = document.body.querySelector('.ea-popover__surface');

      expect(surface?.classList).toContain('ea-popover__surface--bottom-end');
    });
  });

  describe('Opening and closing', () => {
    it('opens when trigger is clicked', () => {
      getTrigger().click();
      fixture.detectChanges();

      expect(host.isOpen()).toBe(true);
    });

    it('closes when trigger is clicked again', () => {
      getTrigger().click();
      fixture.detectChanges();

      getTrigger().click();
      fixture.detectChanges();

      expect(host.isOpen()).toBe(false);
    });

    it('does not open when disabled', () => {
      host.disabled.set(true);
      fixture.detectChanges();

      getTrigger().click();
      fixture.detectChanges();

      expect(host.isOpen()).toBe(false);
    });

    it('opens on ArrowDown from trigger', () => {
      const event = new KeyboardEvent('keydown', { key: 'ArrowDown' });
      getTrigger().dispatchEvent(event);
      fixture.detectChanges();

      expect(host.isOpen()).toBe(true);
    });

    it('opens on Enter from trigger', () => {
      const event = new KeyboardEvent('keydown', { key: 'Enter' });
      getTrigger().dispatchEvent(event);
      fixture.detectChanges();

      expect(host.isOpen()).toBe(true);
    });

    it('closes on Escape keydown from trigger', () => {
      host.isOpen.set(true);
      fixture.detectChanges();

      const event = new KeyboardEvent('keydown', { key: 'Escape' });
      getTrigger().dispatchEvent(event);
      fixture.detectChanges();

      expect(host.isOpen()).toBe(false);
    });

    it('consumes the Escape it handles, so a host modal keeps its own open', () => {
      host.isOpen.set(true);
      fixture.detectChanges();

      const event = new KeyboardEvent('keydown', {
        key: 'Escape',
        cancelable: true,
      });
      document.dispatchEvent(event);
      fixture.detectChanges();

      expect(host.isOpen()).toBe(false);
      expect(event.defaultPrevented).toBe(true);
    });

    it('leaves an Escape untouched while closed', () => {
      const event = new KeyboardEvent('keydown', {
        key: 'Escape',
        cancelable: true,
      });
      document.dispatchEvent(event);

      expect(event.defaultPrevented).toBe(false);
    });

    it('closes when clicking outside', () => {
      host.isOpen.set(true);
      fixture.detectChanges();

      document.body.click();
      fixture.detectChanges();

      expect(host.isOpen()).toBe(false);
    });

    it('stays open when clicking inside the menu list', () => {
      host.isOpen.set(true);
      fixture.detectChanges();

      const list = getList()!;
      list.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      fixture.detectChanges();

      expect(host.isOpen()).toBe(true);
    });
  });

  describe('Focus on open', () => {
    let elsewhere: HTMLButtonElement;

    function openFromKeyboard(): void {
      getTrigger().focus();
      getTrigger().dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
      fixture.detectChanges();
    }

    beforeEach(() => {
      elsewhere = document.createElement('button');
      document.body.appendChild(elsewhere);
    });

    afterEach(() => {
      elsewhere.remove();
    });

    it('keeps focus on the trigger while the surface is still hidden', () => {
      openFromKeyboard();

      expect(document.activeElement).toBe(getTrigger());
    });

    it('moves focus to the first item once the surface is revealed', async () => {
      openFromKeyboard();

      await revealSurface();

      expect(document.activeElement).toBe(getItems()[0]);
    });

    it('moves focus to the first item when opened by a click', async () => {
      getTrigger().click();
      fixture.detectChanges();

      await revealSurface();

      expect(document.activeElement).toBe(getItems()[0]);
    });

    it('leaves focus where the user moved it before the surface was revealed', async () => {
      openFromKeyboard();
      elsewhere.focus();

      await revealSurface();

      expect(document.activeElement).toBe(elsewhere);
    });

    it('closes and hands focus to the trigger before Tab leaves the list', async () => {
      openFromKeyboard();
      await revealSurface();
      const event = new KeyboardEvent('keydown', { key: 'Tab', cancelable: true });

      document.dispatchEvent(event);
      fixture.detectChanges();

      expect(host.isOpen()).toBe(false);
      expect(getTrigger().getAttribute('aria-expanded')).toBe('false');
      expect(document.activeElement).toBe(getTrigger());
      expect(event.defaultPrevented).toBe(false);
    });

    it('closes and hands focus to the trigger before Shift+Tab leaves the list', async () => {
      openFromKeyboard();
      await revealSurface();
      const event = new KeyboardEvent('keydown', {
        key: 'Tab',
        shiftKey: true,
        cancelable: true,
      });

      document.dispatchEvent(event);
      fixture.detectChanges();

      expect(host.isOpen()).toBe(false);
      expect(getTrigger().getAttribute('aria-expanded')).toBe('false');
      expect(document.activeElement).toBe(getTrigger());
      expect(event.defaultPrevented).toBe(false);
    });

    it('drops the pending focus when closed before the surface was revealed', async () => {
      openFromKeyboard();
      host.isOpen.set(false);
      fixture.detectChanges();

      host.isOpen.set(true);
      fixture.detectChanges();
      await revealSurface();

      expect(document.activeElement).toBe(getTrigger());
    });
  });

  describe('Menu items', () => {
    beforeEach(() => {
      host.isOpen.set(true);
      fixture.detectChanges();
    });

    it('emits clicked and closes the menu on click', () => {
      getItems()[0].click();
      fixture.detectChanges();

      expect(host.editCount).toBe(1);
      expect(host.isOpen()).toBe(false);
    });

    it('does not emit clicked when disabled', () => {
      host.itemDisabled.set(true);
      fixture.detectChanges();

      const archiveItem = getItems()[1];
      archiveItem.click();
      fixture.detectChanges();

      expect(host.isOpen()).toBe(true);
    });

    it('applies danger variant class', () => {
      const deleteItem = getItems()[2];

      expect(deleteItem.classList).toContain('ea-menu-item--danger');
    });

    it('applies disabled class when item is disabled', () => {
      host.itemDisabled.set(true);
      fixture.detectChanges();

      const archiveItem = getItems()[1];

      expect(archiveItem.classList).toContain('ea-menu-item--disabled');
    });

    it('emits clicked for danger items', () => {
      getItems()[2].click();
      fixture.detectChanges();

      expect(host.deleteCount).toBe(1);
    });
  });

  describe('As a context menu', () => {
    let outside: HTMLButtonElement;

    function getSurface(): HTMLElement {
      return document.body.querySelector<HTMLElement>('.ea-popover__surface')!;
    }

    beforeEach(() => {
      outside = document.createElement('button');
      document.body.appendChild(outside);
    });

    afterEach(() => {
      outside.remove();
    });

    it('opens at the point it was asked for', async () => {
      host.menu().openAsContextMenu(getTrigger(), { x: 50, y: 60 });
      fixture.detectChanges();
      await fixture.whenStable();
      fixture.detectChanges();

      expect(host.isOpen()).toBe(true);
      expect(getSurface().style.top).toBe('64px');
      expect(getSurface().style.left).toBe('50px');
    });

    it('focuses the first item', async () => {
      host.menu().openAsContextMenu(getTrigger(), { x: 50, y: 60 });
      fixture.detectChanges();
      await revealSurface();

      expect(document.activeElement).toBe(getItems()[0]);
    });

    it('does not open while disabled', () => {
      host.disabled.set(true);
      fixture.detectChanges();

      host.menu().openAsContextMenu(getTrigger(), { x: 50, y: 60 });

      expect(host.isOpen()).toBe(false);
    });

    it('closes on a click on its anchor', () => {
      host.menu().openAsContextMenu(outside, { x: 50, y: 60 });
      fixture.detectChanges();

      outside.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      fixture.detectChanges();

      expect(host.isOpen()).toBe(false);
    });

    it('closes on a right-click elsewhere', () => {
      host.menu().openAsContextMenu(outside, { x: 50, y: 60 });
      fixture.detectChanges();

      getTrigger().dispatchEvent(new MouseEvent('contextmenu', { bubbles: true }));
      fixture.detectChanges();

      expect(host.isOpen()).toBe(false);
    });

    it('hands focus back to where it was, not to its anchor, once an item is chosen', async () => {
      outside.focus();
      host.menu().openAsContextMenu(getTrigger(), { x: 50, y: 60 });
      fixture.detectChanges();
      await revealSurface();

      getItems()[0].click();
      fixture.detectChanges();

      expect(document.activeElement).toBe(outside);
    });

    it('opens against its trigger again when next opened the usual way', () => {
      getTrigger().getBoundingClientRect = () => new DOMRect(10, 20, 80, 30);
      host.menu().openAsContextMenu(getTrigger(), { x: 500, y: 500 });
      fixture.detectChanges();
      host.menu().close();
      fixture.detectChanges();

      host.menu().openAt(getTrigger());
      fixture.detectChanges();
      fixture.detectChanges();

      expect(getSurface().style.top).toBe('54px');
      expect(getSurface().style.left).toBe('10px');
    });
  });

  describe('Roving tabindex', () => {
    it('gives the first item the tab stop when opened through the open model', () => {
      host.isOpen.set(true);
      fixture.detectChanges();

      expect(getItems().map(item => item.tabIndex)).toEqual([0, -1, -1]);
    });

    it('sets tabindex 0 only on the focused first item after opening', async () => {
      getTrigger().click();
      fixture.detectChanges();
      await revealSurface();
      fixture.detectChanges();

      const items = getItems();

      expect(items[0].tabIndex).toBe(0);
      expect(items[1].tabIndex).toBe(-1);
      expect(items[2].tabIndex).toBe(-1);
      expect(document.activeElement).toBe(items[0]);
    });

    it('moves tabindex 0 along with focus on arrow navigation', async () => {
      getTrigger().click();
      fixture.detectChanges();
      await revealSurface();

      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown' }));
      fixture.detectChanges();

      const items = getItems();

      expect(items[0].tabIndex).toBe(-1);
      expect(items[1].tabIndex).toBe(0);
      expect(items[2].tabIndex).toBe(-1);
      expect(document.activeElement).toBe(items[1]);
    });

    it('wraps focus from the last item back to the first', async () => {
      getTrigger().click();
      fixture.detectChanges();
      await revealSurface();

      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'End' }));
      fixture.detectChanges();

      expect(document.activeElement).toBe(getItems()[2]);

      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown' }));
      fixture.detectChanges();

      expect(document.activeElement).toBe(getItems()[0]);
    });

    it('wraps backwards from the first item to the last', async () => {
      getTrigger().click();
      fixture.detectChanges();
      await revealSurface();

      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp' }));
      fixture.detectChanges();

      expect(document.activeElement).toBe(getItems()[2]);
    });

    it('jumps to the first item on Home', async () => {
      getTrigger().click();
      fixture.detectChanges();
      await revealSurface();
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'End' }));
      fixture.detectChanges();

      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Home' }));
      fixture.detectChanges();

      expect(document.activeElement).toBe(getItems()[0]);
    });

    it('keeps the roving tabindex after the items re-render', async () => {
      getTrigger().click();
      fixture.detectChanges();
      await revealSurface();
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown' }));
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown' }));
      fixture.detectChanges();

      host.itemDisabled.set(true);
      fixture.detectChanges();

      const items = getItems();

      expect(items[0].tabIndex).toBe(-1);
      expect(items[1].tabIndex).toBe(-1);
      expect(items[2].tabIndex).toBe(0);
    });
  });
});

describe('MenuComponent typeahead', () => {
  let fixture: ComponentFixture<TypeaheadHostComponent>;

  function getTrigger(): HTMLButtonElement {
    return fixture.nativeElement.querySelector('button');
  }

  async function openMenu(): Promise<void> {
    getTrigger().click();
    fixture.detectChanges();
    await new Promise<void>(resolve => requestAnimationFrame(() => resolve()));
    fixture.detectChanges();
  }

  function type(key: string, init: KeyboardEventInit = {}): KeyboardEvent {
    const event = new KeyboardEvent('keydown', { key, cancelable: true, ...init });
    document.dispatchEvent(event);
    fixture.detectChanges();
    return event;
  }

  function focusedLabel(): string | undefined {
    return document.activeElement?.textContent?.trim();
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TypeaheadHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TypeaheadHostComponent);
    fixture.detectChanges();
    await openMenu();
  });

  afterEach(() => {
    vi.useRealTimers();
    fixture.destroy();
    document.querySelectorAll('.ea-popover__surface').forEach(node => node.remove());
  });

  it('moves focus to the next item whose label starts with a typed letter', () => {
    expect(focusedLabel()).toBe('New');

    type('s');

    expect(focusedLabel()).toBe('Save');
  });

  it('moves on to the next match when the letter is typed again after a pause', () => {
    vi.useFakeTimers();
    type('s');
    vi.advanceTimersByTime(500);

    type('s');

    expect(focusedLabel()).toBe('Save as');
  });

  it('wraps from the last item back to the first', () => {
    type('End');

    type('n');

    expect(focusedLabel()).toBe('New');
  });

  it('narrows to a longer match as the query grows', () => {
    type('s');
    type('e');

    expect(focusedLabel()).toBe('Settings');
  });

  it('never lands on a disabled item', () => {
    type('s');
    type('h');

    expect(focusedLabel()).toBe('Save');
  });

  it('lets Space extend a query in progress instead of activating the item', () => {
    type('s');
    type('a');
    type('v');
    type('e');

    const event = type(' ');

    expect(focusedLabel()).toBe('Save as');
    expect(event.defaultPrevented).toBe(true);
  });

  it('leaves Space to activate the item while no query is in progress', () => {
    const event = type(' ');

    expect(event.defaultPrevented).toBe(false);
  });

  it('ignores letters typed with a modifier', () => {
    const event = type('s', { ctrlKey: true });

    expect(focusedLabel()).toBe('New');
    expect(event.defaultPrevented).toBe(false);
  });

  it('drops a query in progress when the menu closes', async () => {
    type('s');
    type('Escape');
    await openMenu();

    type('a');

    expect(focusedLabel()).toBe('New');
  });
});

describe('MenuComponent separators, groups and checkable items', () => {
  let fixture: ComponentFixture<CheckableHostComponent>;
  let host: CheckableHostComponent;

  function surface(): HTMLElement {
    return document.body.querySelector<HTMLElement>('.ea-popover__surface')!;
  }

  function item(label: string): HTMLButtonElement {
    return Array.from(
      surface().querySelectorAll<HTMLButtonElement>('.ea-menu-item'),
    ).find(button => button.textContent?.trim() === label)!;
  }

  function focusedLabel(): string | undefined {
    return document.activeElement?.textContent?.trim();
  }

  function press(key: string): KeyboardEvent {
    const event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true });
    (document.activeElement ?? document).dispatchEvent(event);
    fixture.detectChanges();
    return event;
  }

  async function openMenu(): Promise<void> {
    fixture.nativeElement.querySelector('button').click();
    fixture.detectChanges();
    await new Promise<void>(resolve => requestAnimationFrame(() => resolve()));
    fixture.detectChanges();
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CheckableHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CheckableHostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
    await openMenu();
  });

  afterEach(() => {
    fixture.destroy();
    document.querySelectorAll('.ea-popover__surface').forEach(node => node.remove());
  });

  describe('Structure', () => {
    it('renders a separator between sets of items', () => {
      const separators = surface().querySelectorAll('[role="separator"]');

      expect(separators).toHaveLength(2);
    });

    it('names each group by its visible label', () => {
      const groups = Array.from(surface().querySelectorAll('[role="group"]'));

      expect(groups.map(group => group.getAttribute('aria-label'))).toEqual([
        'Show',
        'Sort by',
      ]);
    });

    it('hides the visible label from screen readers, which read the group name instead', () => {
      const label = surface().querySelector('.ea-menu-group__label');

      expect(label?.textContent?.trim()).toBe('Show');
      expect(label?.getAttribute('aria-hidden')).toBe('true');
    });

    it('leaves the role and aria-checked of an action item as they were', () => {
      const refresh = item('Refresh');

      expect(refresh.getAttribute('role')).toBe('menuitem');
      expect(refresh.hasAttribute('aria-checked')).toBe(false);
    });

    it('gives checkbox items the menuitemcheckbox role and their checked state', () => {
      expect(item('Grid').getAttribute('role')).toBe('menuitemcheckbox');
      expect(item('Grid').getAttribute('aria-checked')).toBe('true');
      expect(item('Rulers').getAttribute('aria-checked')).toBe('false');
    });

    it('checks the radio item whose value is its group value', () => {
      expect(item('Name').getAttribute('role')).toBe('menuitemradio');
      expect(item('Name').getAttribute('aria-checked')).toBe('true');
      expect(item('Date').getAttribute('aria-checked')).toBe('false');
    });

    it('marks a checked checkbox with a check and a checked radio with a dot', () => {
      expect(
        item('Grid').querySelector('.ea-menu-item__mark ea-icon-check'),
      ).not.toBeNull();
      expect(
        item('Name').querySelector('.ea-menu-item__mark .ea-menu-item__dot'),
      ).not.toBeNull();
      expect(item('Rulers').querySelector('.ea-menu-item__mark')?.children).toHaveLength(
        0,
      );
    });
  });

  describe('Activation', () => {
    it('toggles a checkbox item on click and closes the menu', () => {
      item('Rulers').click();
      fixture.detectChanges();

      expect(host.showRulers()).toBe(true);
      expect(host.isOpen()).toBe(false);
    });

    it('picks a radio item on click and closes the menu', () => {
      item('Date').click();
      fixture.detectChanges();

      expect(host.sortBy()).toBe('date');
      expect(host.isOpen()).toBe(false);
    });

    it('leaves a disabled checkbox item unchanged on click', () => {
      host.rulersDisabled.set(true);
      fixture.detectChanges();

      item('Rulers').click();
      fixture.detectChanges();

      expect(host.showRulers()).toBe(false);
      expect(host.isOpen()).toBe(true);
    });

    it('toggles a checkbox item with Space and keeps the menu open', () => {
      item('Grid').focus();

      const event = press(' ');

      expect(host.showGrid()).toBe(false);
      expect(item('Grid').getAttribute('aria-checked')).toBe('false');
      expect(event.defaultPrevented).toBe(true);
      expect(host.isOpen()).toBe(true);
    });

    it('picks a radio item with Space, unchecks the rest of its group and keeps the menu open', () => {
      item('Size').focus();

      press(' ');

      expect(host.sortBy()).toBe('size');
      expect(item('Size').getAttribute('aria-checked')).toBe('true');
      expect(item('Name').getAttribute('aria-checked')).toBe('false');
      expect(host.isOpen()).toBe(true);
    });

    it('leaves Space to a typeahead query in progress on a checkable item', () => {
      press('s');

      press(' ');

      expect(focusedLabel()).toBe('Size');
      expect(host.sortBy()).toBe('name');
    });

    it('reflects a checked value set from outside', () => {
      host.sortBy.set('date');
      host.showGrid.set(false);
      fixture.detectChanges();

      expect(item('Date').getAttribute('aria-checked')).toBe('true');
      expect(item('Grid').getAttribute('aria-checked')).toBe('false');
    });
  });

  describe('Keyboard navigation', () => {
    it('focuses the first item, an action, on open', () => {
      expect(focusedLabel()).toBe('Refresh');
    });

    it('moves past a separator and a group label with ArrowDown', () => {
      press('ArrowDown');

      expect(focusedLabel()).toBe('Grid');
    });

    it('moves past a separator and a group label with ArrowUp', () => {
      item('Name').focus();

      press('ArrowUp');

      expect(focusedLabel()).toBe('Rulers');
    });

    it('wraps from the last radio item back to the first item', () => {
      press('End');

      press('ArrowDown');

      expect(focusedLabel()).toBe('Refresh');
    });

    it('never lands on a group label when typing', () => {
      press('s');

      expect(focusedLabel()).toBe('Size');
    });
  });
});

@Component({
  selector: 'ea-button-trigger-test-host',
  imports: [ButtonComponent, MenuComponent, MenuTriggerDirective, MenuItemComponent],
  template: `
    <ea-button [eaMenuTrigger]="menu">Actions</ea-button>
    <ea-menu #menu>
      <ea-menu-item>Edit</ea-menu-item>
    </ea-menu>
  `,
})
class ButtonTriggerHostComponent {}

describe('MenuComponent opened from an ea-button', () => {
  let fixture: ComponentFixture<ButtonTriggerHostComponent>;

  function innerButton(): HTMLButtonElement {
    return fixture.nativeElement.querySelector('ea-button button');
  }

  function getItem(): HTMLButtonElement | null {
    return document.body.querySelector('.ea-popover__surface .ea-menu-item');
  }

  // The popover reveals its surface on the frame after opening, and focus follows it in
  async function openFromKeyboard(): Promise<void> {
    innerButton().focus();
    innerButton().dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }),
    );
    fixture.detectChanges();
    await new Promise<void>(resolve => requestAnimationFrame(() => resolve()));
    fixture.detectChanges();
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ButtonTriggerHostComponent],
    }).compileComponents();
    fixture = TestBed.createComponent(ButtonTriggerHostComponent);
    document.body.appendChild(fixture.nativeElement);
    fixture.detectChanges();
  });

  afterEach(() => {
    fixture.nativeElement.remove();
    fixture.destroy();
    document.querySelectorAll('.ea-popover__surface').forEach(node => node.remove());
  });

  it('returns focus to the button inside once an item is chosen', async () => {
    await openFromKeyboard();
    const focusedOnOpen = document.activeElement;

    getItem()!.click();
    fixture.detectChanges();

    expect(focusedOnOpen).toBe(getItem());
    expect(document.activeElement).toBe(innerButton());
  });

  it('returns focus to the button inside when Escape closes the menu', async () => {
    await openFromKeyboard();

    document.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }),
    );
    fixture.detectChanges();

    expect(document.activeElement).toBe(innerButton());
  });
});
