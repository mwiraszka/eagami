import { type Signal, computed, inject, signal } from '@angular/core';

import { EagamiI18nService } from '../i18n/i18n.service';
import { isSameDay, orderRange, startOfDay } from './calendar-dates';
import type { CalendarDateRange, CalendarWeekStart } from './calendar-types';

/** What the calendar shows: one month's days, one year's months, or a page of years. */
export type CalendarView = 'days' | 'months' | 'years';

export const MONTHS_PER_YEAR = 12;
export const MONTH_COLUMNS = 3;

/** Years shown at once, on pages that start at a multiple of it: 1980, 2000, 2020. */
export const YEARS_PER_PAGE = 20;
export const YEAR_COLUMNS = 4;

/** A month or year to jump to. */
export interface CalendarPeriod {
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

export interface CalendarDay {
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

/** What a calendar takes from the component it belongs to. */
export interface CalendarConfig {
  isRange: Signal<boolean>;
  value: Signal<Date | null>;
  range: Signal<CalendarDateRange | null>;
  minDate: Signal<Date | null>;
  maxDate: Signal<Date | null>;
  disabledWeekdays: Signal<readonly number[]>;
  disabledDates: Signal<readonly (Date | CalendarDateRange)[]>;
  /** Makes every date unavailable. */
  disabled?: Signal<boolean>;
  /** Leaves the dates on show but keeps them from being picked. */
  readonly?: Signal<boolean>;
  weekStartsOn: Signal<CalendarWeekStart>;
  /** Locale the dates are written in. */
  locale: Signal<string>;
  onDatePicked: (date: Date) => void;
  onRangePicked: (range: CalendarDateRange) => void;
}

/**
 * The month on show, the days in it and the pick in progress, behind both
 * `ea-calendar` and the date picker's popover. `ea-calendar-panel` renders it.
 * Create it in an injection context.
 */
export class CalendarState {
  private readonly i18n = inject(EagamiI18nService);

  readonly viewYear = signal(new Date().getFullYear());
  readonly viewMonth = signal(new Date().getMonth());
  readonly focusedDate = signal<Date | null>(null);
  readonly view = signal<CalendarView>('days');
  /** First end of a range whose other end is still to be picked. */
  readonly rangeAnchor = signal<Date | null>(null);
  readonly hoveredDate = signal<Date | null>(null);

  constructor(private readonly config: CalendarConfig) {}

  readonly isRange = computed(() => this.config.isRange());
  readonly weekStartsOn = computed(() => this.config.weekStartsOn());

  /** True when the active date locale is a registered locale we ship a bundle
   *  for (no distinct per-instance `locale` override), so the bundled calendar
   *  names apply and the calendar stays localized regardless of the runtime's
   *  `Intl` locale coverage. */
  private readonly bundleCalendarApplies = computed(
    () => this.config.locale() === this.i18n.locale(),
  );

  /** Whether the runtime's `Intl` actually has date data for the active locale.
   *  Some browsers ship a reduced ICU that silently falls back to English for
   *  less common locales, so a matching request is not a given. */
  private readonly intlLocalizesEffectiveLocale = computed(() => {
    const requested = this.config.locale();
    try {
      const resolved = new Intl.DateTimeFormat(requested).resolvedOptions().locale;
      return resolved.split('-')[0] === requested.split('-')[0];
    } catch {
      return false;
    }
  });

  /** Whether dates are written with the bundled names, for a locale `Intl` lacks. */
  readonly usesBundledNames = computed(
    () => this.bundleCalendarApplies() && !this.intlLocalizesEffectiveLocale(),
  );

  readonly monthYearLabel = computed(() => {
    const year = this.viewYear();
    const month = this.viewMonth();
    // Defer to the bundle only when Intl can't localize this locale: the
    // month/year heading carries locale-specific patterns (element order, era
    // markers, connective words) that Intl composes and a plain join cannot.
    if (this.usesBundledNames()) {
      return `${this.i18n.messages().datePicker.months[month]} ${year}`;
    }
    return new Intl.DateTimeFormat(this.config.locale(), {
      month: 'long',
      year: 'numeric',
    }).format(new Date(year, month, 1));
  });

