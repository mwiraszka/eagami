import {
  type DateParseContext,
  parseDateInput,
  toAsciiDigits,
} from '../date-picker/parse-date';
import { type ParsedTime, type PeriodLabels, parseTypedTime } from '../time-picker/time';

// Two units, an hour marked with an h, or a word such as PM. Anything less is part
// of the date, as a bare 2026 also reads as 20:26.
const LOOKS_LIKE_TIME = /\d[:.h]\d|\dh$|[^\d\s.:h]/i;

const MARKED_TIME = /\d[:h]/i;

export interface DateTimeEntry {
  /** The day, at midnight. */
  date: Date;
  /** The time typed after the date, or `null` when there was none. */
  time: ParsedTime | null;
}

/**
 * Reads a hand-typed date with a time after it, such as `15 Apr 2026 14:30`,
 * `4/15/26, 2:30 pm` or `2026-04-15T14:30`. The date takes any shape the date
 * picker reads, and the time any the time picker does, as long as it has a
 * separator, an `h` or an AM or PM. Returns `null` when there is no date in it.
 */
export function parseDateTimeInput(
  text: string,
  context: DateParseContext,
  labels: PeriodLabels,
): DateTimeEntry | null {
  const words = toAsciiDigits(text)
    .replace(/(\d)T(\d)/i, '$1 $2')
    .replace(/[,،、]/g, ' ')
    .trim()
    .split(/\s+/);

  // The shortest ending that reads as a time leaves the most for the date
  for (let at = words.length - 1; at > 0; at--) {
    const ending = words.slice(at).join(' ');
    const time = LOOKS_LIKE_TIME.test(ending) ? parseTypedTime(ending, labels) : null;
    const date = time && parseDateInput(words.slice(0, at).join(' '), context);
    if (time && date) {
      return { date, time };
    }
  }

  // The date parser skips what it cannot read, which must not hide a mistyped time
  const entry = words.join(' ');
  const date = MARKED_TIME.test(entry) ? null : parseDateInput(entry, context);
  return date && { date, time: null };
}
