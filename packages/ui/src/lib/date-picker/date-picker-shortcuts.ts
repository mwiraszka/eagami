import { addDays, orderRange, startOfDay } from '../calendar/calendar-dates';
import type { CalendarDateRange, CalendarWeekStart } from '../calendar/calendar-types';
import type {
  DatePickerShortcut,
  DatePickerShortcutPreset,
} from './date-picker-shortcut-types';

type PresetDates = (
  today: Date,
  weekStartsOn: CalendarWeekStart,
) => Date | CalendarDateRange;

function weekOf(date: Date, weekStartsOn: CalendarWeekStart): CalendarDateRange {
  const start = addDays(date, -((date.getDay() - weekStartsOn + 7) % 7));
  return { start, end: addDays(start, 6) };
}

function monthOf(year: number, month: number): CalendarDateRange {
  return { start: new Date(year, month, 1), end: new Date(year, month + 1, 0) };
}

const PRESETS: Record<DatePickerShortcutPreset, PresetDates> = {
  today: today => today,
  yesterday: today => addDays(today, -1),
  tomorrow: today => addDays(today, 1),
  thisWeek: weekOf,
  lastWeek: (today, weekStartsOn) => weekOf(addDays(today, -7), weekStartsOn),
  last7Days: today => ({ start: addDays(today, -6), end: today }),
  last30Days: today => ({ start: addDays(today, -29), end: today }),
  thisMonth: today => monthOf(today.getFullYear(), today.getMonth()),
  lastMonth: today => monthOf(today.getFullYear(), today.getMonth() - 1),
  thisYear: today => ({
    start: new Date(today.getFullYear(), 0, 1),
    end: new Date(today.getFullYear(), 11, 31),
  }),
};

/** The whole days a shortcut stands for. */
export function shortcutDates(
  shortcut: DatePickerShortcut,
  today: Date,
  weekStartsOn: CalendarWeekStart,
): Date | CalendarDateRange {
  if (typeof shortcut === 'string') {
    return PRESETS[shortcut](today, weekStartsOn);
  }
  const { value } = shortcut;
  const dates = typeof value === 'function' ? value() : value;
  return dates instanceof Date
    ? startOfDay(dates)
    : orderRange(startOfDay(dates.start), startOfDay(dates.end));
}

/** The part of a range within the bounds, or null when none of it is. */
export function clipRange(
  { start, end }: CalendarDateRange,
  min: Date | null,
  max: Date | null,
): CalendarDateRange | null {
  const first = min && start < min ? startOfDay(min) : start;
  const last = max && end > max ? startOfDay(max) : end;
  return first <= last ? { start: first, end: last } : null;
}
