import { Component, signal, viewChild } from '@angular/core';
import { type ComponentFixture, TestBed } from '@angular/core/testing';

import { MenuItemComponent } from './menu-item.component';
import { MenuTriggerDirective } from './menu-trigger.directive';
import { MenuComponent } from './menu.component';

@Component({
  imports: [MenuComponent, MenuItemComponent, MenuTriggerDirective],
  template: `
    <button
      class="trigger"
      [eaMenuTrigger]="file">
      File
    </button>
    <ea-menu
      #file
      size="sm">
      <ea-menu-item (clicked)="chosen.push('open')">Open</ea-menu-item>
      <ea-menu-item
        [submenu]="share"
        [disabled]="shareDisabled()">
        Share
      </ea-menu-item>
      <ea-menu-item>Print</ea-menu-item>
    </ea-menu>
    <ea-menu
      #share
      aria-label="Share">
      <ea-menu-item (clicked)="chosen.push('link')">Copy link</ea-menu-item>
      <ea-menu-item [submenu]="social">Social</ea-menu-item>
    </ea-menu>
    <ea-menu
      #social
      aria-label="Social">
      <ea-menu-item (clicked)="chosen.push('photo')">Photo feed</ea-menu-item>
    </ea-menu>
  `,
})
class HostComponent {
  readonly file = viewChild.required<MenuComponent>('file');
  readonly share = viewChild.required<MenuComponent>('share');
  readonly social = viewChild.required<MenuComponent>('social');
  readonly shareDisabled = signal(false);
  readonly chosen: string[] = [];
}

describe('MenuComponent submenus', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;

  function trigger(): HTMLButtonElement {
    return fixture.nativeElement.querySelector('.trigger');
  }

  function item(label: string): HTMLButtonElement {
    const items = Array.from(
      document.querySelectorAll<HTMLButtonElement>('.ea-menu-item'),
    );
    return items.find(
      el => el.querySelector('.ea-menu-item__label')?.textContent?.trim() === label,
    )!;
  }

  function openMenus(): string[] {
    return (['file', 'share', 'social'] as const).filter(name => host[name]().open());
  }

  // A popover reveals its surface on the frame after opening, and focus follows it in
  async function settle(): Promise<void> {
    fixture.detectChanges();
    await new Promise<void>(resolve => requestAnimationFrame(() => resolve()));
    fixture.detectChanges();
    await fixture.whenStable();
  }

  async function press(key: string): Promise<void> {
    document.activeElement!.dispatchEvent(
      new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }),
    );
    await settle();
  }

  function hover(label: string): void {
    item(label).dispatchEvent(new PointerEvent('pointerenter', { pointerType: 'mouse' }));
  }

  async function openShare(): Promise<void> {
    trigger().click();
    await settle();
    item('Share').focus();
    await press('ArrowRight');
  }

  beforeEach(async () => {
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    document.body.appendChild(fixture.nativeElement);
    await settle();
  });

  afterEach(() => {
    vi.useRealTimers();
    fixture.nativeElement.remove();
    fixture.destroy();
  });

  it('announces the item as one that opens a menu', async () => {
    trigger().click();
    await settle();
    const collapsed = item('Share').getAttribute('aria-expanded');

    item('Share').click();
    await settle();

    expect(item('Share').getAttribute('aria-haspopup')).toBe('menu');
    expect(collapsed).toBe('false');
    expect(item('Share').getAttribute('aria-expanded')).toBe('true');
    expect(item('Share').getAttribute('aria-controls')).toBe(host.share().id());
    expect(item('Open').hasAttribute('aria-haspopup')).toBe(false);
  });

  it('opens on the arrow key pointing at it and focuses the first item', async () => {
    await openShare();

    expect(openMenus()).toEqual(['file', 'share']);
    expect(document.activeElement).toBe(item('Copy link'));
  });

  it('goes back one level with the other arrow key', async () => {
    await openShare();
    await press('ArrowDown');
    await press('ArrowRight');
    const deepest = openMenus();

    await press('ArrowLeft');

    expect(deepest).toEqual(['file', 'share', 'social']);
    expect(openMenus()).toEqual(['file', 'share']);
    expect(document.activeElement).toBe(item('Social'));
  });

  it('closes one level at a time on Escape', async () => {
    await openShare();

    await press('Escape');
    const afterFirst = openMenus();
    const focused = document.activeElement;
    await press('Escape');

    expect(afterFirst).toEqual(['file']);
    expect(focused).toBe(item('Share'));
    expect(openMenus()).toEqual([]);
    expect(document.activeElement).toBe(trigger());
  });

  it('swaps the arrow keys in a right-to-left layout', async () => {
    trigger().click();
    await settle();
    item('Share').style.direction = 'rtl';
    item('Share').focus();

    await press('ArrowRight');
    const afterRight = openMenus();
    await press('ArrowLeft');

    expect(afterRight).toEqual(['file']);
    expect(openMenus()).toEqual(['file', 'share']);
  });

  it('closes every menu once an item is chosen, back to the trigger', async () => {
    await openShare();
    await press('ArrowDown');
    await press('ArrowRight');

    item('Photo feed').click();
    await settle();

    expect(host.chosen).toEqual(['photo']);
    expect(openMenus()).toEqual([]);
    expect(document.activeElement).toBe(trigger());
  });

  it('closes when the arrow keys move on in the parent menu', async () => {
    trigger().click();
    await settle();
    item('Share').focus();
    host.share().openAsSubmenu(item('Share'), host.file(), false);
    await settle();

    await press('ArrowDown');

    expect(openMenus()).toEqual(['file']);
    expect(document.activeElement).toBe(item('Print'));
  });

  it('opens and closes under a resting mouse without taking focus', async () => {
    trigger().click();
    await settle();
    const focused = document.activeElement;
    vi.useFakeTimers();

    hover('Share');
    const atOnce = openMenus();
    vi.advanceTimersByTime(150);
    const rested = openMenus();
    hover('Print');
    vi.advanceTimersByTime(150);

    expect(atOnce).toEqual(['file']);
    expect(rested).toEqual(['file', 'share']);
    expect(openMenus()).toEqual(['file']);
    expect(document.activeElement).toBe(focused);
  });

  it('stays open when the mouse crosses another item on its way in', async () => {
    trigger().click();
    await settle();
    host.share().openAsSubmenu(item('Share'), host.file(), false);
    await settle();
    vi.useFakeTimers();

    hover('Print');
    vi.advanceTimersByTime(50);
    hover('Copy link');
    vi.advanceTimersByTime(500);

    expect(openMenus()).toEqual(['file', 'share']);
  });

  it('does not open for a disabled item', async () => {
    host.shareDisabled.set(true);
    trigger().click();
    await settle();
    vi.useFakeTimers();

    item('Share').click();
    hover('Share');
    vi.advanceTimersByTime(500);

    expect(openMenus()).toEqual(['file']);
  });

  it('keeps the parent open on a press inside the submenu, and closes all on one outside', async () => {
    await openShare();
    const list = item('Copy link').closest('.ea-menu__list')!;

    list.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
    list.dispatchEvent(new PointerEvent('pointerup', { bubbles: true }));
    list.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    const afterInside = openMenus();
    document.body.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
    document.body.dispatchEvent(new PointerEvent('pointerup', { bubbles: true }));
    document.body.click();

    expect(afterInside).toEqual(['file', 'share']);
    expect(openMenus()).toEqual([]);
  });

  it('matches the size of the menu it opens from', async () => {
    await openShare();

    const list = item('Copy link').closest('.ea-menu__list');

    expect(list?.classList).toContain('ea-menu__list--sm');
  });
});
