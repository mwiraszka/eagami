import { axe } from 'vitest-axe';

import { Component, signal } from '@angular/core';
import { type ComponentFixture, TestBed } from '@angular/core/testing';

import { TreeComponent } from './tree.component';
import type { TreeNode } from './tree.types';

const NODES: TreeNode[] = [
  {
    id: 'fruit',
    label: 'Fruit',
    children: [
      { id: 'apple', label: 'Apple' },
      { id: 'banana', label: 'Banana', disabled: true },
      { id: 'cherry', label: 'Cherry' },
    ],
  },
  { id: 'nuts', label: 'Nuts', children: [{ id: 'almond', label: 'Almond' }] },
  { id: 'bread', label: 'Bread' },
];

@Component({
  imports: [TreeComponent],
  template: `
    <ea-tree
      label="Shopping"
      selectionStyle="highlight"
      [multiple]="true"
      [nodes]="nodes"
      [readonly]="readonly()"
      [(selectedIds)]="selectedIds"
      [(expandedIds)]="expandedIds"
      (nodeClick)="clicked.push($event.id)" />
  `,
})
class HostComponent {
  readonly nodes = NODES;
  readonly readonly = signal(false);
  readonly selectedIds = signal<readonly string[]>([]);
  readonly expandedIds = signal<readonly string[]>(['fruit']);
  readonly clicked: string[] = [];
}

describe('TreeComponent with highlighted rows', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;

  function item(id: string): HTMLElement {
    return fixture.nativeElement.querySelector(`[data-treeitem-id="${id}"]`)!;
  }

  function click(id: string, init: MouseEventInit = {}): void {
    item(id)
      .querySelector<HTMLElement>('.ea-tree-node__row')!
      .dispatchEvent(new MouseEvent('click', { bubbles: true, ...init }));
    fixture.detectChanges();
  }

  async function press(key: string, init: KeyboardEventInit = {}): Promise<boolean> {
    const event = new KeyboardEvent('keydown', {
      key,
      bubbles: true,
      cancelable: true,
      ...init,
    });
    document.activeElement!.dispatchEvent(event);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    return event.defaultPrevented;
  }

  beforeEach(() => {
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    document.body.appendChild(fixture.nativeElement);
    fixture.detectChanges();
  });

  afterEach(() => {
    fixture.nativeElement.remove();
    fixture.destroy();
  });

  it('announces several selected nodes, without checkboxes', async () => {
    host.selectedIds.set(['apple', 'bread']);
    fixture.detectChanges();

    const results = await axe(fixture.nativeElement as HTMLElement);

    const tree = fixture.nativeElement.querySelector('[role="tree"]');
    expect(tree.getAttribute('aria-multiselectable')).toBe('true');
    expect(item('apple').getAttribute('aria-selected')).toBe('true');
    expect(item('bread').getAttribute('aria-selected')).toBe('true');
    expect(item('cherry').getAttribute('aria-selected')).toBe('false');
    expect(item('apple').hasAttribute('aria-checked')).toBe(false);
    expect(results).toHaveNoViolations();
  });

  it('selects only the clicked node', () => {
    click('apple');
    click('bread');

    expect(host.selectedIds()).toEqual(['bread']);
    expect(host.clicked).toEqual(['apple', 'bread']);
  });

  it('selects a clicked branch alone and collapses it', () => {
    click('fruit');

    expect(host.selectedIds()).toEqual(['fruit']);
    expect(host.expandedIds()).toEqual([]);
  });

  it.each([{ ctrlKey: true }, { metaKey: true }])(
    'adds and removes a node clicked with %o',
    modifier => {
      click('bread');
      click('fruit', modifier);
      const added = host.selectedIds();
      click('bread', modifier);

      expect(added).toEqual(['fruit', 'bread']);
      expect(host.selectedIds()).toEqual(['fruit']);
      expect(host.expandedIds()).toEqual(['fruit']);
      expect(host.clicked).toEqual(['bread']);
    },
  );

  it('selects the enabled nodes in view between two clicks with Shift', () => {
    click('apple');
    click('bread', { shiftKey: true });
    const down = host.selectedIds();
    click('cherry', { shiftKey: true });

    expect(down).toEqual(['apple', 'cherry', 'nuts', 'bread']);
    expect(host.selectedIds()).toEqual(['apple', 'cherry']);
  });

  it('adds a range to the selection with Ctrl and Shift', () => {
    click('apple');
    click('nuts', { ctrlKey: true });
    click('bread', { ctrlKey: true, shiftKey: true });

    expect(host.selectedIds()).toEqual(['apple', 'nuts', 'bread']);
  });

  it('grows and shrinks a range with Shift and the arrow keys', async () => {
    item('cherry').focus();

    await press('ArrowDown', { shiftKey: true });
    await press('ArrowDown', { shiftKey: true });
    const grown = host.selectedIds();
    await press('ArrowUp', { shiftKey: true });

    expect(grown).toEqual(['cherry', 'nuts', 'bread']);
    expect(host.selectedIds()).toEqual(['cherry', 'nuts']);
  });

  it('extends a range to the last node with Shift and End', async () => {
    click('cherry');
    item('cherry').focus();

    await press('End', { shiftKey: true });

    expect(host.selectedIds()).toEqual(['cherry', 'nuts', 'bread']);
  });

  it('adds and removes the focused node with Space', async () => {
    click('apple');
    item('bread').focus();

    await press(' ');
    const added = host.selectedIds();
    await press(' ');

    expect(added).toEqual(['apple', 'bread']);
    expect(host.selectedIds()).toEqual(['apple']);
  });

  it('selects every enabled node in view, and clears them with Escape', async () => {
    item('bread').focus();

    await press('a', { metaKey: true });
    const all = host.selectedIds();
    const cleared = await press('Escape');
    const nothingToClear = await press('Escape');

    expect(all).toEqual(['fruit', 'apple', 'cherry', 'nuts', 'bread']);
    expect(host.selectedIds()).toEqual([]);
    expect(cleared).toBe(true);
    expect(nothingToClear).toBe(false);
  });

  it('changes nothing while read-only', async () => {
    host.selectedIds.set(['apple']);
    host.readonly.set(true);
    fixture.detectChanges();
    click('bread', { ctrlKey: true });
    click('nuts', { shiftKey: true });
    item('bread').focus();

    await press('a', { ctrlKey: true });
    await press('Escape');

    expect(host.selectedIds()).toEqual(['apple']);
  });
});
