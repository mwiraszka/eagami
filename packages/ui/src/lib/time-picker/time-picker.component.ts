import {
  ChangeDetectionStrategy,
  Component,
  type ElementRef,
  computed,
  forwardRef,
  inject,
  input,
  model,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { type ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

import { LabelledFieldControlBase } from '../field/field-base.directive';
import { FieldLabelComponent } from '../field/field-label.component';
import { FieldMessagesComponent } from '../field/field-messages.component';
import { injectControlErrorState } from '../forms/control-error-state';
import { EagamiI18nService } from '../i18n/i18n.service';
import { ClockIconComponent } from '../icons/clock.component';
import { XIconComponent } from '../icons/x.component';
import { focusOnReveal } from '../popover/focus-on-reveal';
import { PopoverComponent } from '../popover/popover.component';
import { type EaSize } from '../sizes';
import { uniqueId } from '../unique-id';
import { type TimeFormat, type TimeUnit, displayTime, parseTypedTime } from './time';
import { TimeColumnsComponent } from './time-columns.component';
import { TimeState } from './time-state';

/** Visual size of the time picker trigger. */
export type TimePickerSize = EaSize;

/** Display format for the trigger label. The wire value is always 24h. */
export type TimePickerFormat = TimeFormat;

/**
 * Pops a stepper UI for selecting an `HH:MM[:SS]` time. The wire value is
 * always a 24-hour string (`"14:30"` or `"14:30:00"`); the `format` input
 * toggles the trigger's display between 12-hour and 24-hour styles. Supports
 * configurable steps for minutes and seconds, optional seconds column, and
 * integrates with Angular forms via `ControlValueAccessor`.
 *
 * The field itself is a text input: a time can be typed by hand and is read
 * leniently on Enter or blur. Bare digits are a 24-hour clock ("5" is 05:00,
 * "1234" is 12:34, "123456" adds seconds), `:`, `.`, `h`, and spaces all
 * separate units ("17h30", "12.34"), and an AM/PM suffix reads the hour on
 * the 12-hour clock ("5pm" is 17:00). Text that parses to no time is
 * discarded and the field falls back to the current value; clearing the text
 * clears the value.
 *
 * Keyboard: ArrowDown opens the popover and moves into the hour column. Tab
 * moves between the hour, minute, (seconds), and AM/PM columns. Each spinner
 * accepts ArrowUp/ArrowDown to step by 1 (or by the configured step),
 * PageUp/PageDown for a coarser bump, and digit keys to type a value
 * directly. After typing two digits (or one digit that already maxes the
 * unit), focus auto-advances to the next column. Backspace clears the typed
 * buffer; Escape closes the popover.
 */
@Component({
  selector: 'ea-time-picker',
  templateUrl: './time-picker.component.html',
  styleUrl: './time-picker.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[attr.aria-label]': 'null',
    '[attr.aria-labelledby]': 'null',
  },
  imports: [
    ClockIconComponent,
    FieldLabelComponent,
    FieldMessagesComponent,
    PopoverComponent,
    TimeColumnsComponent,
    XIconComponent,
  ],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => TimePickerComponent),
      multi: true,
    },
  ],
})
export class TimePickerComponent
  extends LabelledFieldControlBase
  implements ControlValueAccessor
{
  protected readonly triggerEl = viewChild<ElementRef<HTMLElement>>('triggerEl');
  protected readonly inputEl = viewChild<ElementRef<HTMLInputElement>>('inputEl');
  protected readonly i18n = inject(EagamiI18nService);
  private readonly popover = viewChild(PopoverComponent);
  private readonly columns = viewChild(TimeColumnsComponent);
  private readonly focusHoursOnReveal = focusOnReveal(
    () => this.isOpen(),
    () => this.popover(),
    () => this.columns()?.focusHours(),
  );

  readonly placeholder = input<string | undefined>(undefined);
  readonly size = input<TimePickerSize>('md');
  readonly disabled = input<boolean>(false);
  readonly readonly = input<boolean>(false);
  /** Display format for the trigger label. Wire value is always 24h. */
  readonly format = input<TimePickerFormat>('24h');
  readonly includeSeconds = input<boolean>(false);
  readonly minuteStep = input<number>(1);
  readonly secondStep = input<number>(1);
  readonly id = input<string>(uniqueId('ea-time-picker'));
  /** Accessible name for the time picker when no visible `label` is set. */
  readonly ariaLabel = input<string | undefined>(undefined, { alias: 'aria-label' });
  /** Space-separated ids of the elements whose text names the field, such as a label outside the component. */
  readonly ariaLabelledby = input<string | undefined>(undefined, {
    alias: 'aria-labelledby',
  });

  readonly popoverId = computed(() => `${this.id()}-popover`);

  /** `"HH:MM"` or `"HH:MM:SS"` in 24-hour notation, or `null` when unset. */
  readonly value = model<string | null>(null);
  /** Fires with the new value whenever the user changes the time. */
  readonly changed = output<string | null>();

  readonly isOpen = signal(false);
  /** Raw text under edit in the field, or `null` while it mirrors the value. */
  readonly typedText = signal<string | null>(null);
  private readonly _formDisabled = signal(false);
  private onChange: (value: string | null) => void = () => {};
  private onTouched: () => void = () => {};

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

  protected readonly time = new TimeState({
    value: this.value,
    format: this.format,
    includeSeconds: this.includeSeconds,
    minuteStep: this.minuteStep,
    secondStep: this.secondStep,
    locked: computed(() => this.isDisabled() || this.readonly()),
    onTimePicked: time => this.commit(time),
  });
  /** Typed-digit buffer for the currently focused column, or `null` when idle. */
  readonly editBuffer = this.time.editBuffer;
  /** Hours, minutes and seconds of the current value, defaulting to midnight. */
  readonly parsed = this.time.parsed;
  /** `'AM' | 'PM'` for 12h mode; `null` in 24h. */
  readonly period = this.time.period;

  /** True when the picker has a non-null value. Drives the clear button + placeholder fallback. */
  readonly hasValue = computed(() => this.value() !== null);

  /** Localized text shown on the trigger. Falls back to placeholder when no value. */
  readonly displayValue = computed(() => {
    if (!this.hasValue()) {
      return null;
    }
    const { amLabel, pmLabel } = this.i18n.messages().timePicker;
    return displayTime(this.parsed(), this.format(), this.includeSeconds(), {
      am: amLabel,
      pm: pmLabel,
    });
  });

  readonly resolvedPlaceholder = computed(
    () => this.placeholder() ?? this.i18n.messages().timePicker.placeholder,
  );

  /** What the field's input shows: the text mid-edit, else the formatted value. */
  readonly triggerText = computed(() => this.typedText() ?? this.displayValue() ?? '');

  readonly triggerClasses = computed(() => ({
    [`ea-time-picker__trigger--${this.size()}`]: true,
    'ea-time-picker__trigger--error': this.hasError(),
    'ea-time-picker__trigger--open': this.isOpen(),
    'ea-time-picker__trigger--disabled': this.isDisabled(),
    'ea-time-picker__trigger--readonly': this.readonly() && !this.isDisabled(),
  }));

  readonly wrapperClasses = computed(() => ({
    [`ea-time-picker__trigger-wrapper--${this.size()}`]: true,
  }));

  // The popover is portaled to the document body, so it cannot inherit the
  // trigger's font-size; this size class carries the scale over to it.
  readonly popoverClasses = computed(() => ({
    [`ea-time-picker__popover--${this.size()}`]: true,
  }));

  writeValue(val: string | null | undefined): void {
    this.value.set(val ?? null);
  }

  registerOnChange(fn: (value: string | null) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this._formDisabled.set(isDisabled);
  }

  /**
   * A click anywhere on the field opens the popover and leaves the focus in
   * the input, so the caret lands where it was aimed and typing can start
   * straight away. A click while open only moves the caret.
   */
  onTriggerClick(): void {
    if (this.isDisabled() || this.readonly() || this.isOpen()) {
      return;
    }
    this.isOpen.set(true);
  }

  close(): void {
    this.isOpen.set(false);
  }

  /** Called by `<ea-popover>` when the user clicks outside or scrolls. */
  onPopoverCloseRequested(): void {
    this.close();
    this.onTouched();
  }

  clear(event: Event): void {
    event.stopPropagation();
    if (this.isDisabled() || this.readonly()) {
      return;
    }
    this.value.set(null);
    this.onChange(null);
    this.onTouched();
    this.changed.emit(null);
  }

  handleTriggerKeydown(event: KeyboardEvent): void {
    if (this.isDisabled() || this.readonly()) {
      return;
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (!this.isOpen()) {
        this.isOpen.set(true);
      }
      this.focusHoursOnReveal();
    } else if (event.key === 'Enter') {
      event.preventDefault();
      this.commitTyped();
      this.close();
    } else if (event.key === 'Escape') {
      // Left alone when there is nothing to let go of, so the press can
      // still close whatever layer holds the field
      if (this.typedText() === null && !this.isOpen()) {
        return;
      }
      event.preventDefault();
      this.typedText.set(null);
      this.close();
    }
  }

  onTriggerInput(event: Event): void {
    if (this.isDisabled() || this.readonly()) {
      return;
    }
    const el = event.currentTarget as HTMLInputElement;
    this.typedText.set(el.value);
  }

  onTriggerBlur(): void {
    this.commitTyped();
    this.onTouched();
  }

  /**
   * Reads the hand-typed text and commits what it says: a time updates the
   * value, emptied text clears it, and anything unreadable is dropped so the
   * field falls back to the value it already shows.
   */
  private commitTyped(): void {
    const text = this.typedText();
    if (text === null) {
      return;
    }
    this.typedText.set(null);

    if (!text.trim()) {
      if (this.value() !== null) {
        this.value.set(null);
        this.onChange(null);
        this.changed.emit(null);
      }
      return;
    }

    const labels = this.i18n.messages().timePicker;
    const parsed = parseTypedTime(text, {
      am: labels.amLabel,
      pm: labels.pmLabel,
    });
    if (parsed) {
      this.time.commit(parsed);
    }
  }

  /** Nudges the hours, minutes or seconds up or down by one step. */
  step(unit: TimeUnit, direction: 1 | -1): void {
    this.time.step(unit, direction);
  }

  /** Switches the AM/PM period in 12h mode by toggling the 12-hour offset. */
  togglePeriod(): void {
    this.time.togglePeriod();
  }

  // Enter in a column closes the popover, with the time already in place
  protected onTimeAccepted(): void {
    this.close();
    this.inputEl()?.nativeElement.focus();
  }

  // Escape from anywhere inside the popover closes it and refocuses the field
  protected onPopoverEscape(event: Event): void {
    event.preventDefault();
    this.time.discardDigits();
    this.close();
    this.inputEl()?.nativeElement.focus();
  }

  private commit(time: string): void {
    this.value.set(time);
    this.onChange(time);
    this.changed.emit(time);
  }
}
