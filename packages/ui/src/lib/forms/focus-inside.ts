const FOCUS_TARGET =
  ':is(button, input, select, textarea, [tabindex]):not(:disabled, [tabindex="-1"])';

/**
 * Focuses the control a form component renders, since its host can't take focus:
 * the chosen radio of a group, or else the first control past any help button in
 * the label.
 */
export function focusInside(host: HTMLElement, options?: FocusOptions): void {
  const targets = Array.from(host.querySelectorAll<HTMLElement>(FOCUS_TARGET)).filter(
    element => !element.closest('ea-field-label'),
  );
  const target =
    targets.find(element => element.matches('input[type="radio"]:checked')) ?? targets[0];
  target?.focus(options);
}
