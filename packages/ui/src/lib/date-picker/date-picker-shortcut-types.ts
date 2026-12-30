import type { CalendarDateRange } from '../calendar/calendar-types';

/** A date or range the date picker names and works out by itself, in the active locale. */
export type DatePickerShortcutPreset =
  | 'today'
  | 'yesterday'
  | 'tomorrow'
  | 'thisWeek'
  | 'lastWeek'
  | 'last7Days'
  | 'last30Days'
  | 'thisMonth'
  | 'lastMonth'
  | 'thisYear';

/** A date or range under a label of its own. */
export interface DatePickerCustomShortcut {
  label: string;
  /** The date or range, or a function giving it each time the calendar opens. */
  value: Date | CalendarDateRange | (() => Date | CalendarDateRange);
}

/** One entry of the date picker's `shortcuts`. */
export type DatePickerShortcut = DatePickerShortcutPreset | DatePickerCustomShortcut;
