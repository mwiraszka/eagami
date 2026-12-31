/**
 * Writes a date in the locale's own style, or as day, month and year with the
 * month names given, for a locale the runtime's `Intl` has no data for.
 */
export function formatDate(
  date: Date,
  style: 'short' | 'medium' | 'long',
  locale: string,
  months: readonly string[] | null,
): string {
  if (months) {
    return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
  }
  return new Intl.DateTimeFormat(locale, { dateStyle: style }).format(date);
}
