import type { PlaygroundKnob } from './knob';

/**
 * Builds a docs-only playground knob for a component's projected text content
 * (rendered via `<ng-content>`, so it has no matching input). The demo renders
 * the value as the element's content, and the snippet emits it as inner text
 * rather than an attribute.
 */
export function textKnob(text: string): PlaygroundKnob {
  return {
    name: 'text',
    control: 'content',
    options: [],
    default: text,
  };
}

/**
 * Builds a docs-only knob for a piece of text the demo projects into one of the
 * component's slots, such as a dialog's header. The demo writes it into the
 * snippet's markup itself.
 */
export function demoTextKnob(name: string): PlaygroundKnob {
  return { name, control: 'text', options: [], default: '', demoOnly: true };
}
