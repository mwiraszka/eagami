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

import { ButtonComponent } from '../button/button.component';
import { CalendarPanelComponent } from '../calendar/calendar-panel.component';
import { CalendarState } from '../calendar/calendar-state';
import type { CalendarDateRange } from '../calendar/calendar-types';
import type {
  DatePickerFormat,
  DatePickerWeekStart,
} from '../date-picker/date-picker.component';
import { formatDate } from '../date-picker/format-date';
import { LabelledFieldControlBase } from '../field/field-base.directive';
import { FieldLabelComponent } from '../field/field-label.component';
import { FieldMessagesComponent } from '../field/field-messages.component';
import { injectControlErrorState } from '../forms/control-error-state';
import { EagamiI18nService } from '../i18n/i18n.service';
import { CalendarClockIconComponent } from '../icons/calendar-clock.component';
import { XIconComponent } from '../icons/x.component';
import { focusOnReveal } from '../popover/focus-on-reveal';
import { PopoverComponent } from '../popover/popover.component';
import { type EaSize } from '../sizes';
import { type ParsedTime, displayTime, formatTime, parseTime } from '../time-picker/time';
import { TimeColumnsComponent } from '../time-picker/time-columns.component';
import type { TimePickerFormat } from '../time-picker/time-picker.component';
import { TimeState } from '../time-picker/time-state';
import { uniqueId } from '../unique-id';
import { parseDateTimeInput } from './parse-date-time';

/** Visual size of the date and time picker field. */
export type DateTimePickerSize = EaSize;
/** Value accepted via `writeValue`: a `Date`, ISO/parseable string, or `null`. */
export type DateTimePickerValue = Date | string | null;

const SECOND_MS = 1000;
const MINUTE_MS = 60 * SECOND_MS;

/**
 * Field for a date and a time of day held in one `Date`, with a popover that sets the
 * calendar beside the time columns. Picking a day keeps the time and leaves the popover
 * open to set it; Enter in a column, the Done button, Escape or a click outside closes
 * it. Both can also be typed into the field, the date first, in any shape the date
 * picker and the time picker read. `minDate` and `maxDate` hold to the minute: a time
 * set beyond them on their own day moves to the nearest one allowed. Integrates with
 * Angular forms via `ControlValueAccessor`.
 */
