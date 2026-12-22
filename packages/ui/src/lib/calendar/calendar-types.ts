/** Span of dates that includes both its start and its end. */
export interface CalendarDateRange {
  start: Date;
  end: Date;
}
/** First day of the week in the calendar grid (0 = Sunday, 1 = Monday). */
export type CalendarWeekStart = 0 | 1;
/** Whether a pick selects one date or a start and end date. */
export type CalendarMode = 'single' | 'range';
