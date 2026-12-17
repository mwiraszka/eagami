import type { ComponentKnobs } from '@eagami/ui-knobs';

import { type WritableSignal, inject, linkedSignal, untracked } from '@angular/core';

import { WebI18nService } from '@app/i18n/web-i18n.service';
import type { WebMessages } from '@app/i18n/web-messages.types';

import {
  type KnobState,
  type KnobValue,
  type PlaygroundKnob,
  initialKnobState,
} from './knob';

/** A demo's editable content, with a way back to the samples it started from. */
export interface DemoState<T> extends WritableSignal<T> {
  reset(): void;
}

/**
 * Holds content a visitor edits in a demo. It starts from sample content, and
 * goes back to it on reset or when a change of language translates it.
 */
export function demoState<T>(seed: () => T): DemoState<T> {
  const state = linkedSignal(seed);
  return Object.assign(state, { reset: () => state.set(untracked(seed)) });
}

/**
 * Holds the values of a demo's knobs, starting from the component's localized
 * `knobDefaults`. The knob specs ship with the library and are shared with
 * Storybook, so their English sample text is translated here rather than at the
 * source.
 *
 * @param samples Starting values the demo takes from elsewhere, by knob name.
 */
export function injectKnobState<S extends KnobState>(
  slug: string,
  knobs: PlaygroundKnob[],
  spec: ComponentKnobs,
  samples?: (messages: WebMessages) => Readonly<Record<string, KnobValue>>,
): DemoState<S> {
  const { messages } = inject(WebI18nService);
  return demoState(
    () =>
      initialKnobState(knobs, spec, {
        ...messages().ui.component.playground.knobDefaults[slug],
        ...samples?.(messages()),
      }) as S,
  );
}
