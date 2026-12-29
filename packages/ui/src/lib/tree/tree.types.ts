import type { Type } from '@angular/core';

/**
 * A single node in an `<ea-tree>` hierarchy.
 *
 * `id` must be unique across the entire tree (not just within siblings); it
 * drives selection state, expansion state, and keyboard focus.
 */
export interface TreeNode<T = unknown> {
  /** Stable, unique identifier for the node. */
  id: string;

  /** Text label rendered for the node. */
  label: string;

  /** Child nodes. Omit (or empty array) to render as a leaf. */
  children?: readonly TreeNode<T>[];

  /**
   * Marks a node whose `children` are yet to be fetched, so it can be expanded without
   * them: the tree then fires `loadChildren` and shows a spinner until `children` is
   * set. An empty array makes it a leaf after all.
   */
  hasChildren?: boolean;

  /** Optional leading-icon component class (e.g. `FolderIconComponent`). */
  icon?: Type<unknown>;

  /** When true, the node is skipped by keyboard navigation and cannot be selected. */
  disabled?: boolean;

  /** Arbitrary consumer-defined payload, passed through to `(nodeClick)`. */
  data?: T;
}

// Whether the node waits for children the app has not fetched yet
export function isUnloaded(node: TreeNode): boolean {
  return !!node.hasChildren && node.children === undefined;
}

// Whether the node can be expanded
export function isBranch(node: TreeNode): boolean {
  return isUnloaded(node) || (node.children?.length ?? 0) > 0;
}

/**
 * Internal helper: walks a tree depth-first, yielding every node along with
 * its parent chain. Used by `<ea-tree>` for keyboard navigation and lookup.
 */
export function* walkTree<T>(
  nodes: readonly TreeNode<T>[],
  ancestors: readonly TreeNode<T>[] = [],
): Generator<{ node: TreeNode<T>; ancestors: readonly TreeNode<T>[] }> {
  for (const node of nodes) {
    yield { node, ancestors };
    if (node.children?.length) {
      yield* walkTree(node.children, [...ancestors, node]);
    }
  }
}

/**
 * Returns the flat list of currently-visible node ids, in tab order. A node
 * is visible iff every ancestor up to the root is in `expandedIds`.
 */
export function visibleNodeIds<T>(
  nodes: readonly TreeNode<T>[],
  expandedIds: ReadonlySet<string>,
): string[] {
  const out: string[] = [];
  const visit = (list: readonly TreeNode<T>[]) => {
    for (const node of list) {
      out.push(node.id);
      if (node.children?.length && expandedIds.has(node.id)) {
        visit(node.children);
      }
    }
  };
  visit(nodes);
  return out;
}

/** Checkbox state of a node in a `multiple` tree; `mixed` is a branch with only some of its nodes ticked. */
export type TreeCheck = boolean | 'mixed';

// Works out every node's checkbox from the ticked ids. A ticked branch ticks all that is
// in it, and a branch is otherwise what its children add up to.
export function treeChecks<T>(
  nodes: readonly TreeNode<T>[],
  selectedIds: ReadonlySet<string>,
): Map<string, TreeCheck> {
  const checks = new Map<string, TreeCheck>();
  const visit = (node: TreeNode<T>, inTicked: boolean): TreeCheck => {
    const ticked = inTicked || selectedIds.has(node.id);
    const children = (node.children ?? []).map(child => visit(child, ticked));
    let check: TreeCheck = ticked;
    if (children.length > 0) {
      const all = children.every(child => child === true);
      check = all || (children.some(child => child !== false) ? 'mixed' : false);
    }
    checks.set(node.id, check);
    return check;
  };
  nodes.forEach(node => visit(node, false));
  return checks;
}

// The leaves a click on the node can change: its own, short of any disabled part
export function enabledLeafIds<T>(node: TreeNode<T>): string[] {
  if (node.disabled) {
    return [];
  }
  return node.children?.length ? node.children.flatMap(enabledLeafIds) : [node.id];
}
