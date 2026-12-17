import { isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  type ElementRef,
  Injector,
  PLATFORM_ID,
  afterNextRender,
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

import { isRtl } from '../direction';
import { LabelledFieldControlBase } from '../field/field-base.directive';
import { FieldLabelComponent } from '../field/field-label.component';
import { FieldMessagesComponent } from '../field/field-messages.component';
import { injectControlErrorState } from '../forms/control-error-state';
import { EagamiI18nService } from '../i18n/i18n.service';
import { CalendarIconComponent } from '../icons/calendar.component';
import { ChevronDownIconComponent } from '../icons/chevron-down.component';
import { ChevronLeftIconComponent } from '../icons/chevron-left.component';
import { ChevronRightIconComponent } from '../icons/chevron-right.component';
import { XIconComponent } from '../icons/x.component';
import { focusOnReveal } from '../popover/focus-on-reveal';
import { PopoverComponent } from '../popover/popover.component';
import { type EaSize } from '../sizes';
import { uniqueId } from '../unique-id';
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
export interface DatePickerDateRange {
  start: Date;
  end: Date;
}
/** Whether a pick selects one date or a start and end date. */
export type DatePickerMode = 'single' | 'range';
/** Value reported to Angular forms: a `Date` in `single` mode, a `DatePickerDateRange` in `range` mode. */
export type DatePickerControlValue = Date | DatePickerDateRange | null;

// A hyphen needs spaces around it, since ISO and some numeric dates contain one
const RANGE_SEPARATOR = /\s*–\s*|\s+-\s+/;

/** What the calendar shows: one month's days, one year's months, or a page of years. */
type CalendarView = 'days' | 'months' | 'years';

const MONTHS_PER_YEAR = 12;
const MONTH_COLUMNS = 3;

/** Years shown at once, on pages that start at a multiple of it: 1980, 2000, 2020. */
const YEARS_PER_PAGE = 20;
const YEAR_COLUMNS = 4;

/** A month or year to jump to. */
interface CalendarPeriod {
  /** The year, or the month counted from January of year 0. */
  index: number;
  text: string;
  /** Name read out where the text is shortened. */
  label: string | null;
  isCurrent: boolean;
  isSelected: boolean;
  isDisabled: boolean;
  isFocused: boolean;
}

interface CalendarDay {
  date: Date;
  day: number;
  isCurrentMonth: boolean;
  isToday: boolean;
  isSelected: boolean;
  isRangeStart: boolean;
  isRangeEnd: boolean;
  /** Strictly between the ends of the highlighted range. */
  isInRange: boolean;
  isDisabled: boolean;
  isFocused: boolean;
}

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
    ChevronDownIconComponent,
    ChevronLeftIconComponent,
    ChevronRightIconComponent,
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
  private readonly focusDayCellOnReveal = focusOnReveal(
    () => this.isOpen(),
    () => this.popover(),
    () => this.focusFocusedCell(),
  );
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly injector = inject(Injector);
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

  readonly value = model<Date | null>(null);
  /** Selected start and end dates in `range` mode, two-way bindable via `[(range)]`. */
  readonly range = model<DatePickerDateRange | null>(null);

  /** Fires when the selected date changes, including when cleared. */
  readonly changed = output<Date | null>();
  /** Fires in `range` mode when the selected range changes, including when cleared. */
  readonly rangeChanged = output<DatePickerDateRange | null>();

  readonly isOpen = signal(false);
  readonly viewYear = signal(new Date().getFullYear());
  readonly viewMonth = signal(new Date().getMonth());
  readonly focusedDate = signal<Date | null>(null);
  protected readonly view = signal<CalendarView>('days');
  private readonly _formDisabled = signal(false);
  private readonly isFocused = signal(false);
  /** Entry in progress, held verbatim until it is committed or abandoned. */
  private readonly draft = signal<string | null>(null);
  protected readonly rangeAnchor = signal<Date | null>(null);
  private readonly hoveredDate = signal<Date | null>(null);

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

  /** True when the active date locale is a registered locale we ship a bundle
   *  for (no distinct per-instance `locale` override), so the bundled calendar
   *  names apply and the calendar stays localized regardless of the runtime's
   *  `Intl` locale coverage. */
  private readonly bundleCalendarApplies = computed(
    () => this.effectiveLocale() === this.i18n.locale(),
  );

  /** Whether the runtime's `Intl` actually has date data for the active locale.
   *  Some browsers ship a reduced ICU that silently falls back to English for
   *  less common locales, so a matching request is not a given. */
  private readonly intlLocalizesEffectiveLocale = computed(() => {
    const requested = this.effectiveLocale();
    try {
      const resolved = new Intl.DateTimeFormat(requested).resolvedOptions().locale;
      return resolved.split('-')[0] === requested.split('-')[0];
    } catch {
      return false;
    }
  });

  /** Placeholder text, empty unless a `placeholder` is given. */
  readonly resolvedPlaceholder = computed(() => this.placeholder() ?? '');

  protected readonly isRange = computed(() => this.mode() === 'range');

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

  readonly monthYearLabel = computed(() => {
    const year = this.viewYear();
    const month = this.viewMonth();
    // Defer to the bundle only when Intl can't localize this locale: the
    // month/year heading carries locale-specific patterns (element order, era
    // markers, connective words) that Intl composes and a plain join cannot.
    if (this.bundleCalendarApplies() && !this.intlLocalizesEffectiveLocale()) {
      return `${this.i18n.messages().datePicker.months[month]} ${year}`;
    }
    return new Intl.DateTimeFormat(this.effectiveLocale(), {
      month: 'long',
      year: 'numeric',
    }).format(new Date(year, month, 1));
  });

  protected readonly headingText = computed(() => {
    switch (this.view()) {
      case 'days':
        return this.monthYearLabel();
      case 'months':
        return this.formatYear(this.viewYear());
      case 'years': {
        const first = this.firstYearOnPage();
        return `${this.formatYear(first)} – ${this.formatYear(first + YEARS_PER_PAGE - 1)}`;
      }
    }
  });

  /** Names the months or years on show, and the heading button that leads to them. */
  protected readonly nextViewLabel = computed(() => {
    const messages = this.i18n.messages().datePicker;
    return this.view() === 'days' ? messages.chooseMonth : messages.chooseYear;
  });
  protected readonly periodsLabel = computed(() => {
    const messages = this.i18n.messages().datePicker;
    return this.view() === 'months' ? messages.chooseMonth : messages.chooseYear;
  });

  protected readonly stepLabels = computed(() => {
    const messages = this.i18n.messages().datePicker;
    return this.view() === 'years'
      ? { previous: messages.previousYears, next: messages.nextYears }
      : { previous: messages.previousYear, next: messages.nextYear };
  });

  private readonly firstYearOnPage = computed(
    () => Math.floor(this.viewYear() / YEARS_PER_PAGE) * YEARS_PER_PAGE,
  );

  /** The year's months or the page's years, in rows. */
  protected readonly periods = computed<CalendarPeriod[][]>(() => {
    const byMonth = this.view() === 'months';
    const columns = byMonth ? MONTH_COLUMNS : YEAR_COLUMNS;
    const count = byMonth ? MONTHS_PER_YEAR : YEARS_PER_PAGE;
    const first = byMonth ? this.viewYear() * MONTHS_PER_YEAR : this.firstYearOnPage();
    const indexOf = (date: Date) =>
      byMonth ? this.monthIndex(date) : date.getFullYear();

    const focused = byMonth ? first + this.viewMonth() : this.viewYear();
    const today = indexOf(new Date());
    const range = this.range();
    const value = this.value();
    const selected = (this.isRange() ? [range?.start, range?.end] : [value]).flatMap(
      date => (date ? [indexOf(date)] : []),
    );
    const min = this.minDate();
    const max = this.maxDate();

    const cells = Array.from({ length: count }, (_, i): CalendarPeriod => {
      const index = first + i;
      return {
        index,
        text: byMonth ? this.monthName(i, 'short') : this.formatYear(index),
        label: byMonth ? this.monthName(i, 'long') : null,
        isCurrent: index === today,
        isSelected: selected.includes(index),
        isDisabled: (!!min && index < indexOf(min)) || (!!max && index > indexOf(max)),
        isFocused: index === focused,
      };
    });
    return Array.from({ length: count / columns }, (_, row) =>
      cells.slice(row * columns, (row + 1) * columns),
    );
  });

  readonly weekdayLabels = computed(() => {
    const start = this.weekStartsOn();
    // Weekday indices in display order; bundle names are Sunday-first (index 0)
    const order = Array.from({ length: 7 }, (_, i) => (i + start) % 7);
    if (this.bundleCalendarApplies()) {
      const short = this.i18n.messages().datePicker.weekdaysShort;
      return order.map(index => short[index]);
    }
    // A known Sunday (2024-01-07) anchors the offset into locale weekday names
    const base = new Date(2024, 0, 7);
    const formatter = new Intl.DateTimeFormat(this.effectiveLocale(), {
      weekday: 'short',
    });
    return order.map(index => {
      const date = new Date(base);
      date.setDate(base.getDate() + index);
      return formatter.format(date);
    });
  });

  /** Committed range, or the one being picked: from the anchor to the hovered or focused day. */
  private readonly highlightedRange = computed<DatePickerDateRange | null>(() => {
    if (!this.isRange()) {
      return null;
    }
    const anchor = this.rangeAnchor();
    if (!anchor) {
      return this.range();
    }
    return this.orderRange(anchor, this.hoveredDate() ?? this.focusedDate() ?? anchor);
  });

  readonly weeks = computed<CalendarDay[][]>(() => {
    const year = this.viewYear();
    const month = this.viewMonth();
    const start = this.weekStartsOn();

    const firstOfMonth = new Date(year, month, 1);
    const dayOfWeek = firstOfMonth.getDay();
    // Offset so grid starts on weekStartsOn (0=Sun, 1=Mon)
    const leading = (dayOfWeek - start + 7) % 7;

    const gridStart = new Date(year, month, 1 - leading);
    const today = this.startOfDay(new Date());
    const isRange = this.isRange();
    const selected = this.value();
    const highlight = this.highlightedRange();
    const focused = this.focusedDate();

    const rows: CalendarDay[][] = [];
    for (let row = 0; row < 6; row++) {
      const cells: CalendarDay[] = [];
      for (let col = 0; col < 7; col++) {
        const cellDate = new Date(gridStart);
        cellDate.setDate(gridStart.getDate() + row * 7 + col);
        const isRangeStart = !!highlight && this.isSameDay(cellDate, highlight.start);
        const isRangeEnd = !!highlight && this.isSameDay(cellDate, highlight.end);
        cells.push({
          date: cellDate,
          day: cellDate.getDate(),
          isCurrentMonth: cellDate.getMonth() === month,
          isToday: this.isSameDay(cellDate, today),
          isSelected: isRange
            ? isRangeStart || isRangeEnd
            : !!selected && this.isSameDay(cellDate, selected),
          isRangeStart,
          isRangeEnd,
          isInRange:
            !!highlight && cellDate > highlight.start && cellDate < highlight.end,
          isDisabled: this.isUnavailable(cellDate),
          isFocused: focused ? this.isSameDay(cellDate, focused) : false,
        });
      }
      rows.push(cells);
    }
    return rows;
  });

  writeValue(val: DatePickerValue | DatePickerDateRange): void {
    this.draft.set(null);
    if (this.isRange()) {
      const range = this.isDateRange(val) ? this.toRange(val) : null;
      this.range.set(range);
      if (range) {
        this.viewYear.set(range.start.getFullYear());
        this.viewMonth.set(range.start.getMonth());
      }
      return;
    }
    const date = this.isDateRange(val) ? null : this.toDate(val);
    this.value.set(date);
    if (date) {
      this.viewYear.set(date.getFullYear());
      this.viewMonth.set(date.getMonth());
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
    this.viewYear.set(current.getFullYear());
    this.viewMonth.set(current.getMonth());
    this.focusedDate.set(this.startOfDay(current));
    this.view.set('days');
    this.isOpen.set(true);
    this.focusDayCellOnReveal();
  }

  /** Closes the calendar popover. */
  close(): void {
    this.isOpen.set(false);
    this.focusedDate.set(null);
    this.rangeAnchor.set(null);
    this.hoveredDate.set(null);
  }

  // The roving cell of whichever view is showing
  private focusFocusedCell(): void {
    // The calendar lives inside the popover surface, which `<ea-popover>`
    // teleports to `document.body`, so the lookup starts from the surface's own
    // id rather than the document. Two pickers open at once would otherwise
    // both match and steal each other's focus.
    if (!this.isBrowser) {
      return;
    }
    const surface = this.document.getElementById(this.dialogId());
    const focusedCell = surface?.querySelector<HTMLButtonElement>(
      '.ea-date-picker__day--focused, .ea-date-picker__period--focused',
    );
    focusedCell?.focus();
  }

  /** Moves keyboard focus to the date field. */
  focus(): void {
    this.inputEl()?.nativeElement.focus();
  }

  selectDay(day: CalendarDay): void {
    if (day.isDisabled) {
      // aria-disabled days still take DOM focus on click, so the roving state
      // must follow or keyboard navigation resumes from the wrong cell
      this.focusedDate.set(this.startOfDay(day.date));
      return;
    }
    this.pick(this.startOfDay(day.date));
  }

  // Previews the range ending at the day under the pointer
  protected onDayHover(day: CalendarDay): void {
    if (this.rangeAnchor()) {
      this.hoveredDate.set(day.date);
    }
  }

  protected rangeDayLabel(day: CalendarDay): string | null {
    const messages = this.i18n.messages().datePicker;
    if (day.isRangeStart) {
      return messages.rangeStartDay(day.day);
    }
    return day.isRangeEnd ? messages.rangeEndDay(day.day) : null;
  }

  protected onGridLeave(): void {
    this.hoveredDate.set(null);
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

  private pick(date: Date): void {
    if (this.isRange()) {
      const anchor = this.rangeAnchor();
      if (!anchor) {
        this.rangeAnchor.set(date);
        this.focusedDate.set(date);
        return;
      }
      this.applyRange(this.orderRange(anchor, date));
    } else {
      this.applyValue(date);
    }
    this.close();
    this.focus();
  }

  // Days lead to the year's months, and those to the years
  protected openNextView(): void {
    this.hoveredDate.set(null);
    this.view.update(view => (view === 'days' ? 'months' : 'years'));
    this.focusCellAfterRender();
  }

  // A year leads on to its months, and a month to its days
  protected choosePeriod(period: CalendarPeriod): void {
    // As with a day that cannot be picked, a click still moves the roving focus
    this.showPeriod(period.index);
    if (period.isDisabled) {
      return;
    }
    if (this.view() === 'years') {
      this.view.set('months');
    } else {
      this.view.set('days');
      this.pullFocusIntoView();
    }
    this.focusCellAfterRender();
  }

  private showPeriod(index: number): void {
    if (this.view() === 'years') {
      this.viewYear.set(index);
    } else {
      this.viewYear.set(Math.floor(index / MONTHS_PER_YEAR));
      this.viewMonth.set(index % MONTHS_PER_YEAR);
    }
  }

  // Turns a whole page while the years are showing
  private stepYears(direction: 1 | -1): void {
    const years = this.view() === 'years' ? YEARS_PER_PAGE : 1;
    this.viewYear.update(year => year + direction * years);
    this.pullFocusIntoView();
  }

  goToPrevMonth(): void {
    const month = this.viewMonth();
    if (month === 0) {
      this.viewMonth.set(11);
      this.viewYear.update(y => y - 1);
    } else {
      this.viewMonth.set(month - 1);
    }
    this.pullFocusIntoView();
  }

  goToNextMonth(): void {
    const month = this.viewMonth();
    if (month === 11) {
      this.viewMonth.set(0);
      this.viewYear.update(y => y + 1);
    } else {
      this.viewMonth.set(month + 1);
    }
    this.pullFocusIntoView();
  }

  goToPrevYear(): void {
    this.stepYears(-1);
  }

  goToNextYear(): void {
    this.stepYears(1);
  }

  /**
   * Moves the roving date into the month now on screen, keeping the day where
   * the month is long enough. Without this the only tabbable day cell stays in
   * the month the user navigated away from, so inside the focus-trapped dialog
   * no day is reachable and the next arrow key snaps the view back.
   */
  private pullFocusIntoView(): void {
    const year = this.viewYear();
    const month = this.viewMonth();
    const day = this.focusedDate()?.getDate() ?? 1;
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    this.focusedDate.set(new Date(year, month, Math.min(day, daysInMonth)));
  }

  goToToday(): void {
    const today = this.startOfDay(new Date());
    this.viewYear.set(today.getFullYear());
    this.viewMonth.set(today.getMonth());
    this.focusedDate.set(today);
    this.view.set('days');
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
    if (!parsed || this.isUnavailable(parsed)) {
      return;
    }
    const current = this.value();
    if (!current || !this.isSameDay(parsed, current)) {
      this.applyValue(this.startOfDay(parsed));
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
    if (!first || !second || this.isUnavailable(first) || this.isUnavailable(second)) {
      return;
    }
    const next = this.orderRange(this.startOfDay(first), this.startOfDay(second));
    const current = this.range();
    if (
      !current ||
      !this.isSameDay(next.start, current.start) ||
      !this.isSameDay(next.end, current.end)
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
      this.viewYear.set(range.start.getFullYear());
      this.viewMonth.set(range.start.getMonth());
    }
    this.onChange(range);
    this.onTouched();
    this.rangeChanged.emit(range);
  }

  private applyValue(date: Date | null): void {
    this.draft.set(null);
    this.value.set(date);
    if (date) {
      this.viewYear.set(date.getFullYear());
      this.viewMonth.set(date.getMonth());
    }
    this.onChange(date);
    this.onTouched();
    this.changed.emit(date);
  }

  private isUnavailable(date: Date): boolean {
    const min = this.minDate();
    const max = this.maxDate();
    return (
      (!!min && date < this.startOfDay(min)) ||
      (!!max && date > this.startOfDay(max)) ||
      this.disabledWeekdays().includes(date.getDay()) ||
      this.disabledDates().some(entry => this.covers(entry, date))
    );
  }

  private covers(entry: Date | DatePickerDateRange, date: Date): boolean {
    if (entry instanceof Date) {
      return this.isSameDay(entry, date);
    }
    const day = this.startOfDay(date);
    return day >= this.startOfDay(entry.start) && day <= this.startOfDay(entry.end);
  }

  handleGridKeydown(event: KeyboardEvent): void {
    if (!this.isOpen()) {
      return;
    }
    const focused = this.focusedDate() ?? this.startOfDay(new Date());
    const rtl = isRtl(event.currentTarget as Element);
    let next: Date | null;

    switch (event.key) {
      case 'ArrowLeft':
        next = this.addDays(focused, rtl ? 1 : -1);
        break;
      case 'ArrowRight':
        next = this.addDays(focused, rtl ? -1 : 1);
        break;
      case 'ArrowUp':
        next = this.addDays(focused, -7);
        break;
      case 'ArrowDown':
        next = this.addDays(focused, 7);
        break;
      case 'PageUp':
        next = this.addMonths(focused, event.shiftKey ? -12 : -1);
        break;
      case 'PageDown':
        next = this.addMonths(focused, event.shiftKey ? 12 : 1);
        break;
      case 'Home':
        next = this.addDays(focused, -focused.getDay() + this.weekStartsOn());
        if (next > focused) {
          next = this.addDays(next, -7);
        }
        break;
      case 'End': {
        const weekStart = this.weekStartsOn();
        const offset = (focused.getDay() - weekStart + 7) % 7;
        next = this.addDays(focused, 6 - offset);
        break;
      }
      case 'Enter':
      case ' ': {
        event.preventDefault();
        const current = this.focusedDate();
        if (!current || this.isUnavailable(current)) {
          return;
        }
        this.pick(this.startOfDay(current));
        return;
      }
      default:
        return;
    }

    if (next) {
      event.preventDefault();
      this.hoveredDate.set(null);
      this.focusedDate.set(next);
      this.viewYear.set(next.getFullYear());
      this.viewMonth.set(next.getMonth());
      this.focusCellAfterRender();
    }
  }

  protected handlePeriodKeydown(event: KeyboardEvent): void {
    const byMonth = this.view() === 'months';
    const columns = byMonth ? MONTH_COLUMNS : YEAR_COLUMNS;
    const page = byMonth ? MONTHS_PER_YEAR : YEARS_PER_PAGE;
    const index = byMonth
      ? this.viewYear() * MONTHS_PER_YEAR + this.viewMonth()
      : this.viewYear();
    const forward = isRtl(event.currentTarget as Element) ? -1 : 1;
    // Every page starts a row, so a cell's column follows from its index alone
    const column = index % columns;
    const steps: Record<string, number> = {
      ArrowLeft: -forward,
      ArrowRight: forward,
      ArrowUp: -columns,
      ArrowDown: columns,
      PageUp: -page,
      PageDown: page,
      Home: -column,
      End: columns - 1 - column,
    };
    const step = steps[event.key];
    if (step === undefined) {
      return;
    }
    event.preventDefault();
    this.showPeriod(index + step);
    this.focusCellAfterRender();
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

  // Internal helpers
  private focusCellAfterRender(): void {
    afterNextRender(() => this.focusFocusedCell(), { injector: this.injector });
  }

  private monthIndex(date: Date): number {
    return date.getFullYear() * MONTHS_PER_YEAR + date.getMonth();
  }

  private monthName(month: number, length: 'short' | 'long'): string {
    if (this.bundleCalendarApplies() && !this.intlLocalizesEffectiveLocale()) {
      return this.i18n.messages().datePicker.months[month];
    }
    return new Intl.DateTimeFormat(this.effectiveLocale(), { month: length }).format(
      new Date(2024, month, 1),
    );
  }

  private formatYear(year: number): string {
    if (this.bundleCalendarApplies() && !this.intlLocalizesEffectiveLocale()) {
      return String(year);
    }
    return new Intl.DateTimeFormat(this.effectiveLocale(), { year: 'numeric' }).format(
      new Date(year, 0, 1),
    );
  }

  private formatDate(date: Date): string {
    if (this.bundleCalendarApplies() && !this.intlLocalizesEffectiveLocale()) {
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
      return isNaN(val.getTime()) ? null : this.startOfDay(val);
    }
    const parsed = new Date(val);
    return isNaN(parsed.getTime()) ? null : this.startOfDay(parsed);
  }

  private isDateRange(
    val: DatePickerValue | DatePickerDateRange,
  ): val is DatePickerDateRange {
    return val !== null && typeof val === 'object' && !(val instanceof Date);
  }

  private toRange(range: DatePickerDateRange): DatePickerDateRange | null {
    const start = this.toDate(range.start);
    const end = this.toDate(range.end);
    return start && end ? this.orderRange(start, end) : null;
  }

  private orderRange(a: Date, b: Date): DatePickerDateRange {
    return a <= b ? { start: a, end: b } : { start: b, end: a };
  }

  private startOfDay(date: Date): Date {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
  }

  private isSameDay(a: Date, b: Date): boolean {
    return (
      a.getFullYear() === b.getFullYear() &&
      a.getMonth() === b.getMonth() &&
      a.getDate() === b.getDate()
    );
  }

  private addDays(date: Date, days: number): Date {
    const result = new Date(date);
    result.setDate(date.getDate() + days);
    return result;
  }

  private addMonths(date: Date, months: number): Date {
    // Clamping to the target month's length keeps the step at exactly one
    // month; a bare setMonth overflows short months into the one after
    const daysInTarget = new Date(
      date.getFullYear(),
      date.getMonth() + months + 1,
      0,
    ).getDate();
    return new Date(
      date.getFullYear(),
      date.getMonth() + months,
      Math.min(date.getDate(), daysInTarget),
    );
  }
}
