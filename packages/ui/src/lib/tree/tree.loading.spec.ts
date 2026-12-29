import { axe } from 'vitest-axe';

import { Component, signal } from '@angular/core';
import { type ComponentFixture, TestBed } from '@angular/core/testing';

import { TreeComponent } from './tree.component';
import type { TreeNode } from './tree.types';

@Component({
  imports: [TreeComponent],
  template: `
    <ea-tree
      label="Backup"
      [multiple]="multiple()"
      [nodes]="nodes()"
      [(selectedIds)]="selectedIds"
      [(expandedIds)]="expandedIds"
      (loadChildren)="requested.push($event.id)" />
  `,
})
class HostComponent {
  readonly nodes = signal<readonly TreeNode[]>([
    { id: 'photos', label: 'Photos', hasChildren: true },
    { id: 'notes', label: 'Notes' },
  ]);
  readonly multiple = signal(false);
  readonly selectedIds = signal<readonly string[]>([]);
  readonly expandedIds = signal<readonly string[]>([]);
  readonly requested: string[] = [];

  arrive(children: readonly TreeNode[]): void {
    this.nodes.update(nodes =>
      nodes.map(node => (node.id === 'photos' ? { ...node, children } : node)),
    );
  }
}

describe('TreeComponent loading children on demand', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;

  function item(id: string): HTMLElement {
    return fixture.nativeElement.querySelector(`[data-treeitem-id="${id}"]`);
  }

  function status(): string {
    return fixture.nativeElement.querySelector('.ea-tree__status').textContent.trim();
  }

  async function press(key: string): Promise<void> {
    document.activeElement!.dispatchEvent(
      new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }),
    );
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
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

  it('shows a collapsed branch and asks for nothing until it is opened', () => {
    expect(item('photos').getAttribute('aria-expanded')).toBe('false');
    expect(item('photos').hasAttribute('aria-busy')).toBe(false);
    expect(item('notes').hasAttribute('aria-expanded')).toBe(false);
    expect(host.requested).toEqual([]);
  });

  it('asks once and shows it is busy when opened', async () => {
    item('photos').focus();
    await press('ArrowRight');
    await press('ArrowRight');

    const results = await axe(fixture.nativeElement as HTMLElement);

    expect(host.requested).toEqual(['photos']);
    expect(item('photos').getAttribute('aria-busy')).toBe('true');
    expect(item('photos').querySelector('ea-spinner')).not.toBeNull();
    expect(status()).toBe('Loading Photos');
    expect(document.activeElement).toBe(item('photos'));
    expect(results).toHaveNoViolations();
  });

  it('shows and announces the children once they arrive', async () => {
    item('photos').focus();
    await press('ArrowRight');

    host.arrive([
      { id: 'beach', label: 'Beach' },
      { id: 'hike', label: 'Hike' },
    ]);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    await press('ArrowRight');

    expect(item('photos').hasAttribute('aria-busy')).toBe(false);
    expect(item('photos').querySelector('ea-spinner')).toBeNull();
    expect(status()).toBe('Photos loaded, items: 2');
    expect(document.activeElement).toBe(item('beach'));
    expect(host.requested).toEqual(['photos']);
  });

  it('becomes a leaf when there turn out to be none', async () => {
    item('photos').focus();
    await press('ArrowRight');

    host.arrive([]);
    fixture.detectChanges();

    expect(item('photos').hasAttribute('aria-expanded')).toBe(false);
    expect(item('photos').hasAttribute('aria-busy')).toBe(false);
  });

  it('asks again once a node that failed to load is opened again', async () => {
    item('photos').focus();
    await press('ArrowRight');

    host.expandedIds.set([]);
    fixture.detectChanges();
    const afterFailure = status();
    await press('ArrowRight');

    expect(afterFailure).toBe('');
    expect(host.requested).toEqual(['photos', 'photos']);
  });

  it('asks for a node that starts out expanded', () => {
    const other = TestBed.createComponent(HostComponent);
    other.componentInstance.expandedIds.set(['photos']);

    other.detectChanges();

    expect(other.componentInstance.requested).toEqual(['photos']);
    other.destroy();
  });

  it('ticks the children that arrive under a ticked node', async () => {
    host.multiple.set(true);
    fixture.detectChanges();
    item('photos').focus();
    await press(' ');
    await press('ArrowRight');

    host.arrive([{ id: 'beach', label: 'Beach' }]);
    fixture.detectChanges();

    expect(host.selectedIds()).toEqual(['photos']);
    expect(item('beach').getAttribute('aria-checked')).toBe('true');
  });
});
