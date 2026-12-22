import type { CalendarDateRange } from './calendar-types';

export function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(date.getDate() + days);
  return result;
}

// Clamping to the target month's length keeps the step at exactly one month; a
// bare setMonth overflows short months into the one after
export function addMonths(date: Date, months: number): Date {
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

export function orderRange(a: Date, b: Date): CalendarDateRange {
  return a <= b ? { start: a, end: b } : { start: b, end: a };
}
