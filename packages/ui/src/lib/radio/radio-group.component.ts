import {
  ChangeDetectionStrategy,
  Component,
  computed,
  forwardRef,
  input,
  model,
  output,
  signal,
} from '@angular/core';
import { type ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

import { LabelledFieldControlBase } from '../field/field-base.directive';
import { FieldLabelComponent } from '../field/field-label.component';
import { FieldMessagesComponent } from '../field/field-messages.component';
import { injectControlErrorState } from '../forms/control-error-state';
import { type EaSize } from '../sizes';
import { uniqueId } from '../unique-id';

/** Visual size shared by all radios in the group. */
export type RadioSize = EaSize;
/** Layout direction for radios within the group. */
export type RadioOrientation = 'vertical' | 'horizontal';

/**
 * Composite single-select control made up of `ea-radio` children. Manages
 * shared state (name, size, disabled) for its options and integrates with
 * Angular forms via `ControlValueAccessor`.
 */
@Component({
  selector: 'ea-radio-group',
  imports: [FieldLabelComponent, FieldMessagesComponent],
  templateUrl: './radio-group.component.html',
  styleUrl: './radio-group.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // The name belongs on the inner element that forwards it, not on the host element
  host: {
    '[attr.aria-label]': 'null',
    '[attr.aria-labelledby]': 'null',
  },
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => RadioGroupComponent),
      multi: true,
    },
  ],
})
export class RadioGroupComponent
  extends LabelledFieldControlBase
  implements ControlValueAccessor
{
  readonly id = input<string>(uniqueId('ea-radio-group'));
  readonly name = input<string>(uniqueId('ea-radio'));
  readonly size = input<RadioSize>('md');
  readonly orientation = input<RadioOrientation>('vertical');
  readonly disabled = input<boolean>(false);
  /** Keeps the options focusable and announced while blocking changes, unlike `disabled`. */
  readonly readonly = input<boolean>(false);
  readonly ariaLabel = input<string | undefined>(undefined, { alias: 'aria-label' });
  /** Space-separated ids of the elements whose text names the group, such as a label outside the component. */
  readonly ariaLabelledby = input<string | undefined>(undefined, {
    alias: 'aria-labelledby',
  });

  readonly value = model<string>('');

  /** Fires with the new value when an option is selected. */
  readonly changed = output<string>();

  private readonly _formDisabled = signal(false);

  readonly isDisabled = computed(() => this.disabled() || this._formDisabled());
  private readonly errorState = injectControlErrorState({
    errorMsg: this.errorMsg,
    errorMessages: this.errorMessages,
    showErrorsOn: this.showErrorsOn,
  });
  readonly errorText = this.errorState.error;
  readonly hasError = this.errorState.hasError;
  readonly showError = this.hasError;
  readonly showHint = computed(() => !!this.hint() && !this.hasError());

  private onChange: (value: string) => void = () => {};
  private onTouched: () => void = () => {};

  writeValue(val: string): void {
    this.value.set(val ?? '');
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this._formDisabled.set(isDisabled);
  }

  /** Programmatically selects the option with the given value. */
  select(val: string): void {
    if (this.isDisabled() || this.readonly()) {
      return;
    }
    this.value.set(val);
    this.onChange(val);
    this.onTouched();
    this.changed.emit(val);
  }
}
