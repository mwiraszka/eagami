import {
  ChangeDetectionStrategy,
  Component,
  type ElementRef,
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

import { LabelledFieldControlBase } from '../field/field-base.directive';
import { FieldLabelComponent } from '../field/field-label.component';
import { FieldMessagesComponent } from '../field/field-messages.component';
import { injectControlErrorState } from '../forms/control-error-state';
import { EagamiI18nService } from '../i18n/i18n.service';
import { type EaSize } from '../sizes';
import { uniqueId } from '../unique-id';

/** Visual size of the number input. */
export type NumberInputSize = EaSize;

const DEFAULT_CHARS = 6;

/**
 * Numeric field with min/max/step bounds, native arrow-key stepping, and
 * the standard label, hint, and error chrome. The native input carries the
 * `spinbutton` role, so arrow keys step it; the steppers are pointer
 * affordances. A unit or currency can be projected beside the number via the
 * `prefix` and `suffix` slots. Integrates with Angular forms via
 * `ControlValueAccessor`.
 */
@Component({
  selector: 'ea-number-input',
  templateUrl: './number-input.component.html',
  styleUrl: './number-input.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[attr.aria-label]': 'null',
    '[attr.aria-labelledby]': 'null',
  },
  imports: [FieldLabelComponent, FieldMessagesComponent],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => NumberInputComponent),
      multi: true,
    },
  ],
})
export class NumberInputComponent
  extends LabelledFieldControlBase
  implements ControlValueAccessor
{
  readonly inputEl = viewChild<ElementRef<HTMLInputElement>>('inputEl');
  protected readonly i18n = inject(EagamiI18nService);

  /** Placeholder shown while the field is empty. */
  readonly placeholder = input<string>('');
  /** Visual size of the field. */
  readonly size = input<NumberInputSize>('md');
  /** Disables the field. */
  readonly disabled = input<boolean>(false);
  /** Renders the field read-only. */
  readonly readonly = input<boolean>(false);
  /** Minimum value; typed values are clamped to it on blur and the steppers respect it. */
  readonly min = input<number | undefined>(undefined);
  /** Maximum value; typed values are clamped to it on blur. */
  readonly max = input<number | undefined>(undefined);
  /** Amount each arrow-key step adds or subtracts. */
  readonly step = input<number>(1);
  /**
   * Fixed number of decimals, such as 2 for `4.50`. The value is rounded to them
   * when the user leaves the field, and always shown with all of them.
   */
  readonly decimals = input<number | undefined>(undefined);
  /**
   * Caps how many characters the field accepts, counting the digits, the minus
   * sign, and the decimal point. Also sets how wide the field renders; without
   * it the field is six characters wide, plus any fixed `decimals`.
   */
  readonly maxDigits = input<number | undefined>(undefined);
  /** Whether negative values are allowed; when `false` the value floors at 0. */
  readonly allowNegative = input<boolean>(true);
  /** Accessible name for the field when no visible `label` is set. */
  readonly ariaLabel = input<string | undefined>(undefined, { alias: 'aria-label' });
  /** Space-separated ids of the elements whose text names the field, such as a label outside the component. */
  readonly ariaLabelledby = input<string | undefined>(undefined, {
    alias: 'aria-labelledby',
  });
  /** `id` applied to the native input and label `for`; auto-generated when omitted. */
  readonly id = input<string>(uniqueId('ea-number-input'));

  /** Current field value; `null` when empty. Two-way bindable via `[(value)]`. */
  readonly value = model<number | null>(null);

  /** Fires with the new value whenever it changes. */
  readonly changed = output<number | null>();
  /** Fires when the input receives focus. */
  readonly focused = output<FocusEvent>();
  /** Fires when the input loses focus. */
  readonly blurred = output<FocusEvent>();

  readonly isFocused = signal(false);
  private readonly _formDisabled = signal(false);

  // An arrow key reports its step as the same `input` event that typing does
  private isStepping = false;

  private onChange: (value: number | null) => void = () => {};
  private onTouched: () => void = () => {};

  readonly isDisabled = computed(() => this.disabled() || this._formDisabled());
  readonly isInteractive = computed(() => !this.isDisabled() && !this.readonly());

  // The lower bound actually enforced: `min` normally, but floored at 0 when
  // negatives are disallowed (even if `min` was set lower).
  readonly effectiveMin = computed<number | undefined>(() => {
    const min = this.min();
    if (this.allowNegative()) {
      return min;
    }
    return min == null ? 0 : Math.max(min, 0);
  });

  // Leaves the default width as wide for the whole part as without decimals
  protected readonly chars = computed(() => {
    const decimals = this.decimals();
    return this.maxDigits() ?? (decimals ? DEFAULT_CHARS + 1 + decimals : DEFAULT_CHARS);
  });

  // The browser holds every value off the default whole step to be invalid, which
  // `any` lifts while still stepping by 1
  protected readonly nativeStep = computed(() =>
    this.decimals() && this.step() === 1 ? 'any' : this.step(),
  );

  private readonly errorState = injectControlErrorState({
    errorMsg: this.errorMsg,
    errorMessages: this.errorMessages,
    showErrorsOn: this.showErrorsOn,
    focus: () => this.focus(),
  });
  readonly errorText = this.errorState.error;
  readonly hasError = this.errorState.hasError;
  readonly showError = this.hasError;
  readonly showHint = computed(() => !!this.hint() && !this.hasError());

  readonly wrapperClasses = computed(() => ({
    [`ea-number-input-wrapper--${this.size()}`]: true,
    'ea-number-input-wrapper--error': this.hasError(),
    'ea-number-input-wrapper--focused': this.isFocused() && !this.readonly(),
    'ea-number-input-wrapper--disabled': this.isDisabled(),
    'ea-number-input-wrapper--readonly': this.readonly(),
  }));

  constructor() {
    super();
    // Reflect the model onto the native element, but only when they differ
    // NUMERICALLY: comparing text would clobber an in-progress decimal (typing
    // "42." parses to 42, and rewriting "42" would drop the trailing dot).
    effect(() => {
      const el = this.inputEl()?.nativeElement;
      if (!el) {
        return;
      }
      const model = this.value();
      const elValue =
        el.value === '' || Number.isNaN(el.valueAsNumber) ? null : el.valueAsNumber;
      const keepsText = this.decimals() == null || untracked(this.isFocused);
      if (elValue !== model || !keepsText) {
        el.value = this.format(model);
      }
    });
  }

  writeValue(val: number | null): void {
    // Do not clamp here: a CVA writeValue cannot call onChange, so clamping now
    // would diverge the form model (unclamped) from the view. Bounds apply on
    // interaction (blur after typing, or stepping) instead.
    this.value.set(val == null || Number.isNaN(Number(val)) ? null : Number(val));
  }

  registerOnChange(fn: (value: number | null) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this._formDisabled.set(isDisabled);
  }

  protected handleInput(): void {
    this.enforceMaxDigits();
    this.commitFromElement(false);
    const el = this.inputEl()?.nativeElement;
    if (el && this.isStepping && this.decimals() != null) {
      el.value = this.format(this.value());
    }
    this.isStepping = false;
  }

  // `type="number"` ignores `maxlength`, so the cap is applied to the element's
  // own value. Trimming from the end mirrors what the browser would have done
  // had it stopped accepting the keystroke, and covers paste and drop too. The
  // caret is left alone: a number input supports no selection API, and reading
  // `selectionStart` on one throws.
  private enforceMaxDigits(): void {
    const max = this.maxDigits();
    const el = this.inputEl()?.nativeElement;
    if (max == null || !el || el.value.length <= max) {
      return;
    }
    // A number input empties itself when set to a number ending in a point
    el.value = el.value.slice(0, max).replace(/\.$/, '');
  }

  protected handleFocus(event: FocusEvent): void {
    this.isFocused.set(true);
    this.focused.emit(event);
  }

  protected handleBlur(event: FocusEvent): void {
    this.commitFromElement(true);
    this.isFocused.set(false);
    this.onTouched();
    this.blurred.emit(event);
  }

  // A focused number input changes value on scroll by default, easy to trigger
  // by accident while scrolling the page.
  protected handleWheel(event: WheelEvent): void {
    if (this.isFocused()) {
      event.preventDefault();
    }
  }

  protected handleKeydown(event: KeyboardEvent): void {
    this.isStepping = event.key === 'ArrowUp' || event.key === 'ArrowDown';
    // Exponent notation breaks the numeric bounds; block it. Also block the
    // minus sign when negatives are disallowed.
    if (
      event.key === 'e' ||
      event.key === 'E' ||
      (!this.allowNegative() && event.key === '-')
    ) {
      event.preventDefault();
    }
  }

  /** Moves keyboard focus to the underlying native input element. */
  override focus(): void {
    this.inputEl()?.nativeElement.focus();
  }

  // Reads the element, optionally settles it into the fixed decimals and the
  // effective bounds, and emits only when the value actually changed (so a no-op
  // blur does not dirty a form control or fire a spurious `changed`).
  private commitFromElement(settle: boolean): void {
    const el = this.inputEl()?.nativeElement;
    if (!el) {
      return;
    }
    const current = this.value();
    const typed =
      el.value === '' || Number.isNaN(el.valueAsNumber) ? null : el.valueAsNumber;
    // A value set with more decimals than the field shows keeps them until edited
    const isUntouched = el.value === this.format(current);
    let next = isUntouched ? current : typed;
    if (settle && next != null) {
      next = this.clampToBounds(isUntouched ? next : this.round(next));
      if (next !== typed || this.decimals() != null) {
        el.value = this.format(next);
      }
    }
    if (next === current) {
      return;
    }
    this.value.set(next);
    this.onChange(next);
    this.changed.emit(next);
  }

  private format(value: number | null): string {
    const decimals = this.decimals();
    if (value == null) {
      return '';
    }
    return decimals == null ? String(value) : this.round(value).toFixed(decimals);
  }

  private round(value: number): number {
    const decimals = this.decimals();
    return decimals == null ? value : roundTo(value, decimals);
  }

  private clampToBounds(num: number): number {
    const min = this.effectiveMin();
    const max = this.max();
    if (min != null && num < min) {
      return min;
    }
    if (max != null && num > max) {
      return max;
    }
    return num;
  }
}

// Moves the point by exponent, as multiplying 1.005 by 100 falls short of 100.5
function roundTo(value: number, decimals: number): number {
  const shifted = Math.round(Number(`${Math.abs(value)}e${decimals}`));
  const rounded = Number(`${shifted}e-${decimals}`);
  // A number already written with an exponent cannot take a second one
  return Number.isNaN(rounded)
    ? Number(value.toFixed(decimals))
    : Math.sign(value) * rounded + 0;
}
