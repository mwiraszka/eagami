import { type SelectOptions, isGrouped } from '@eagami/ui';

import { DestroyRef, type Signal, computed, inject, signal } from '@angular/core';

import type { PlaygroundKnob } from './knob';

/** How long a demo's stand-in for a server takes to answer. */
export const LOADING_TIME_KNOB: PlaygroundKnob = {
  name: 'loadingTime',
  control: 'number',
  options: [],
  default: 1200,
  min: 0,
  max: 10000,
  maxLength: 5,
  demoOnly: true,
};

/** Stands in for a server that searches a demo's options. */
export interface DemoServer {
  /** The options that matched the last search, and none while the next is on its way. */
  results: Signal<SelectOptions>;
  searching: Signal<boolean>;
  search: (text: string) => void;
}

export function injectDemoServer(
  options: Signal<SelectOptions>,
  loadingTime: () => number,
): DemoServer {
  const text = signal('');
  const searching = signal(false);
  let request: ReturnType<typeof setTimeout> | undefined;
  inject(DestroyRef).onDestroy(() => clearTimeout(request));

  const results = computed<SelectOptions>(() => {
    if (searching()) {
      return [];
    }
    const query = text().trim().toLocaleLowerCase();
    const all = options();
    const matches = ({ label }: { label: string }): boolean =>
      label.toLocaleLowerCase().includes(query);
    return isGrouped(all)
      ? all
          .map(group => ({ ...group, options: group.options.filter(matches) }))
          .filter(group => group.options.length > 0)
      : all.filter(matches);
  });

  return {
    results,
    searching: searching.asReadonly(),
    search: next => {
      clearTimeout(request);
      searching.set(true);
      request = setTimeout(() => {
        text.set(next);
        searching.set(false);
      }, loadingTime());
    },
  };
}
