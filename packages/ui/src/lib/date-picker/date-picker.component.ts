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

import { isSameDay, orderRange, startOfDay } from '../calendar/calendar-dates';
import { CalendarPanelComponent } from '../calendar/calendar-panel.component';
import { CalendarState } from '../calendar/calendar-state';
import type { CalendarDateRange } from '../calendar/calendar-types';
import { LabelledFieldControlBase } from '../field/field-base.directive';
import { FieldLabelComponent } from '../field/field-label.component';
import { FieldMessagesComponent } from '../field/field-messages.component';
import { injectControlErrorState } from '../forms/control-error-state';
import { EagamiI18nService } from '../i18n/i18n.service';
import { CalendarIconComponent } from '../icons/calendar.component';
import { XIconComponent } from '../icons/x.component';
import { focusOnReveal } from '../popover/focus-on-reveal';
import { PopoverComponent } from '../popover/popover.component';
import { type EaSize } from '../sizes';
import { uniqueId } from '../unique-id';
import type { DatePickerShortcut } from './date-picker-shortcut-types';
import { clipRange, shortcutDates } from './date-picker-shortcuts';
import { parseDateInput } from './parse-date';

/** Visual size of the date picker field. */
export type DatePickerSize = EaSize;
/** Locale-aware date format used for the displayed value. */
export type DatePickerFormat = 'short' | 'medium' | 'long';
/** First day of the week in the calendar grid (0 = Sunday, 1 = Monday). */
export type DatePickerWeekStart = 0 | 1;
/** Value accepted via `writeValue`: a `Date`, ISO/parseable string, or `null`. */
export type DatePickerValue = Date | string | null;
/** Span of dates that includes both its start and its end. */
export type DatePickerDateRange = CalendarDateRange;
/** Whether a pick selects one date or a start and end date. */
export type DatePickerMode = 'single' | 'range';
/** Value reported to Angular forms: a `Date` in `single` mode, a `DatePickerDateRange` in `range` mode. */
export type DatePickerControlValue = Date | DatePickerDateRange | null;

interface ShortcutOption {
  label: string;
  /** Where the shortcut leads, or null when the bounds or disabled dates rule it out. */
  dates: Date | DatePickerDateRange | null;
  isActive: boolean;
}

// A hyphen needs spaces around it, since ISO and some numeric dates contain one
const RANGE_SEPARATOR = /\s*–\s*|\s+-\s+/;

/**
 * Date field with a calendar popover. The date can be typed straight into the
 * field in any reasonable shape (ISO, all-numeric in the locale's field order,
 * or with a month name) and is rewritten in the configured `format` on commit.
 * Supports `min`/`max` bounds, disabled weekdays and dates, configurable week
 * start, locale-aware formatting via `Intl.DateTimeFormat`, and full keyboard
 * navigation (arrows, PageUp/PageDown, Home/End, Enter, Escape). The calendar's
 * heading opens a choice of months, and then of years, to reach a distant date in
 * a few steps. In `range`
 * mode two picks set a start and end date, and the range is typed as two dates
 * joined by an en dash. Integrates with Angular forms via `ControlValueAccessor`.
 */