@Component({
  selector: 'ea-date-time-picker',
  imports: [
    ButtonComponent,
    CalendarClockIconComponent,
    CalendarPanelComponent,
    FieldLabelComponent,
    FieldMessagesComponent,
    PopoverComponent,
    TimeColumnsComponent,
    XIconComponent,
  ],
  templateUrl: './date-time-picker.component.html',
  styleUrl: './date-time-picker.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // The name belongs on the native input, which forwards it, not on the host element
  host: {
    '[attr.aria-label]': 'null',
    '[attr.aria-labelledby]': 'null',
  },
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => DateTimePickerComponent),
      multi: true,
    },
  ],
})
export class DateTimePickerComponent
  extends LabelledFieldControlBase
  implements ControlValueAccessor
{
  private readonly inputEl = viewChild<ElementRef<HTMLInputElement>>('inputEl');
  private readonly popover = viewChild(PopoverComponent);
  private readonly panel = viewChild(CalendarPanelComponent);
  private readonly focusDayCellOnReveal = focusOnReveal(
    () => this.isOpen(),
    () => this.popover(),
    () => this.panel()?.focusCell(),
  );
  protected readonly i18n = inject(EagamiI18nService);

  /** Placeholder shown in the field when nothing is selected. */
  readonly placeholder = input<string | undefined>(undefined);
  /** Accessible name for the picker when no visible `label` is set. */
  readonly ariaLabel = input<string | undefined>(undefined, { alias: 'aria-label' });
  /** Space-separated ids of the elements whose text names the field, such as a label outside the component. */
  readonly ariaLabelledby = input<string | undefined>(undefined, {
    alias: 'aria-labelledby',
  });
  readonly size = input<DateTimePickerSize>('md');
  readonly disabled = input<boolean>(false);
  readonly readonly = input<boolean>(false);
  /** Earliest date and time that can be picked. */
  readonly minDate = input<Date | null>(null);
  /** Latest date and time that can be picked. */
  readonly maxDate = input<Date | null>(null);
  /** Weekdays that cannot be picked, numbered as `Date.getDay()` does: 0 for Sunday through 6 for Saturday. */
  readonly disabledWeekdays = input<readonly number[]>([]);
  /** Individual dates and ranges that cannot be picked, on top of the `minDate` and `maxDate` bounds. */
  readonly disabledDates = input<readonly (Date | CalendarDateRange)[]>([]);
  /** How the date is written in the field. */
  readonly format = input<DatePickerFormat>('medium');
  /** Whether the time runs on the 12- or 24-hour clock. */
  readonly timeFormat = input<TimePickerFormat>('24h');
  readonly includeSeconds = input<boolean>(false);
  readonly minuteStep = input<number>(1);
  readonly secondStep = input<number>(1);
  /** Time a day starts out with when it is picked before any time is set, as `"HH:MM"` on the 24-hour clock. */
  readonly defaultTime = input<string>('12:00');
  readonly weekStartsOn = input<DatePickerWeekStart>(1);
  readonly locale = input<string | undefined>(undefined);
  readonly id = input<string>(uniqueId('ea-date-time-picker'));

  /** Selected date and time, two-way bindable via `[(value)]`. */
  readonly value = model<Date | null>(null);
  /** Fires when the date or the time changes, including when cleared. */
  readonly changed = output<Date | null>();

  readonly isOpen = signal(false);
  private readonly _formDisabled = signal(false);
  private readonly isFocused = signal(false);
  // Entry in progress, held verbatim until it is committed or abandoned
  private readonly draft = signal<string | null>(null);
  // Time set in the popover while there is no day to go with it yet
  private readonly pendingTime = signal<string | null>(null);

  private onChange: (value: Date | null) => void = () => {};
  private onTouched: () => void = () => {};

  readonly isDisabled = computed(() => this.disabled() || this._formDisabled());

  private readonly errorState = injectControlErrorState({
    errorMsg: this.errorMsg,
    errorMessages: this.errorMessages,
    showErrorsOn: this.showErrorsOn,
    focus: () => this.focus(),
  });
  readonly errorText = this.errorState.error;
  readonly hasError = this.errorState.hasError;
  readonly showHint = computed(() => !!this.hint() && !this.hasError());

  /** Locale used for date formatting: explicit `locale` input, else the global locale. */
  readonly effectiveLocale = computed(() => this.locale() ?? this.i18n.locale());

  // The bounds as the first and last moments the columns can show
  private readonly unitMs = computed(() =>
    this.includeSeconds() ? SECOND_MS : MINUTE_MS,
  );
  private readonly earliest = computed(() => {
    const min = this.minDate();
    const unit = this.unitMs();
    return min && new Date(Math.ceil(min.getTime() / unit) * unit);
  });
  private readonly latest = computed(() => {
    const max = this.maxDate();
    const unit = this.unitMs();
    return max && new Date(Math.floor(max.getTime() / unit) * unit);
  });

  protected readonly calendar = new CalendarState({
    isRange: signal(false),
    value: this.value,
    range: signal(null),
    minDate: this.earliest,
    maxDate: this.latest,
    disabledWeekdays: this.disabledWeekdays,
    disabledDates: this.disabledDates,
    weekStartsOn: this.weekStartsOn,
    locale: this.effectiveLocale,
    onDatePicked: day => this.applyWithinBounds(day, this.time.parsed()),
    onRangePicked: () => {},
  });

  private readonly timeText = computed(() => {
    const value = this.value();
    if (!value) {
      return this.pendingTime() ?? this.defaultTime();
    }
    return formatTime(timeOf(value), this.includeSeconds());
  });

  protected readonly time = new TimeState({
    value: this.timeText,
    format: this.timeFormat,
    includeSeconds: this.includeSeconds,
    minuteStep: this.minuteStep,
    secondStep: this.secondStep,
    locked: computed(() => this.isDisabled() || this.readonly()),
    onTimePicked: text => this.setTime(text),
  });

  protected readonly dialogId = computed(() => `${this.id()}-dialog`);

  /** Accessible name when neither `label` nor `aria-labelledby` is given. */
  protected readonly fallbackLabel = computed(
    () =>
      this.ariaLabel() ??
      this.placeholder() ??
      this.i18n.messages().dateTimePicker.placeholder,
  );

  protected readonly fieldClasses = computed(() => ({
    'ea-date-time-picker__field--focused':
      (this.isFocused() || this.isOpen()) && !this.readonly(),
    'ea-date-time-picker__field--error': this.hasError(),
    'ea-date-time-picker__field--disabled': this.isDisabled(),
    'ea-date-time-picker__field--readonly': this.readonly() && !this.isDisabled(),
  }));

  readonly displayValue = computed(() => {
    const value = this.value();
    if (!value) {
      return '';
    }
    const months = this.calendar.usesBundledNames()
      ? this.i18n.messages().datePicker.months
      : null;
    const date = formatDate(value, this.format(), this.effectiveLocale(), months);
    const time = displayTime(
      timeOf(value),
      this.timeFormat(),
      this.includeSeconds(),
      this.periodLabels(),
    );
    return `${date} ${time}`;
  });

  private readonly periodLabels = computed(() => {
    const { amLabel, pmLabel } = this.i18n.messages().timePicker;
    return { am: amLabel, pm: pmLabel };
  });

  /** Field text: the entry in progress while typing, else the formatted value. */
  readonly inputText = computed(() => this.draft() ?? this.displayValue());

  writeValue(val: DateTimePickerValue): void {
    this.draft.set(null);
    const date = toDate(val);
    this.value.set(date);
    if (date) {
      this.calendar.showMonthOf(date);
    }
  }

  registerOnChange(fn: (value: Date | null) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this._formDisabled.set(isDisabled);
  }

  /** Toggles the popover between open and closed. */
  toggle(): void {
    if (this.isOpen()) {
      this.close();
    } else {
      this.open();
    }
  }

  /** Opens the popover and moves focus to the selected day, or today. */
  open(): void {
    if (this.isDisabled() || this.readonly()) {
      return;
    }
    this.pendingTime.set(null);
    this.calendar.focusDate(this.value() ?? new Date());
    this.calendar.view.set('days');
    this.isOpen.set(true);
    this.focusDayCellOnReveal();
  }

  /** Closes the popover. */
  close(): void {
    this.isOpen.set(false);
    this.calendar.release();
  }

  /** Moves keyboard focus to the date and time field. */
  override focus(): void {
    this.inputEl()?.nativeElement.focus();
  }

  /** Clears the date and time and emits `changed` with `null`. */
  clear(event: Event): void {
    event.stopPropagation();
    if (this.isDisabled() || this.readonly()) {
      return;
    }
    this.draft.set(null);
    this.pendingTime.set(null);
    this.apply(null);
    this.onTouched();
  }

  // Tracks the entry verbatim so the rendered text and the DOM stay in step
  protected onInput(event: Event): void {
    this.draft.set((event.target as HTMLInputElement).value);
  }

  protected onInputBlur(): void {
    this.isFocused.set(false);
    this.commitDraft();
    this.onTouched();
  }

  protected onInputFocus(): void {
    this.isFocused.set(true);
  }

  protected onInputKeydown(event: KeyboardEvent): void {
    if (this.isDisabled()) {
      return;
    }
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        this.commitDraft();
        this.open();
        break;
      case 'Enter':
        event.preventDefault();
        this.commitDraft();
        break;
      case 'Escape':
        if (this.draft() !== null) {
          event.preventDefault();
          this.draft.set(null);
        }
        break;
    }
  }

  // A time alone is not a value, so Enter leads back to the calendar until a day is set
  protected onTimeAccepted(): void {
    if (this.value()) {
      this.closeAndFocusField();
    } else {
      this.panel()?.focusCell();
    }
  }

  protected closeAndFocusField(): void {
    this.close();
    this.focus();
  }

  protected onPopoverEscape(event: Event): void {
    event.preventDefault();
    this.time.discardDigits();
    this.closeAndFocusField();
  }

  // Called by `<ea-popover>` when the user clicks outside or scrolls
  protected onPopoverCloseRequested(): void {
    this.time.commitDigits();
    this.close();
    this.onTouched();
  }

  // Reads the entry into a date and time and adopts it, or drops it and restores the
  // current value's text when it names none the field can hold
  private commitDraft(): void {
    const draft = this.draft();
    if (draft === null) {
      return;
    }
    this.draft.set(null);

    if (!draft.trim()) {
      this.apply(null);
      return;
    }
    const entry = parseDateTimeInput(
      draft,
      {
        locale: this.effectiveLocale(),
        monthNames: this.i18n.messages().datePicker.months,
      },
      this.periodLabels(),
    );
    if (!entry || this.calendar.isUnavailable(entry.date)) {
      return;
    }
    if (!entry.time) {
      this.applyWithinBounds(entry.date, this.time.parsed());
      return;
    }
    const typed = this.combine(entry.date, entry.time);
    if (typed.getTime() === this.withinBounds(typed).getTime()) {
      this.apply(typed);
    }
  }

  private setTime(text: string): void {
    const value = this.value();
    const time = parseTime(text);
    if (value && time) {
      this.applyWithinBounds(value, time);
    } else {
      this.pendingTime.set(text);
    }
  }

  private applyWithinBounds(day: Date, time: ParsedTime): void {
    this.apply(this.withinBounds(this.combine(day, time)));
  }

  private apply(next: Date | null): void {
    if (next?.getTime() === this.value()?.getTime()) {
      return;
    }
    this.value.set(next);
    if (next) {
      this.calendar.showMonthOf(next);
    }
    this.onChange(next);
    this.changed.emit(next);
  }

  private combine(day: Date, { hours, minutes, seconds }: ParsedTime): Date {
    const date = new Date(day);
    date.setHours(hours, minutes, this.includeSeconds() ? seconds : 0, 0);
    return date;
  }

  private withinBounds(date: Date): Date {
    const min = this.earliest();
    const max = this.latest();
    if (min && date < min) {
      return min;
    }
    return max && date > max ? max : date;
  }
}

function timeOf(date: Date): ParsedTime {
  return {
    hours: date.getHours(),
    minutes: date.getMinutes(),
    seconds: date.getSeconds(),
  };
}

function toDate(val: DateTimePickerValue): Date | null {
  if (!val) {
    return null;
  }
  const date = new Date(val);
  return isNaN(date.getTime()) ? null : date;
}
