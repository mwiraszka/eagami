import { Component, signal } from '@angular/core';
import { type ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

import { REAL_GET_COMPUTED_STYLE } from '../../test-setup';
import { TreeComponent } from './tree.component';
import type { TreeNode } from './tree.types';

const SAMPLE_TREE: TreeNode[] = [
  {
    id: 'fruits',
    label: 'Fruits',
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
];

@Component({
  imports: [TreeComponent],
  template: `
    <ea-tree
      [nodes]="nodes()"
      [(selectedId)]="selectedId"
      [(expandedIds)]="expandedIds"
      [disabled]="disabled()" />
  `,
})
class HostComponent {
  nodes = signal<readonly TreeNode[]>(SAMPLE_TREE);
  selectedId = signal<string | null>(null);
  expandedIds = signal<readonly string[]>([]);
  disabled = signal(false);
}

describe('TreeComponent', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;

  function getTreeItems(): HTMLElement[] {
    return Array.from(fixture.nativeElement.querySelectorAll('[role="treeitem"]'));
  }

  function getItemById(id: string): HTMLElement | null {
    return fixture.nativeElement.querySelector(`[data-treeitem-id="${id}"]`);
  }

  function clickRow(id: string): void {
    const item = getItemById(id);
    const row = item?.querySelector<HTMLElement>(':scope > .ea-tree-node__row');
    if (!row) {
      throw new Error(`No row for ${id}`);
    }
    row.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    fixture.detectChanges();
  }

  function clickChevron(id: string): void {
    const row = getItemById(id);
    const chevron = row?.querySelector<HTMLElement>('.ea-tree-node__chevron');
    if (!chevron) {
      throw new Error(`No chevron on ${id}`);
    }
    chevron.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    fixture.detectChanges();
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HostComponent],
    }).compileComponents();
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('renders root-level treeitems', () => {
    const items = getTreeItems();
    const rootLabels = items
      .filter(el => el.getAttribute('aria-level') === '1')
      .map(el => el.querySelector('.ea-tree-node__label')?.textContent?.trim());

    expect(rootLabels).toEqual(['Fruits', 'Vegetables']);
  });

  it('hides children of collapsed branches', () => {
    expect(getItemById('apple')).toBeNull();
    expect(getItemById('carrot')).toBeNull();
  });

  it('reveals children after clicking the chevron', () => {
    clickChevron('fruits');

    expect(getItemById('apple')).not.toBeNull();
    expect(host.expandedIds()).toContain('fruits');
  });

  it('selects a node on row click and emits selectedId', () => {
    clickChevron('fruits');
    clickRow('apple');

    expect(host.selectedId()).toBe('apple');
    expect(getItemById('apple')?.getAttribute('aria-selected')).toBe('true');
  });

  it('does not select disabled nodes', () => {
    clickChevron('fruits');
    clickRow('banana');

    expect(host.selectedId()).toBeNull();
  });

  it('chevron click toggles expansion without selecting', () => {
    clickChevron('fruits');

    expect(host.expandedIds()).toContain('fruits');
    expect(host.selectedId()).toBeNull();
  });

  it('auto-expands ancestors when selectedId is set to a deeply-nested node', async () => {
    host.selectedId.set('spinach');
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(host.expandedIds()).toEqual(expect.arrayContaining(['vegetables', 'leafy']));
    expect(getItemById('spinach')).not.toBeNull();
  });

  it('lets a branch holding the selected node be collapsed', async () => {
    host.selectedId.set('spinach');
    fixture.detectChanges();
    await fixture.whenStable();

    clickChevron('vegetables');
    await fixture.whenStable();

    expect(host.expandedIds()).toEqual(['leafy']);
    expect(host.selectedId()).toBe('spinach');
  });

  it('keeps a collapsed branch collapsed when the nodes are updated', async () => {
    host.selectedId.set('spinach');
    fixture.detectChanges();
    await fixture.whenStable();
    clickChevron('vegetables');

    host.nodes.set([...SAMPLE_TREE, { id: 'grains', label: 'Grains' }]);
    fixture.detectChanges();
    await fixture.whenStable();

    expect(host.expandedIds()).toEqual(['leafy']);
  });

  it('renders aria-level, aria-posinset, and aria-setsize correctly', () => {
    clickChevron('fruits');

    const apple = getItemById('apple');
    expect(apple?.getAttribute('aria-level')).toBe('2');
    expect(apple?.getAttribute('aria-posinset')).toBe('1');
    expect(apple?.getAttribute('aria-setsize')).toBe('3');
  });

  it('sets aria-expanded on branch nodes and omits it on leaves', () => {
    const fruits = getItemById('fruits');
    expect(fruits?.getAttribute('aria-expanded')).toBe('false');

    clickChevron('fruits');

    expect(getItemById('fruits')?.getAttribute('aria-expanded')).toBe('true');
    expect(getItemById('apple')?.hasAttribute('aria-expanded')).toBe(false);
  });

  it('disables interaction when the [disabled] flag is set', () => {
    host.disabled.set(true);
    fixture.detectChanges();

    clickChevron('fruits');

    expect(host.expandedIds()).toEqual([]);
  });

  it('keeps the node wrappers out of the accessibility tree', () => {
    clickChevron('fruits');

    // Each treeitem sits inside an <ea-tree-node>; without role="none" that
    // wrapper would break the tree-to-treeitem relationship
    const wrappers = fixture.nativeElement.querySelectorAll('ea-tree-node');

    expect(wrappers.length).toBeGreaterThan(0);
    expect(
      Array.from(wrappers).every(
        (el): boolean => (el as HTMLElement).getAttribute('role') === 'none',
      ),
    ).toBe(true);
  });

  describe('Keyboard navigation', () => {
    function press(key: string): void {
      const list = fixture.nativeElement.querySelector('.ea-tree__list') as HTMLElement;
      list.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
      fixture.detectChanges();
    }

    /** The roving tabindex is the user-visible record of which node has focus. */
    function focusedId(): string | null {
      const el: HTMLElement | null = fixture.nativeElement.querySelector(
        '[role="treeitem"][tabindex="0"]',
      );
      return el?.getAttribute('data-treeitem-id') ?? null;
    }

    it('walks visible nodes with ArrowDown and ArrowUp', () => {
      expect(focusedId()).toBe('fruits');

      press('ArrowDown');

      expect(focusedId()).toBe('vegetables');

      press('ArrowUp');

      expect(focusedId()).toBe('fruits');
    });

    it('skips disabled nodes while walking', () => {
      clickChevron('fruits');

      press('ArrowDown');

      expect(focusedId()).toBe('apple');

      // Banana sits between apple and cherry and is disabled
      press('ArrowDown');

      expect(focusedId()).toBe('cherry');
    });

    it('stops at the ends instead of wrapping', () => {
      press('ArrowUp');

      expect(focusedId()).toBe('fruits');

      press('End');
      press('ArrowDown');

      expect(focusedId()).toBe('vegetables');
    });

    it('jumps to the first and last visible node with Home and End', () => {
      clickChevron('vegetables');

      press('End');

      expect(focusedId()).toBe('leafy');

      press('Home');

      expect(focusedId()).toBe('fruits');
    });

    it('expands a collapsed branch with ArrowRight, then steps into it', () => {
      press('ArrowRight');

      expect(host.expandedIds()).toContain('fruits');
      expect(focusedId()).toBe('fruits');

      press('ArrowRight');

      expect(focusedId()).toBe('apple');
    });

    it('steps past a disabled first child when entering a branch', () => {
      host.expandedIds.set(['vegetables', 'leafy']);
      host.nodes.set([
        {
          id: 'vegetables',
          label: 'Vegetables',
          children: [
            { id: 'carrot', label: 'Carrot', disabled: true },
            { id: 'leek', label: 'Leek' },
          ],
        },
      ]);
      fixture.detectChanges();

      press('ArrowRight');

      expect(focusedId()).toBe('leek');
    });

    it('does nothing on ArrowRight from a leaf', () => {
      clickChevron('fruits');
      press('ArrowDown');

      press('ArrowRight');

      expect(focusedId()).toBe('apple');
      expect(host.expandedIds()).toEqual(['fruits']);
    });

    it('stays on an expanded branch on ArrowRight when every child is disabled', () => {
      host.nodes.set([
        {
          id: 'fruits',
          label: 'Fruits',
          children: [{ id: 'banana', label: 'Banana', disabled: true }],
        },
      ]);
      host.expandedIds.set(['fruits']);
      fixture.detectChanges();

      press('ArrowRight');

      expect(focusedId()).toBe('fruits');
      expect(host.expandedIds()).toEqual(['fruits']);
    });

    it('stays on a collapsed root node on ArrowLeft, having no parent to climb to', () => {
      press('ArrowLeft');

      expect(focusedId()).toBe('fruits');
      expect(host.expandedIds()).toEqual([]);
    });

    it('moves the tab stop to the first visible node once the focused one is collapsed out of view', () => {
      clickChevron('vegetables');
      press('End');

      host.expandedIds.set([]);
      fixture.detectChanges();

      expect(focusedId()).toBe('fruits');
      expect(fixture.nativeElement.querySelectorAll('[tabindex="0"]')).toHaveLength(1);
    });

    it('leaves an empty tree without a tab stop and ignores its keys', () => {
      host.nodes.set([]);
      fixture.detectChanges();

      press('ArrowDown');
      press('Enter');

      expect(focusedId()).toBeNull();
      expect(host.selectedId()).toBeNull();
    });

    it('collapses an expanded branch with ArrowLeft, then climbs to the parent', () => {
      clickChevron('fruits');

      press('ArrowLeft');

      expect(host.expandedIds()).not.toContain('fruits');

      clickChevron('fruits');
      press('ArrowDown');
      press('ArrowLeft');

      expect(focusedId()).toBe('fruits');
    });

    it('selects the focused node on Enter and Space', () => {
      press('Enter');

      expect(host.selectedId()).toBe('fruits');

      press('End');
      press(' ');

      expect(host.selectedId()).toBe('vegetables');
    });

    it('ignores keys entirely while disabled', () => {
      host.disabled.set(true);
      fixture.detectChanges();

      press('ArrowRight');
      press('ArrowDown');

      expect(host.expandedIds()).toEqual([]);
      expect(host.selectedId()).toBeNull();
    });

    it('mirrors the horizontal arrows under dir="rtl"', () => {
      const list = fixture.nativeElement.querySelector('.ea-tree__list') as HTMLElement;
      // jsdom does not resolve the dir attribute into a computed direction, so
      // report rtl for the tree itself and let every other lookup through
      vi.spyOn(window, 'getComputedStyle').mockImplementation((el, pseudo) =>
        el === list
          ? ({ direction: 'rtl' } as CSSStyleDeclaration)
          : REAL_GET_COMPUTED_STYLE(el, pseudo),
      );

      // ArrowLeft points towards the child indent in RTL, so it expands
      press('ArrowLeft');

      expect(host.expandedIds()).toContain('fruits');

      press('ArrowRight');

      expect(host.expandedIds()).not.toContain('fruits');
    });

    describe('Typeahead', () => {
      beforeEach(() => {
        vi.useFakeTimers();
        host.expandedIds.set(['fruits', 'vegetables']);
        fixture.detectChanges();
      });

      afterEach(() => {
        vi.useRealTimers();
      });

      it('moves focus to the next visible node whose label starts with a typed letter', () => {
        press('c');

        expect(focusedId()).toBe('cherry');
      });

      it('cycles through matches when the letter is typed again after a pause', () => {
        press('c');
        vi.advanceTimersByTime(500);

        press('c');

        expect(focusedId()).toBe('carrot');

        vi.advanceTimersByTime(500);
        press('c');

        expect(focusedId()).toBe('cherry');
      });

      it('narrows to a longer match as the query grows', () => {
        press('c');
        press('a');

        expect(focusedId()).toBe('carrot');
      });

      it('never lands on a disabled node', () => {
        press('b');

        expect(focusedId()).toBe('fruits');
      });

      it('never lands on a node inside a collapsed branch', () => {
        press('s');

        expect(focusedId()).toBe('fruits');
      });

      it('lets Space extend a query in progress instead of selecting', () => {
        for (const key of ['l', 'e', 'a', 'f', 'y', ' ', 'g']) {
          press(key);
        }

        expect(focusedId()).toBe('leafy');
        expect(host.selectedId()).toBeNull();
      });
    });
  });

  describe('Reactive forms', () => {
    @Component({
      imports: [TreeComponent, ReactiveFormsModule],
      template: `
        <ea-tree
          [nodes]="nodes"
          [formControl]="control" />
      `,
    })
    class FormHostComponent {
      nodes = SAMPLE_TREE;
      control = new FormControl<string | null>('apple');
    }

    let formFixture: ComponentFixture<FormHostComponent>;
    let formHost: FormHostComponent;

    function getFormItem(id: string): HTMLElement | null {
      const root: HTMLElement = formFixture.nativeElement;
      return root.querySelector<HTMLElement>(`[data-treeitem-id="${id}"]`);
    }

    function clickFormRow(id: string): void {
      const row = getFormItem(id)?.querySelector<HTMLElement>(
        ':scope > .ea-tree-node__row',
      );
      if (!row) {
        throw new Error(`No row for ${id}`);
      }
      row.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      formFixture.detectChanges();
    }

    function selectedIds(): string[] {
      const root: HTMLElement = formFixture.nativeElement;
      return Array.from(
        root.querySelectorAll<HTMLElement>('[role="treeitem"][aria-selected="true"]'),
        item => item.dataset['treeitemId'] ?? '',
      );
    }

    beforeEach(async () => {
      formFixture = TestBed.createComponent(FormHostComponent);
      formHost = formFixture.componentInstance;
      formFixture.detectChanges();
      await formFixture.whenStable();
      formFixture.detectChanges();
    });

    afterEach(() => {
      formFixture.destroy();
    });

    it('selects the node the form control holds and expands its branch', () => {
      expect(selectedIds()).toEqual(['apple']);
    });

    it('selects nothing once the form control is reset to null', () => {
      formHost.control.reset();
      formFixture.detectChanges();

      expect(selectedIds()).toEqual([]);
    });

    it('reports a picked node to the form control and marks it touched and dirty', () => {
      clickFormRow('cherry');

      expect(formHost.control.value).toBe('cherry');
      expect(formHost.control.touched).toBe(true);
      expect(formHost.control.dirty).toBe(true);
    });

    it('marks the form control touched but not dirty when the selected node is picked again', () => {
      clickFormRow('apple');

      expect(formHost.control.touched).toBe(true);
      expect(formHost.control.dirty).toBe(false);
    });

    it('locks the tree while the form control is disabled', () => {
      formHost.control.disable();
      formFixture.detectChanges();

      clickFormRow('cherry');

      const root: HTMLElement = formFixture.nativeElement;
      expect(formHost.control.value).toBe('apple');
      expect(root.querySelector('[role="tree"]')?.getAttribute('aria-disabled')).toBe(
        'true',
      );
      expect(getFormItem('cherry')?.getAttribute('aria-disabled')).toBe('true');
    });

    it('unlocks again once the form control is re-enabled', () => {
      formHost.control.disable();
      formFixture.detectChanges();

      formHost.control.enable();
      formFixture.detectChanges();
      clickFormRow('cherry');

      expect(formHost.control.value).toBe('cherry');
    });

    it('marks the form control touched when focus leaves the tree', () => {
      getFormItem('apple')?.dispatchEvent(
        new FocusEvent('focusout', { bubbles: true, relatedTarget: document.body }),
      );

      expect(formHost.control.touched).toBe(true);
    });

    it('keeps the form control untouched while focus moves within the tree', () => {
      getFormItem('apple')?.dispatchEvent(
        new FocusEvent('focusout', {
          bubbles: true,
          relatedTarget: getFormItem('cherry'),
        }),
      );

      expect(formHost.control.touched).toBe(false);
    });
  });
});