  readonly headingText = computed(() => {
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
  readonly nextViewLabel = computed(() => {
    const messages = this.i18n.messages().datePicker;
    return this.view() === 'days' ? messages.chooseMonth : messages.chooseYear;
  });
  readonly periodsLabel = computed(() => {
    const messages = this.i18n.messages().datePicker;
    return this.view() === 'months' ? messages.chooseMonth : messages.chooseYear;
  });

  readonly stepLabels = computed(() => {
    const messages = this.i18n.messages().datePicker;
    return this.view() === 'years'
      ? { previous: messages.previousYears, next: messages.nextYears }
      : { previous: messages.previousYear, next: messages.nextYear };
  });

  private readonly firstYearOnPage = computed(
    () => Math.floor(this.viewYear() / YEARS_PER_PAGE) * YEARS_PER_PAGE,
  );

  /** The year's months or the page's years, in rows. */
  readonly periods = computed<CalendarPeriod[][]>(() => {
    const byMonth = this.view() === 'months';
    const columns = byMonth ? MONTH_COLUMNS : YEAR_COLUMNS;
    const count = byMonth ? MONTHS_PER_YEAR : YEARS_PER_PAGE;
    const first = byMonth ? this.viewYear() * MONTHS_PER_YEAR : this.firstYearOnPage();
    const indexOf = (date: Date) =>
      byMonth ? this.monthIndex(date) : date.getFullYear();

    const focused = byMonth ? first + this.viewMonth() : this.viewYear();
    const today = indexOf(new Date());
    const range = this.config.range();
    const value = this.config.value();
    const selected = (
      this.config.isRange() ? [range?.start, range?.end] : [value]
    ).flatMap(date => (date ? [indexOf(date)] : []));
    const min = this.config.minDate();
    const max = this.config.maxDate();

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
    const start = this.config.weekStartsOn();
    // Weekday indices in display order; bundle names are Sunday-first (index 0)
    const order = Array.from({ length: 7 }, (_, i) => (i + start) % 7);
    if (this.bundleCalendarApplies()) {
      const short = this.i18n.messages().datePicker.weekdaysShort;
      return order.map(index => short[index]);
    }
    // A known Sunday (2024-01-07) anchors the offset into locale weekday names
    const base = new Date(2024, 0, 7);
    const formatter = new Intl.DateTimeFormat(this.config.locale(), {
      weekday: 'short',
    });
    return order.map(index => {
      const date = new Date(base);
      date.setDate(base.getDate() + index);
      return formatter.format(date);
    });
  });

  /** Committed range, or the one being picked: from the anchor to the hovered or focused day. */
  private readonly highlightedRange = computed<CalendarDateRange | null>(() => {
    if (!this.config.isRange()) {
      return null;
    }
    const anchor = this.rangeAnchor();
    if (!anchor) {
      return this.config.range();
    }
    return orderRange(anchor, this.hoveredDate() ?? this.focusedDate() ?? anchor);
  });

  readonly weeks = computed<CalendarDay[][]>(() => {
    const year = this.viewYear();
    const month = this.viewMonth();
    const start = this.config.weekStartsOn();

    const firstOfMonth = new Date(year, month, 1);
    const dayOfWeek = firstOfMonth.getDay();
    // Offset so grid starts on weekStartsOn (0=Sun, 1=Mon)
    const leading = (dayOfWeek - start + 7) % 7;

    const gridStart = new Date(year, month, 1 - leading);
    const today = startOfDay(new Date());
    const isRange = this.config.isRange();
    const selected = this.config.value();
    const highlight = this.highlightedRange();
    const focused = this.focusedDate();

    const rows: CalendarDay[][] = [];
    for (let row = 0; row < 6; row++) {
      const cells: CalendarDay[] = [];
      for (let col = 0; col < 7; col++) {
        const cellDate = new Date(gridStart);
        cellDate.setDate(gridStart.getDate() + row * 7 + col);
        const isRangeStart = !!highlight && isSameDay(cellDate, highlight.start);
        const isRangeEnd = !!highlight && isSameDay(cellDate, highlight.end);
        cells.push({
          date: cellDate,
          day: cellDate.getDate(),
          isCurrentMonth: cellDate.getMonth() === month,
          isToday: isSameDay(cellDate, today),
          isSelected: isRange
            ? isRangeStart || isRangeEnd
            : !!selected && isSameDay(cellDate, selected),
          isRangeStart,
          isRangeEnd,
          isInRange:
            !!highlight && cellDate > highlight.start && cellDate < highlight.end,
          isDisabled: this.isUnavailable(cellDate),
          isFocused: focused ? isSameDay(cellDate, focused) : false,
        });
      }
      rows.push(cells);
    }
    return rows;
  });

  /** Shows the month a date falls in. */
  showMonthOf(date: Date): void {
    this.viewYear.set(date.getFullYear());
    this.viewMonth.set(date.getMonth());
  }

  /** Shows a date's month and makes the date the grid's tab stop. */
  focusDate(date: Date): void {
    this.showMonthOf(date);
    this.focusedDate.set(startOfDay(date));
  }

  /** Drops the tab stop and any half-picked range. */
  release(): void {
    this.focusedDate.set(null);
    this.rangeAnchor.set(null);
    this.hoveredDate.set(null);
  }

  /** Selects a date, or an end of the range, unless it is unavailable. */
  pick(date: Date): void {
    const day = startOfDay(date);
    // A day that cannot be picked still takes DOM focus on click, so the roving
    // state must follow or keyboard navigation resumes from the wrong cell
    this.focusedDate.set(day);
    if (this.isUnavailable(day) || this.config.readonly?.()) {
      return;
    }
    if (!this.isRange()) {
      this.config.onDatePicked(day);
      return;
    }
    const anchor = this.rangeAnchor();
    if (!anchor) {
      this.rangeAnchor.set(day);
      return;
    }
    this.rangeAnchor.set(null);
    this.hoveredDate.set(null);
    this.config.onRangePicked(orderRange(anchor, day));
  }

  // Days lead to the year's months, and those to the years
  openNextView(): void {
    this.hoveredDate.set(null);
    this.view.update(view => (view === 'days' ? 'months' : 'years'));
  }

  // A year leads on to its months, and a month to its days
  choosePeriod(period: CalendarPeriod): void {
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
  }

  showPeriod(index: number): void {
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
    const today = startOfDay(new Date());
    this.viewYear.set(today.getFullYear());
    this.viewMonth.set(today.getMonth());
    this.focusedDate.set(today);
    this.view.set('days');
  }

  isUnavailable(date: Date): boolean {
    const min = this.config.minDate();
    const max = this.config.maxDate();
    return (
      !!this.config.disabled?.() ||
      (!!min && date < startOfDay(min)) ||
      (!!max && date > startOfDay(max)) ||
      this.config.disabledWeekdays().includes(date.getDay()) ||
      this.config.disabledDates().some(entry => this.covers(entry, date))
    );
  }

  private covers(entry: Date | CalendarDateRange, date: Date): boolean {
    if (entry instanceof Date) {
      return isSameDay(entry, date);
    }
    const day = startOfDay(date);
    return day >= startOfDay(entry.start) && day <= startOfDay(entry.end);
  }

  private monthIndex(date: Date): number {
    return date.getFullYear() * MONTHS_PER_YEAR + date.getMonth();
  }

  private monthName(month: number, length: 'short' | 'long'): string {
    if (this.usesBundledNames()) {
      return this.i18n.messages().datePicker.months[month];
    }
    return new Intl.DateTimeFormat(this.config.locale(), { month: length }).format(
      new Date(2024, month, 1),
    );
  }

  private formatYear(year: number): string {
    if (this.usesBundledNames()) {
      return String(year);
    }
    return new Intl.DateTimeFormat(this.config.locale(), { year: 'numeric' }).format(
      new Date(year, 0, 1),
    );
  }
}