@Component({
  selector: 'ea-date-picker',
  imports: [
    CalendarIconComponent,
    CalendarPanelComponent,
    FieldLabelComponent,
    FieldMessagesComponent,
    PopoverComponent,
    XIconComponent,
  ],
  templateUrl: './date-picker.component.html',
  styleUrl: './date-picker.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // The name belongs on the native input, which forwards it, not on the host element
  host: {
    '[attr.aria-label]': 'null',
    '[attr.aria-labelledby]': 'null',
  },
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => DatePickerComponent),
      multi: true,
    },
  ],
})
export class DatePickerComponent
  extends LabelledFieldControlBase
  implements ControlValueAccessor
{
  protected readonly fieldEl = viewChild<ElementRef<HTMLElement>>('fieldEl');
  protected readonly inputEl = viewChild<ElementRef<HTMLInputElement>>('inputEl');
  private readonly popover = viewChild(PopoverComponent);
  private readonly panel = viewChild(CalendarPanelComponent);
  private readonly focusDayCellOnReveal = focusOnReveal(
    () => this.isOpen(),
    () => this.popover(),
    () => this.panel()?.focusCell(),
  );
  protected readonly i18n = inject(EagamiI18nService);

  /** Placeholder shown in the field when no date is selected. */
  readonly placeholder = input<string | undefined>(undefined);
  /** Accessible name for the date picker when no visible `label` is set. */
  readonly ariaLabel = input<string | undefined>(undefined, { alias: 'aria-label' });
  /** Space-separated ids of the elements whose text names the field, such as a label outside the component. */
  readonly ariaLabelledby = input<string | undefined>(undefined, {
    alias: 'aria-labelledby',
  });
  readonly size = input<DatePickerSize>('md');
  readonly disabled = input<boolean>(false);
  readonly readonly = input<boolean>(false);
  readonly minDate = input<Date | null>(null);
  readonly maxDate = input<Date | null>(null);
  /** Weekdays that cannot be picked, numbered as `Date.getDay()` does: 0 for Sunday through 6 for Saturday. */
  readonly disabledWeekdays = input<readonly number[]>([]);
  /** Individual dates and ranges that cannot be picked, on top of the `minDate` and `maxDate` bounds. */
  readonly disabledDates = input<readonly (Date | DatePickerDateRange)[]>([]);
  readonly format = input<DatePickerFormat>('medium');
  readonly weekStartsOn = input<DatePickerWeekStart>(1);
  readonly locale = input<string | undefined>(undefined);
  readonly id = input<string>(uniqueId('ea-date-picker'));
  /** Picks one date, or a start and end date in `range` mode, where only the two ends need to be available days. */
  readonly mode = input<DatePickerMode>('single');

  /**
   * Dates and ranges to pick in one step, listed beside the calendar: presets such as
   * `'today'` and `'last7Days'`, or a `label` with a `value` of its own. In `single`
   * mode ranges are left out, and in `range` mode a date stands for that one day.
   * Ranges stop at `minDate` and `maxDate`.
   */
  readonly shortcuts = input<readonly DatePickerShortcut[]>([]);

  readonly value = model<Date | null>(null);
  /** Selected start and end dates in `range` mode, two-way bindable via `[(range)]`. */
  readonly range = model<DatePickerDateRange | null>(null);

  /** Fires when the selected date changes, including when cleared. */
  readonly changed = output<Date | null>();
  /** Fires in `range` mode when the selected range changes, including when cleared. */
  readonly rangeChanged = output<DatePickerDateRange | null>();

  readonly isOpen = signal(false);
  private readonly _formDisabled = signal(false);
  private readonly isFocused = signal(false);
  /** Entry in progress, held verbatim until it is committed or abandoned. */
  private readonly draft = signal<string | null>(null);

  private onChange: (value: DatePickerControlValue) => void = () => {};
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
  readonly showError = this.hasError;
  readonly showHint = computed(() => !!this.hint() && !this.hasError());

  /** Locale used for date formatting: explicit `locale` input, else the global locale. */
  readonly effectiveLocale = computed(() => this.locale() ?? this.i18n.locale());

  protected readonly calendar = new CalendarState({
    isRange: computed(() => this.mode() === 'range'),
    value: this.value,
    range: this.range,
    minDate: this.minDate,
    maxDate: this.maxDate,
    disabledWeekdays: this.disabledWeekdays,
    disabledDates: this.disabledDates,
    weekStartsOn: this.weekStartsOn,
    locale: this.effectiveLocale,
    onDatePicked: date => {
      this.applyValue(date);
      this.closeAndFocusField();
    },
    onRangePicked: range => {
      this.applyRange(range);
      this.closeAndFocusField();
    },
  });
  readonly viewYear = this.calendar.viewYear;
  readonly viewMonth = this.calendar.viewMonth;
  readonly focusedDate = this.calendar.focusedDate;
  readonly monthYearLabel = this.calendar.monthYearLabel;
  readonly weekdayLabels = this.calendar.weekdayLabels;
  readonly weeks = this.calendar.weeks;

  /** Placeholder text, empty unless a `placeholder` is given. */
  readonly resolvedPlaceholder = computed(() => this.placeholder() ?? '');

  protected readonly isRange = this.calendar.isRange;

  protected readonly hasValue = computed(() =>
    this.isRange() ? !!this.range() : !!this.value(),
  );

  /** Accessible name when neither `label` nor `aria-labelledby` is given. */
  protected readonly fallbackLabel = computed(() => {
    const messages = this.i18n.messages().datePicker;
    return (
      this.ariaLabel() ??
      this.placeholder() ??
      (this.isRange() ? messages.rangePlaceholder : messages.placeholder)
    );
  });

  protected readonly dialogLabel = computed(() => {
    const messages = this.i18n.messages().datePicker;
    return this.isRange() ? messages.rangeDialogLabel : messages.dialogLabel;
  });

  protected readonly clearLabel = computed(() => {
    const messages = this.i18n.messages().datePicker;
    return this.isRange() ? messages.clearRange : messages.clear;
  });

  // Worked out afresh on each opening, as the day may have changed since the last
  protected readonly shortcutOptions = computed<ShortcutOption[]>(() => {
    if (!this.isOpen()) {
      return [];
    }
    const today = startOfDay(new Date());
    return this.shortcuts().flatMap(shortcut => {
      const dates = shortcutDates(shortcut, today, this.weekStartsOn());
      if (!this.isRange() && !(dates instanceof Date)) {
        return [];
      }
      const available = this.availableDates(dates);
      return {
        label: this.shortcutLabel(shortcut),
        dates: available,
        isActive: !!available && this.isPicked(available),
      };
    });
  });

  readonly dialogId = computed(() => `${this.id()}-dialog`);

  readonly fieldClasses = computed(() => ({
    'ea-date-picker__field--focused':
      (this.isFocused() || this.isOpen()) && !this.readonly(),
    'ea-date-picker__field--error': this.hasError(),
    'ea-date-picker__field--disabled': this.isDisabled(),
    'ea-date-picker__field--readonly': this.readonly() && !this.isDisabled(),
  }));

  // The calendar popover is portaled to the document body, so it cannot inherit
  // the trigger's font-size; this size class carries the scale over to it.
  readonly popoverClasses = computed(() => ({
    [`ea-date-picker__popover--${this.size()}`]: true,
    'ea-date-picker__popover--shortcuts': this.shortcutOptions().length > 0,
  }));

  readonly displayValue = computed(() => {
    if (this.isRange()) {
      const range = this.range();
      return range
        ? `${this.formatDate(range.start)} – ${this.formatDate(range.end)}`
        : '';
    }
    const val = this.value();
    return val ? this.formatDate(val) : '';
  });

  /** Field text: the entry in progress while typing, else the formatted value. */
  readonly inputText = computed(() => this.draft() ?? this.displayValue());

  writeValue(val: DatePickerValue | DatePickerDateRange): void {
    this.draft.set(null);
    if (this.isRange()) {
      const range = this.isDateRange(val) ? this.toRange(val) : null;
      this.range.set(range);
      if (range) {
        this.calendar.showMonthOf(range.start);
      }
      return;
    }
    const date = this.isDateRange(val) ? null : this.toDate(val);
    this.value.set(date);
    if (date) {
      this.calendar.showMonthOf(date);
    }
  }

  registerOnChange(fn: (value: DatePickerControlValue) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this._formDisabled.set(isDisabled);
  }

  /** Toggles the calendar popover between open and closed. */
  toggle(): void {
    if (this.isDisabled() || this.readonly()) {
      return;
    }
    if (this.isOpen()) {
      this.close();
    } else {
      this.open();
    }
  }

  /** Opens the calendar popover and moves focus to the focused day cell. */
  open(): void {
    if (this.isDisabled() || this.readonly()) {
      return;
    }
    const current = (this.isRange() ? this.range()?.start : this.value()) ?? new Date();
    this.calendar.focusDate(current);
    this.calendar.view.set('days');
    this.isOpen.set(true);
    this.focusDayCellOnReveal();
  }

  /** Closes the calendar popover. */
  close(): void {
    this.isOpen.set(false);
    this.calendar.release();
  }

  private closeAndFocusField(): void {
    this.close();
    this.focus();
  }

  /** Moves keyboard focus to the date field. */
  override focus(): void {
    this.inputEl()?.nativeElement.focus();
  }

  /** Clears the selected date, or range in `range` mode, and emits `changed` or `rangeChanged` with `null`. */
  clear(event: Event): void {
    event.stopPropagation();
    if (this.isDisabled() || this.readonly()) {
      return;
    }
    if (this.isRange()) {
      this.applyRange(null);
    } else {
      this.applyValue(null);
    }
  }

  goToPrevMonth(): void {
    this.calendar.goToPrevMonth();
  }

  goToNextMonth(): void {
    this.calendar.goToNextMonth();
  }

  goToPrevYear(): void {
    this.calendar.goToPrevYear();
  }

  goToNextYear(): void {
    this.calendar.goToNextYear();
  }

  goToToday(): void {
    this.calendar.goToToday();
  }

  // Tracks the entry verbatim so the rendered text and the DOM stay in step
  protected onInput(event: Event): void {
    this.draft.set((event.target as HTMLInputElement).value);
  }

  protected onInputFocus(): void {
    this.isFocused.set(true);
  }

  protected onInputBlur(): void {
    this.isFocused.set(false);
    this.commitDraft();
    this.onTouched();
  }

  protected handleInputKeydown(event: KeyboardEvent): void {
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

  // Reads the entry into a date and adopts it, or drops it and restores the
  // current value's text when it names no date the field can hold
  private commitDraft(): void {
    const draft = this.draft();
    if (draft === null) {
      return;
    }
    this.draft.set(null);

    const entry = draft.trim();
    if (this.isRange()) {
      this.commitRangeEntry(entry);
      return;
    }
    if (!entry) {
      if (this.value()) {
        this.applyValue(null);
      }
      return;
    }

    const parsed = this.parseEntry(entry);
    if (!parsed || this.calendar.isUnavailable(parsed)) {
      return;
    }
    const current = this.value();
    if (!current || !isSameDay(parsed, current)) {
      this.applyValue(startOfDay(parsed));
    }
  }

  private commitRangeEntry(entry: string): void {
    if (!entry) {
      if (this.range()) {
        this.applyRange(null);
      }
      return;
    }
    const parts = entry.split(RANGE_SEPARATOR);
    if (parts.length !== 2) {
      return;
    }
    const [first, second] = parts.map(part => this.parseEntry(part.trim()));
    if (
      !first ||
      !second ||
      this.calendar.isUnavailable(first) ||
      this.calendar.isUnavailable(second)
    ) {
      return;
    }
    const next = orderRange(startOfDay(first), startOfDay(second));
    const current = this.range();
    if (
      !current ||
      !isSameDay(next.start, current.start) ||
      !isSameDay(next.end, current.end)
    ) {
      this.applyRange(next);
    }
  }

  private parseEntry(entry: string): Date | null {
    return parseDateInput(entry, {
      locale: this.effectiveLocale(),
      monthNames: this.i18n.messages().datePicker.months,
    });
  }

  private applyRange(range: DatePickerDateRange | null): void {
    this.draft.set(null);
    this.range.set(range);
    if (range) {
      this.calendar.showMonthOf(range.start);
    }
    this.onChange(range);
    this.onTouched();
    this.rangeChanged.emit(range);
  }

  private applyValue(date: Date | null): void {
    this.draft.set(null);
    this.value.set(date);
    if (date) {
      this.calendar.showMonthOf(date);
    }
    this.onChange(date);
    this.onTouched();
    this.changed.emit(date);
  }

  protected pickShortcut({ dates }: ShortcutOption): void {
    if (!dates) {
      return;
    }
    if (dates instanceof Date) {
      this.applyValue(dates);
    } else {
      this.applyRange(dates);
    }
    this.closeAndFocusField();
  }

  private availableDates(
    dates: Date | DatePickerDateRange,
  ): Date | DatePickerDateRange | null {
    if (!this.isRange()) {
      return dates instanceof Date && !this.calendar.isUnavailable(dates) ? dates : null;
    }
    const range = clipRange(
      dates instanceof Date ? { start: dates, end: dates } : dates,
      this.minDate(),
      this.maxDate(),
    );
    return range &&
      !this.calendar.isUnavailable(range.start) &&
      !this.calendar.isUnavailable(range.end)
      ? range
      : null;
  }

  private isPicked(dates: Date | DatePickerDateRange): boolean {
    if (dates instanceof Date) {
      const value = this.value();
      return !!value && isSameDay(value, dates);
    }
    const range = this.range();
    return (
      !!range && isSameDay(range.start, dates.start) && isSameDay(range.end, dates.end)
    );
  }

  private shortcutLabel(shortcut: DatePickerShortcut): string {
    if (typeof shortcut !== 'string') {
      return shortcut.label;
    }
    const { today, shortcuts } = this.i18n.messages().datePicker;
    return shortcut === 'today' ? today : shortcuts[shortcut];
  }

  protected onPopoverKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      event.preventDefault();
      this.close();
      this.focus();
    }
  }

  /** Called by `<ea-popover>` when the user clicks outside the picker. */
  onPopoverCloseRequested(): void {
    this.close();
    this.onTouched();
  }

  private formatDate(date: Date): string {
    if (this.calendar.usesBundledNames()) {
      const months = this.i18n.messages().datePicker.months;
      return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
    }
    return new Intl.DateTimeFormat(this.effectiveLocale(), this.formatOptions()).format(
      date,
    );
  }

  private formatOptions(): Intl.DateTimeFormatOptions {
    switch (this.format()) {
      case 'short':
        return { dateStyle: 'short' };
      case 'long':
        return { dateStyle: 'long' };
      case 'medium':
      default:
        return { dateStyle: 'medium' };
    }
  }

  private toDate(val: DatePickerValue): Date | null {
    if (!val) {
      return null;
    }
    if (val instanceof Date) {
      return isNaN(val.getTime()) ? null : startOfDay(val);
    }
    const parsed = new Date(val);
    return isNaN(parsed.getTime()) ? null : startOfDay(parsed);
  }

  private isDateRange(
    val: DatePickerValue | DatePickerDateRange,
  ): val is DatePickerDateRange {
    return val !== null && typeof val === 'object' && !(val instanceof Date);
  }

  private toRange(range: DatePickerDateRange): DatePickerDateRange | null {
    const start = this.toDate(range.start);
    const end = this.toDate(range.end);
    return start && end ? orderRange(start, end) : null;
  }
}
