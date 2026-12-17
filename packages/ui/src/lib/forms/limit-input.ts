/**
 * Input transform for a numeric limit that has a default of its own.
 *
 * Signal Forms binds a field's `min`, `max` and `minLength` to the inputs of the
 * same name and leaves them `undefined` until a validator sets one, so an unset
 * limit falls back to the control's default.
 */
export function limitOr(fallback: number): (value: unknown) => number {
  return value => (typeof value === 'number' ? value : fallback);
}
