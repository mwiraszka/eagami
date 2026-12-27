import type { Type } from '@angular/core';

/**
 * Common option shape used by the select-like form controls (dropdown,
 * autocomplete, multi-select, segmented).
 */
export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
  /** Icon component shown before the label in a dropdown, autocomplete or multi-select. */
  icon?: Type<unknown>;
  /** Line of detail shown under the label, and read out after it, in a dropdown, autocomplete or multi-select. */
  description?: string;
}

/**
 * A section of a select-like option list. A group carrying a `label` renders a
 * non-interactive heading above its options; one without renders as a rule
 * separating it from the section before it.
 */
export interface SelectOptionGroup {
  label?: string;
  options: readonly SelectOption[];
}

/** Option list accepted by select-like controls: flat, or split into groups. */
export type SelectOptions = readonly SelectOption[] | readonly SelectOptionGroup[];

/** Whether the consumer supplied groups rather than a flat option list. */
export function isGrouped(
  options: SelectOptions,
): options is readonly SelectOptionGroup[] {
  const first = options[0];
  return first !== undefined && 'options' in first;
}
