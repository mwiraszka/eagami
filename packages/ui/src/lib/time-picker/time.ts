/** Whether hours run to 12 with an AM or PM beside them, or to 23. */
export type TimeFormat = '12h' | '24h';

/** One column of the time: its hours, minutes or seconds. */
export type TimeUnit = 'hours' | 'minutes' | 'seconds';

export interface ParsedTime {
  readonly hours: number;
  readonly minutes: number;
  readonly seconds: number;
}

/** What the active locale calls the two halves of the day. */
export interface PeriodLabels {
  am: string;
  pm: string;
}

/** Pad a 0–59 unit to two digits. */
export function pad2(n: number): string {
  return n < 10 ? `0${n}` : `${n}`;
}

/**
 * Reads a hand-typed time, leniently. Bare digits are a 24-hour clock ("5" is
 * 05:00, "130" is 01:30, "1234" is 12:34, "123456" adds seconds); `:`, `.`,
 * `h`, and spaces all separate units ("17h30", "12.34", "12 34"); a trailing
 * AM/PM token, in English or the current locale's labels, reads the hour on
 * the 12-hour clock ("5pm" is 17:00, "12am" is 00:00). Returns `null` for
 * anything that names no valid time.
 */
export function parseTypedTime(text: string, labels: PeriodLabels): ParsedTime | null {
  let rest = text.trim().toLowerCase();

  let period: 'am' | 'pm' | null = null;
  const tokens: [string, 'am' | 'pm'][] = [
    [labels.am.toLowerCase(), 'am'],
    [labels.pm.toLowerCase(), 'pm'],
    ['a.m.', 'am'],
    ['p.m.', 'pm'],
    ['am', 'am'],
    ['pm', 'pm'],
    ['a', 'am'],
    ['p', 'pm'],
  ];
  for (const [token, kind] of tokens) {
    if (token && rest.endsWith(token)) {
      rest = rest.slice(0, -token.length).trim();
      period = kind;
      break;
    }
  }

  const separated = rest.replace(/[.h]/g, ':').replace(/\s+/g, ':').replace(/:$/, '');

  let hours: number;
  let minutes: number;
  let seconds: number;

  const parts = /^(\d{1,2})(?::(\d{1,2})(?::(\d{1,2}))?)?$/.exec(separated);
  if (parts) {
    hours = parseInt(parts[1], 10);
    minutes = parts[2] !== undefined ? parseInt(parts[2], 10) : 0;
    seconds = parts[3] !== undefined ? parseInt(parts[3], 10) : 0;
  } else if (/^\d{3,6}$/.test(separated)) {
    // An unbroken run splits from the right: minutes take two digits, seconds
    // two more when present, and the hour keeps whatever is left
    const withSeconds = separated.length >= 5;
    const tail = withSeconds ? separated.slice(-4) : separated.slice(-2);
    hours = parseInt(separated.slice(0, separated.length - tail.length), 10);
    minutes = parseInt(tail.slice(0, 2), 10);
    seconds = withSeconds ? parseInt(tail.slice(2), 10) : 0;
  } else {
    return null;
  }

  if (minutes > 59 || seconds > 59) {
    return null;
  }

  if (period === null) {
    return hours <= 23 ? { hours, minutes, seconds } : null;
  }

  if (hours > 12) {
    return null;
  }
  return { hours: (hours % 12) + (period === 'pm' ? 12 : 0), minutes, seconds };
}

/** Parse `"HH:MM"` / `"HH:MM:SS"`; returns `null` for any malformed input. */
export function parseTime(input: string | null | undefined): ParsedTime | null {
  if (!input) {
    return null;
  }
  const match = /^(\d{1,2}):(\d{1,2})(?::(\d{1,2}))?$/.exec(input.trim());
  if (!match) {
    return null;
  }
  const hours = clamp(parseInt(match[1], 10), 0, 23);
  const minutes = clamp(parseInt(match[2], 10), 0, 59);
  const seconds = match[3] !== undefined ? clamp(parseInt(match[3], 10), 0, 59) : 0;
  if (isNaN(hours) || isNaN(minutes) || isNaN(seconds)) {
    return null;
  }
  return { hours, minutes, seconds };
}

function clamp(n: number, lo: number, hi: number): number {
  return Math.min(hi, Math.max(lo, n));
}

export function formatTime(time: ParsedTime, includeSeconds: boolean): string {
  const base = `${pad2(time.hours)}:${pad2(time.minutes)}`;
  return includeSeconds ? `${base}:${pad2(time.seconds)}` : base;
}

/** The time as people read it, on the 12- or 24-hour clock. */
export function displayTime(
  { hours, minutes, seconds }: ParsedTime,
  format: TimeFormat,
  includeSeconds: boolean,
  labels: PeriodLabels,
): string {
  const tail = `:${pad2(minutes)}${includeSeconds ? `:${pad2(seconds)}` : ''}`;
  if (format === '24h') {
    return `${pad2(hours)}${tail}`;
  }
  return `${toTwelveHour(hours)}${tail} ${hours < 12 ? labels.am : labels.pm}`;
}

/** An hour on the 12-hour clock, where midnight and noon are both 12. */
export function toTwelveHour(hours: number): number {
  return hours % 12 === 0 ? 12 : hours % 12;
}

/** Wrap-around step for a unit. Hours wrap at 24, minutes/seconds at 60. */
export function nextTime(
  current: ParsedTime,
  unit: TimeUnit,
  direction: 1 | -1,
  minuteStep: number,
  secondStep: number,
): ParsedTime {
  const { hours, minutes, seconds } = current;
  if (unit === 'hours') {
    const nextHours = (hours + direction + 24) % 24;
    return { hours: nextHours, minutes, seconds };
  }
  if (unit === 'minutes') {
    const nextMinutes = (minutes + direction * minuteStep + 60) % 60;
    return { hours, minutes: nextMinutes, seconds };
  }
  const nextSeconds = (seconds + direction * secondStep + 60) % 60;
  return { hours, minutes, seconds: nextSeconds };
}