@Component({
  imports: [TreeComponent],
  template: `
    <ea-tree
      [id]="'files'"
      [nodes]="nodes"
      [label]="label()"
      [hint]="hint()"
      [errorMsg]="errorMsg()"
      [required]="required()"
      [readonly]="readonly()"
      [aria-labelledby]="labelledby()"
      [(selectedId)]="selectedId"
      [(expandedIds)]="expandedIds" />
  `,
})
class FieldHostComponent {
  nodes = SAMPLE_TREE;
  label = signal<string | undefined>('Groceries');
  hint = signal<string | undefined>(undefined);
  errorMsg = signal<string | undefined>(undefined);
  required = signal(false);
  readonly = signal(false);
  labelledby = signal<string | undefined>(undefined);
  selectedId = signal<string | null>(null);
  expandedIds = signal<readonly string[]>(['fruits']);
}

describe('TreeComponent field', () => {
  let fixture: ComponentFixture<FieldHostComponent>;
  let host: FieldHostComponent;

  function root(): HTMLElement {
    return fixture.nativeElement;
  }

  function tree(): HTMLElement {
    return root().querySelector<HTMLElement>('[role="tree"]')!;
  }

  function describedText(): string {
    return (tree().getAttribute('aria-describedby') ?? '')
      .split(' ')
      .map(id => root().querySelector(`[id="${id}"]`)?.textContent?.trim())
      .join(' | ');
  }

  function clickRow(id: string): void {
    root()
      .querySelector<HTMLElement>(`[data-treeitem-id="${id}"] > .ea-tree-node__row`)!
      .dispatchEvent(new MouseEvent('click', { bubbles: true }));
    fixture.detectChanges();
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FieldHostComponent],
    }).compileComponents();
    fixture = TestBed.createComponent(FieldHostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('names the tree with its visible label', () => {
    const labelId = tree().getAttribute('aria-labelledby');

    expect(root().querySelector(`[id="${labelId}"]`)?.textContent).toContain('Groceries');
    expect(tree().hasAttribute('aria-label')).toBe(false);
  });

  it('prefers aria-labelledby over the visible label', () => {
    host.labelledby.set('outside-label');

    fixture.detectChanges();

    expect(tree().getAttribute('aria-labelledby')).toBe('outside-label');
  });

  it('describes the tree with its hint', () => {
    host.hint.set('Pick one item');

    fixture.detectChanges();

    expect(describedText()).toBe('Pick one item');
    expect(tree().hasAttribute('aria-invalid')).toBe(false);
  });

  it('shows an error in place of the hint and flags the tree invalid', () => {
    host.hint.set('Pick one item');
    host.errorMsg.set('Choose an item');

    fixture.detectChanges();

    expect(describedText()).toContain('Choose an item');
    expect(root().textContent).not.toContain('Pick one item');
    expect(tree().getAttribute('aria-invalid')).toBe('true');
  });

  it('marks a required tree', () => {
    host.required.set(true);

    fixture.detectChanges();

    expect(tree().getAttribute('aria-required')).toBe('true');
  });

  describe('readonly', () => {
    beforeEach(() => {
      host.readonly.set(true);
      fixture.detectChanges();
    });

    it('announces the read-only state through a note rather than aria-readonly', () => {
      expect(describedText()).toBe('Read-only');
      expect(tree().hasAttribute('aria-readonly')).toBe(false);
    });

    it('keeps the selection when a node is clicked', () => {
      clickRow('apple');

      expect(host.selectedId()).toBeNull();
    });

    it('keeps the selection on Enter', () => {
      clickRow('apple');

      tree().dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
      fixture.detectChanges();

      expect(host.selectedId()).toBeNull();
    });

    it('still expands and collapses branches', () => {
      clickRow('vegetables');

      expect(host.expandedIds()).toContain('vegetables');
    });
  });
});
