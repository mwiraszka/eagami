import { axe } from 'vitest-axe';

import { Component, signal, viewChild } from '@angular/core';
import { type ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';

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
  {
    id: 'vegetables',
    label: 'Vegetables',
    children: [
      { id: 'carrot', label: 'Carrot' },
      {
        id: 'leafy',
        label: 'Leafy greens',
        children: [
          { id: 'spinach', label: 'Spinach' },
          { id: 'kale', label: 'Kale' },
        ],
      },
    ],
  },
  { id: 'bread', label: 'Bread' },
];

@Component({
  imports: [TreeComponent],
  template: `
    <ea-tree
      label="Shopping"
      [multiple]="true"
      [nodes]="nodes"
      [readonly]="readonly()"
      [(selectedIds)]="selectedIds"
      [expandedIds]="['fruit', 'vegetables', 'leafy']"
      (nodeClick)="clicked.push($event.id)" />
  `,
})
class HostComponent {
  readonly nodes = NODES;
  readonly readonly = signal(false);
  readonly selectedIds = signal<readonly string[]>([]);
  readonly clicked: string[] = [];
}

@Component({
  imports: [ReactiveFormsModule, TreeComponent],
  template: `
    <ea-tree
      aria-label="Shopping"
      [multiple]="true"
      [nodes]="nodes"
      [formControl]="control" />
  `,
})
class FormHostComponent {
  readonly nodes = NODES;
  readonly tree = viewChild.required(TreeComponent);
  readonly control = new FormControl<readonly string[]>(['bread'], Validators.required);
}

describe('TreeComponent with multiple', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;

  function item(id: string, root: HTMLElement = fixture.nativeElement): HTMLElement {
    return root.querySelector<HTMLElement>(`[data-treeitem-id="${id}"]`)!;
  }

  function checks(...ids: string[]): (string | null)[] {
    return ids.map(id => item(id).getAttribute('aria-checked'));
  }

  function click(id: string): void {
    item(id).querySelector<HTMLElement>('.ea-tree-node__row')!.click();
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

  it('announces a multi-selectable tree of checkable nodes', async () => {
    const tree = fixture.nativeElement.querySelector('[role="tree"]');

    const results = await axe(fixture.nativeElement as HTMLElement);

    expect(tree.getAttribute('aria-multiselectable')).toBe('true');
    expect(checks('bread')).toEqual(['false']);
    expect(item('bread').hasAttribute('aria-selected')).toBe(false);
    expect(results).toHaveNoViolations();
  });

  it('ticks and unticks several leaves', () => {
    click('bread');
    click('carrot');
    const both = host.selectedIds();
    click('bread');

    expect(both).toEqual(['carrot', 'bread']);
    expect(host.selectedIds()).toEqual(['carrot']);
    expect(host.clicked).toEqual(['bread', 'carrot', 'bread']);
  });

  it('shows a mixed state on every branch above a ticked node', () => {
    click('spinach');

    expect(checks('vegetables', 'leafy', 'spinach', 'kale')).toEqual([
      'mixed',
      'mixed',
      'true',
      'false',
    ]);
  });

  it('ticks a branch once everything in it is ticked', () => {
    click('spinach');
    click('kale');

    expect(checks('vegetables', 'leafy')).toEqual(['mixed', 'true']);
    expect(host.selectedIds()).toEqual(['leafy', 'spinach', 'kale']);
  });

  it('ticks everything in a branch, and clears it again', () => {
    click('spinach');
    click('vegetables');
    const ticked = host.selectedIds();
    click('vegetables');

    expect(ticked).toEqual(['vegetables', 'carrot', 'leafy', 'spinach', 'kale']);
    expect(host.selectedIds()).toEqual([]);
  });

  it('leaves a disabled node out of its branch, which still toggles', () => {
    click('fruit');
    const ticked = host.selectedIds();
    const state = checks('fruit', 'banana');
    click('fruit');

    expect(ticked).toEqual(['apple', 'cherry']);
    expect(state).toEqual(['mixed', 'false']);
    expect(host.selectedIds()).toEqual([]);
  });

  it('does not collapse a branch when its row is clicked', () => {
    click('leafy');

    expect(item('leafy').getAttribute('aria-expanded')).toBe('true');
  });

  it('reads a branch id on its own as everything in it', () => {
    host.selectedIds.set(['leafy']);
    fixture.detectChanges();
    const state = checks('leafy', 'spinach', 'kale');

    click('kale');

    expect(state).toEqual(['true', 'true', 'true']);
    expect(host.selectedIds()).toEqual(['spinach']);
  });

  it('keeps an id that has no node yet', () => {
    host.selectedIds.set(['later']);
    fixture.detectChanges();

    click('bread');

    expect(host.selectedIds()).toEqual(['bread', 'later']);
  });

  it('ticks with Space and Enter', async () => {
    item('bread').focus();

    await press(' ');
    const afterSpace = host.selectedIds();
    await press('Enter');

    expect(afterSpace).toEqual(['bread']);
    expect(host.selectedIds()).toEqual([]);
  });

  it('ticks the node Shift and an arrow key move to', async () => {
    item('spinach').focus();

    await press('ArrowDown', { shiftKey: true });
    const down = host.selectedIds();
    await press('ArrowDown', { shiftKey: true });
    await press('ArrowDown', { shiftKey: true });

    expect(down).toEqual(['kale']);
    expect(host.selectedIds()).toEqual(['kale', 'bread']);
    expect(document.activeElement).toBe(item('bread'));
  });

  it.each([{ ctrlKey: true }, { metaKey: true }])(
    'ticks and clears every enabled node with %o and A',
    async modifier => {
      item('bread').focus();

      const prevented = await press('a', modifier);
      const all = host.selectedIds();
      await press('a', modifier);

      expect(prevented).toBe(true);
      expect(all).toEqual([
        'apple',
        'cherry',
        'vegetables',
        'carrot',
        'leafy',
        'spinach',
        'kale',
        'bread',
      ]);
      expect(host.selectedIds()).toEqual([]);
    },
  );

  it('changes nothing while read-only', async () => {
    host.readonly.set(true);
    fixture.detectChanges();
    click('bread');
    item('bread').focus();

    await press(' ');
    await press('a', { ctrlKey: true });

    expect(host.selectedIds()).toEqual([]);
  });

  it('works as a form control holding the ticked ids', () => {
    const form = TestBed.createComponent(FormHostComponent);
    form.detectChanges();
    const { control, tree } = form.componentInstance;
    const written = tree().selectedIds();
    const row = item('bread', form.nativeElement).querySelector<HTMLElement>(
      '.ea-tree-node__row',
    )!;

    row.click();
    const cleared = control.value;
    const invalid = control.invalid;
    row.click();
    control.reset();

    expect(written).toEqual(['bread']);
    expect(cleared).toEqual([]);
    expect(invalid).toBe(true);
    expect(tree().selectedIds()).toEqual([]);
    form.destroy();
  });
});
