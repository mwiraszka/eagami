import { axe } from 'vitest-axe';

import { Component, signal } from '@angular/core';
import { type ComponentFixture, TestBed } from '@angular/core/testing';

import { revealPopoverSurfaces } from '../../test-setup';
import { MenuItemComponent } from '../menu/menu-item.component';
import { MenuComponent } from '../menu/menu.component';
import type { PopoverAnchorPoint } from '../popover/popover-positioning';
import { PopoverComponent, type PopoverOpenRequest } from '../popover/popover.component';
import { ContextMenuTriggerDirective } from './context-menu-trigger.directive';

type TargetKind = 'menu' | 'popover' | 'none';

@Component({
  imports: [
    ContextMenuTriggerDirective,
    MenuComponent,
    MenuItemComponent,
    PopoverComponent,
  ],
  template: `
    <section
      #area
      aria-label="Report"
      [eaContextMenuTrigger]="
        target() === 'menu' ? menu : target() === 'popover' ? popover : null
      ">
      <p>Quarterly report</p>
      <button
        type="button"
        class="inner">
        Open report
      </button>
    </section>
    <ea-menu #menu>
      <ea-menu-item>Rename</ea-menu-item>
      <ea-menu-item>Download</ea-menu-item>
      <ea-menu-item variant="danger">Delete</ea-menu-item>
    </ea-menu>
    <ea-popover
      #popover
      aria-label="Report actions"
      [anchor]="area"
      [open]="popoverOpen()"
      [anchorPoint]="point()"
      [contextMenu]="true"
      (openRequested)="onOpenRequested($event)"
      (closeRequested)="popoverOpen.set(false)">
      <button type="button">Share</button>
    </ea-popover>
  `,
})
class HostComponent {
  readonly target = signal<TargetKind>('menu');
  readonly popoverOpen = signal(false);
  readonly point = signal<PopoverAnchorPoint | null>(null);

  onOpenRequested(request: PopoverOpenRequest): void {
    this.point.set(request.point);
    this.popoverOpen.set(true);
  }
}

describe('ContextMenuTriggerDirective a11y', () => {
  async function render(setup?: (host: HostComponent) => void) {
    await TestBed.configureTestingModule({
      imports: [HostComponent],
    }).compileComponents();
    const fixture = TestBed.createComponent(HostComponent);
    setup?.(fixture.componentInstance);
    fixture.detectChanges();
    return { fixture, el: fixture.nativeElement as HTMLElement };
  }

  function rightClick(fixture: ComponentFixture<HostComponent>, el: HTMLElement): void {
    el.querySelector<HTMLElement>('section')!.dispatchEvent(
      new MouseEvent('contextmenu', {
        bubbles: true,
        cancelable: true,
        button: 2,
        clientX: 40,
        clientY: 40,
      }),
    );
    fixture.detectChanges();
  }

  function shiftF10(fixture: ComponentFixture<HostComponent>, el: HTMLElement): void {
    el.querySelector<HTMLElement>('.inner')!.dispatchEvent(
      new KeyboardEvent('keydown', {
        key: 'F10',
        shiftKey: true,
        bubbles: true,
        cancelable: true,
      }),
    );
    fixture.detectChanges();
  }

  it('has no detectable violations before a menu opens', async () => {
    const { el } = await render();

    const results = await axe(el);

    expect(results).toHaveNoViolations();
  });

  it('has no detectable violations without a target', async () => {
    const { el } = await render(host => host.target.set('none'));

    const results = await axe(el);

    expect(results).toHaveNoViolations();
  });

  it('has no detectable violations with a menu opened by a right-click', async () => {
    const { fixture, el } = await render();
    rightClick(fixture, el);
    const [surface] = revealPopoverSurfaces();

    const results = await axe(surface);

    expect(results).toHaveNoViolations();
  });

  it('has no detectable violations with a menu opened from the keyboard', async () => {
    const { fixture, el } = await render();
    shiftF10(fixture, el);
    const [surface] = revealPopoverSurfaces();

    const results = await axe(surface);

    expect(results).toHaveNoViolations();
  });

  it('has no detectable violations with a popover opened as a context menu', async () => {
    const { fixture, el } = await render(host => host.target.set('popover'));
    shiftF10(fixture, el);
    const [surface] = revealPopoverSurfaces();

    const results = await axe(surface);

    expect(results).toHaveNoViolations();
  });
});
