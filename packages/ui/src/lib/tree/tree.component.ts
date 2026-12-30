import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  type Signal,
  computed,
  effect,
  forwardRef,
  inject,
  input,
  model,
  output,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { type ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

import { isRtl } from '../direction';
import { LabelledFieldControlBase } from '../field/field-base.directive';
import { FieldLabelComponent } from '../field/field-label.component';
import { FieldMessagesComponent } from '../field/field-messages.component';
import { injectControlErrorState } from '../forms/control-error-state';
import { EagamiI18nService } from '../i18n/i18n.service';
import { type EaSize } from '../sizes';
import { Typeahead } from '../typeahead';
import { uniqueId } from '../unique-id';
import { TreeNodeComponent } from './tree-node.component';
import {
  type TreeCheck,
  type TreeNode,
  enabledLeafIds,
  isBranch,
  isUnloaded,
  treeChecks,
  visibleNodeIds,
  walkTree,
} from './tree.types';

export type TreeSize = EaSize;

function hasShortcutKey(event: KeyboardEvent): boolean {
  return (event.ctrlKey || event.metaKey) && !event.altKey && !event.shiftKey;
}

/**
 * `<ea-tree>` renders a hierarchical treeview with full
 * keyboard navigation (Arrow keys, Home, End, Enter / Space, and typeahead
 * on node labels). Selection and expansion state are model signals: pass
 * `[selectedId]` / `[expandedIds]` to control them, or bind
 * `[(selectedId)]` / `[(expandedIds)]` for two-way sync. Integrates with
 * Angular forms via `ControlValueAccessor`, with the selected id as the form
 * value, and takes the shared field label, hint and error inputs.
 *
 * One node is selected at a time, or with `multiple` each node takes a checkbox:
 * ticking a branch ticks everything in it, a branch with only some of its nodes
 * ticked shows a mixed state, and the ticked ids are `selectedIds` and the form
 * value.
 *
 * A node can hold back its children until it is opened: mark it `hasChildren`, and
 * fetch them on `loadChildren`.
 *
 * The component implements the ARIA `tree` pattern:
 * - The outer `<ul>` carries `role="tree"`
 * - Each node is a `<li role="treeitem">` with `aria-level`, `aria-posinset`,
 *   `aria-setsize`, `aria-expanded` (branches only), and `aria-selected`,
 *   or `aria-checked` with `multiple`
 * - Roving tabindex: only the currently-focused node has `tabindex="0"`
 */
@Component({
  selector: 'ea-tree',
  templateUrl: './tree.component.html',
  styleUrl: './tree.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // The name belongs on the inner element that forwards it, not on the host element
  host: {
    '[attr.aria-label]': 'null',
    '[attr.aria-labelledby]': 'null',
  },
  imports: [FieldLabelComponent, FieldMessagesComponent, TreeNodeComponent],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => TreeComponent),
      multi: true,
    },
  ],
})
export class TreeComponent
  extends LabelledFieldControlBase
  implements ControlValueAccessor
{
  private readonly hostEl = inject<ElementRef<HTMLElement>>(ElementRef);
  protected readonly i18n = inject(EagamiI18nService);

  readonly nodes = input.required<readonly TreeNode[]>();

  readonly id = input<string>(uniqueId('ea-tree'));

  readonly size = input<TreeSize>('md');

  readonly disabled = input<boolean>(false);

  /** Keeps the nodes focusable and expandable while blocking selection changes, unlike `disabled`. */
  readonly readonly = input<boolean>(false);

  /** Gives every node a checkbox, so several can be ticked at once. */
  readonly multiple = input<boolean>(false);

  /**
   * Ids of the ticked nodes of a `multiple` tree, in tree order: a branch is listed
   * along with everything in it once all of that is ticked. Listing a branch alone
   * ticks everything in it.
   */
  readonly selectedIds = model<readonly string[]>([]);

  /** Currently-selected node id. `null` means nothing is selected. */
  readonly selectedId = model<string | null>(null);

  /** Ids of currently-expanded branch nodes. */
  readonly expandedIds = model<readonly string[]>([]);

  /** Optional aria-label for the tree itself. */
  readonly ariaLabel = input<string | undefined>(undefined, { alias: 'aria-label' });

  /** Space-separated ids of the elements whose text names the tree, such as a label outside the component. */
  readonly ariaLabelledby = input<string | undefined>(undefined, {
    alias: 'aria-labelledby',
  });

  readonly nodeClick = output<TreeNode>();

  /**
   * Fires when a node with `hasChildren` but no `children` yet is expanded. Fetch them
   * and set the node's `children` in `nodes`; should that fail, take the node out of
   * `expandedIds` and expanding it again asks once more.
   */
  readonly loadChildren = output<TreeNode>();

  private readonly _formDisabled = signal(false);
  private onChange: (value: string | readonly string[] | null) => void = () => {};
  private onTouched: () => void = () => {};

  protected readonly isDisabled = computed(() => this.disabled() || this._formDisabled());
  protected readonly isReadonly = computed(() => this.readonly() && !this.isDisabled());

  private readonly errorState = injectControlErrorState({
    errorMsg: this.errorMsg,
    errorMessages: this.errorMessages,
    showErrorsOn: this.showErrorsOn,
  });
  protected readonly errorText = this.errorState.error;
  protected readonly hasError = this.errorState.hasError;
  protected readonly showHint = computed(() => !!this.hint() && !this.hasError());

  protected readonly labelId = computed(() => `${this.id()}-label`);
  protected readonly readonlyId = computed(() => `${this.id()}-readonly`);
  protected readonly describedBy = computed(() => {
    const ids: string[] = [];
    if (this.hasError()) {
      ids.push(`${this.id()}-error`);
    } else if (this.showHint()) {
      ids.push(`${this.id()}-hint`);
    }
    if (this.isReadonly()) {
      ids.push(this.readonlyId());
    }
    return ids.length > 0 ? ids.join(' ') : null;
  });

  private readonly listEl = viewChild<ElementRef<HTMLElement>>('listEl');

  private readonly _focusedId = signal<string | null>(null);

  private readonly typeahead = new Typeahead();

  protected readonly expandedSet: Signal<ReadonlySet<string>> = computed(
    () => new Set(this.expandedIds()),
  );

  // The expanded nodes in view whose children have yet to arrive
  private readonly loadingIds = computed<readonly string[]>(() =>
    visibleNodeIds(this.nodes(), this.expandedSet()).filter(id => {
      const node = this.expandedSet().has(id) ? this.findNode(id) : null;
      return !!node && isUnloaded(node);
    }),
  );
  private requestedIds: readonly string[] = [];
  protected readonly loadStatus = signal('');

  /** Checkbox state of every node, or null in a tree that selects one node at a time. */
  protected readonly checks: Signal<ReadonlyMap<string, TreeCheck> | null> = computed(
    () =>
      this.multiple() ? treeChecks(this.nodes(), new Set(this.selectedIds())) : null,
  );

  /**
   * The node id currently driving the roving tabindex. Defaults to the first
   * visible node if nothing has been focused yet, so Tab-into-tree lands on a
   * sensible target.
   */
  protected readonly focusedId = computed(() => {
    const explicit = this._focusedId();
    if (explicit) {
      // If the previously-focused node has been hidden (a parent collapsed),
      // fall back to the first visible node so Tab still lands somewhere.
      const visible = visibleNodeIds(this.nodes(), this.expandedSet());
      if (visible.includes(explicit)) {
        return explicit;
      }
    }
    const visible = visibleNodeIds(this.nodes(), this.expandedSet());
    return visible[0] ?? null;
  });

  protected readonly hostClasses = computed(() => [
    'ea-tree',
    this.isDisabled() ? 'ea-tree--disabled' : '',
  ]);

  /** Ids from the root down to the selected node, itself last. */
  private readonly selectedPath = computed<readonly string[]>(
    () => {
      const id = this.selectedId();
      return id ? [...this.findAncestorIds(id), id] : [];
    },
    { equal: (a, b) => a.length === b.length && a.every((id, i) => id === b[i]) },
  );

  constructor() {
    super();
    effect(() => {
      const loading = this.loadingIds();
      untracked(() => this.followLoading(loading));
    });
    /* When the consumer passes a `selectedId` for a node that is not yet
       expanded into view, expand the chain so the selection becomes visible.
       Only runs when the selection or its place in the tree changes, which
       leaves the user free to collapse a branch that holds it. */
    effect(() => {
      const ancestors = this.selectedPath().slice(0, -1);
      const expanded = untracked(this.expandedIds);
      const folded = ancestors.filter(id => !expanded.includes(id));
      if (folded.length > 0) {
        this.expandedIds.set([...expanded, ...folded]);
      }
    });
  }

  writeValue(val: string | readonly string[] | null | undefined): void {
    this.selectedId.set(typeof val === 'string' ? val : null);
    this.selectedIds.set(typeof val === 'string' ? [] : (val ?? []));
  }

  registerOnChange(fn: (value: string | readonly string[] | null) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this._formDisabled.set(isDisabled);
  }

  protected onNodeSelect(node: TreeNode): void {
    if (this.isDisabled() || node.disabled) {
      return;
    }
    this._focusedId.set(node.id);
    if (this.readonly()) {
      return;
    }
    if (this.multiple()) {
      const leaves = enabledLeafIds(node);
      this.tick(leaves, !this.allTicked(leaves));
      this.onTouched();
      this.nodeClick.emit(node);
      return;
    }
    const changed = this.selectedId() !== node.id;
    this.selectedId.set(node.id);
    if (changed) {
      this.onChange(node.id);
    }
    this.onTouched();
    this.nodeClick.emit(node);
  }

  // Asks for the children of nodes newly waiting for them, and announces those that came
  private followLoading(loading: readonly string[]): void {
    const before = this.requestedIds;
    this.requestedIds = loading;
    const messages = this.i18n.messages().tree;
    for (const id of before.filter(previous => !loading.includes(previous))) {
      const node = this.findNode(id);
      this.loadStatus.set(
        node?.children ? messages.loaded(node.label, node.children.length) : '',
      );
    }
    for (const id of loading.filter(next => !before.includes(next))) {
      const node = this.findNode(id);
      if (node) {
        this.loadStatus.set(messages.loading(node.label));
        this.loadChildren.emit(node);
      }
    }
  }

  private allTicked(leafIds: readonly string[]): boolean {
    return leafIds.every(id => this.checks()?.get(id) === true);
  }

  // Sets the given leaves and derives the branches from them again. An id with no node,
  // such as one yet to be loaded, is left as it is.
  private tick(leafIds: readonly string[], on: boolean): void {
    const checks = this.checks();
    if (!checks || leafIds.length === 0) {
      return;
    }
    const ticked = new Set<string>();
    for (const { node } of walkTree(this.nodes())) {
      if (!node.children?.length && checks.get(node.id) === true) {
        ticked.add(node.id);
      }
    }
    for (const id of leafIds) {
      if (on) {
        ticked.add(id);
      } else {
        ticked.delete(id);
      }
    }
    const next = treeChecks(this.nodes(), ticked);
    const known = Array.from(walkTree(this.nodes()), ({ node }) => node.id);
    const ids = [
      ...known.filter(id => next.get(id) === true),
      ...this.selectedIds().filter(id => !checks.has(id)),
    ];
    this.selectedIds.set(ids);
    this.onChange(ids);
  }

  protected onNodeToggle(id: string): void {
    if (this.isDisabled()) {
      return;
    }
    const current = new Set(this.expandedIds());
    if (current.has(id)) {
      current.delete(id);
    } else {
      current.add(id);
    }
    this.expandedIds.set(Array.from(current));
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (this.isDisabled()) {
      return;
    }

    const visible = visibleNodeIds(this.nodes(), this.expandedSet()).filter(
      id => !this.isNodeDisabled(id),
    );
    if (visible.length === 0) {
      return;
    }

    const currentId = this.focusedId();
    const currentIdx = currentId ? visible.indexOf(currentId) : -1;

    if (this.multiple() && event.key.toLowerCase() === 'a' && hasShortcutKey(event)) {
      event.preventDefault();
      if (!this.readonly()) {
        const leaves = this.nodes().flatMap(enabledLeafIds);
        this.tick(leaves, !this.allTicked(leaves));
      }
      return;
    }

    if (this.typeahead.accepts(event)) {
      event.preventDefault();
      const labels = visible.map(id => this.findNode(id)?.label ?? null);
      const idx = this.typeahead.match(event.key, labels, currentIdx);
      if (idx >= 0) {
        this.focusNode(visible[idx]);
      }
      return;
    }

    // In RTL the horizontal arrows swap: the arrow pointing towards the child
    // indent expands, the one pointing towards the root collapses
    const rtl = isRtl(event.currentTarget as Element);
    let key = event.key;
    if (rtl && key === 'ArrowRight') {
      key = 'ArrowLeft';
    } else if (rtl && key === 'ArrowLeft') {
      key = 'ArrowRight';
    }

    switch (key) {
      case 'ArrowDown': {
        event.preventDefault();
        const next = visible[Math.min(currentIdx + 1, visible.length - 1)];
        this.focusNode(next);
        this.extendTo(next, currentId, event);
        break;
      }
      case 'ArrowUp': {
        event.preventDefault();
        const prev = visible[Math.max(currentIdx - 1, 0)];
        this.focusNode(prev);
        this.extendTo(prev, currentId, event);
        break;
      }
      case 'Home': {
        event.preventDefault();
        this.focusNode(visible[0]);
        break;
      }
      case 'End': {
        event.preventDefault();
        this.focusNode(visible[visible.length - 1]);
        break;
      }
      case 'ArrowRight': {
        event.preventDefault();
        if (!currentId) {
          return;
        }
        const node = this.findNode(currentId);
        if (!node) {
          return;
        }
        const hasChildren = isBranch(node);
        if (!hasChildren) {
          return;
        }
        if (!this.expandedSet().has(currentId)) {
          this.onNodeToggle(currentId);
        } else if (node.children && node.children.length > 0) {
          const firstChild = node.children.find(c => !c.disabled);
          if (firstChild) {
            this.focusNode(firstChild.id);
          }
        }
        break;
      }
      case 'ArrowLeft': {
        event.preventDefault();
        if (!currentId) {
          return;
        }
        const node = this.findNode(currentId);
        if (!node) {
          return;
        }
        const hasChildren = isBranch(node);
        if (hasChildren && this.expandedSet().has(currentId)) {
          this.onNodeToggle(currentId);
        } else {
          const parentId = this.findParentId(currentId);
          if (parentId) {
            this.focusNode(parentId);
          }
        }
        break;
      }
      case 'Enter':
      case ' ': {
        event.preventDefault();
        if (!currentId) {
          return;
        }
        const node = this.findNode(currentId);
        if (node) {
          this.onNodeSelect(node);
        }
        break;
      }
    }
  }

  // Shift with an arrow key ticks or unticks the node it moves to
  private extendTo(id: string, from: string | null, event: KeyboardEvent): void {
    const node = this.findNode(id);
    if (this.multiple() && event.shiftKey && id !== from && node) {
      this.onNodeSelect(node);
    }
  }

  protected onTreeFocus(event: FocusEvent): void {
    /* Track focus changes inside the tree so clicking a node updates the
       roving tabindex. Skip if focus moved outside the tree (relatedTarget
       is the next focus owner). */
    const target = event.target as HTMLElement | null;
    const itemId = target?.dataset['treeitemId'];
    if (itemId) {
      this._focusedId.set(itemId);
    }
  }

  protected onTreeFocusOut(event: FocusEvent): void {
    if (
      event.relatedTarget instanceof Node &&
      this.hostEl.nativeElement.contains(event.relatedTarget)
    ) {
      return;
    }
    this.onTouched();
  }

  private focusNode(id: string): void {
    this._focusedId.set(id);
    queueMicrotask(() => {
      const el = this.hostEl.nativeElement.querySelector<HTMLElement>(
        `[data-treeitem-id="${CSS.escape(id)}"]`,
      );
      el?.focus();
    });
  }

  private findNode(id: string): TreeNode | null {
    for (const { node } of walkTree(this.nodes())) {
      if (node.id === id) {
        return node;
      }
    }
    return null;
  }

  private findParentId(id: string): string | null {
    for (const { node, ancestors } of walkTree(this.nodes())) {
      if (node.id === id) {
        return ancestors[ancestors.length - 1]?.id ?? null;
      }
    }
    return null;
  }

  private findAncestorIds(id: string): string[] {
    for (const { node, ancestors } of walkTree(this.nodes())) {
      if (node.id === id) {
        return ancestors.map(a => a.id);
      }
    }
    return [];
  }

  private isNodeDisabled(id: string): boolean {
    if (this.isDisabled()) {
      return true;
    }
    const node = this.findNode(id);
    return !!node?.disabled;
  }
}
