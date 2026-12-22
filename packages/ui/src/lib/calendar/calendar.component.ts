import {
  ChangeDetectionStrategy,
  Component,
  type TemplateRef,
  computed,
  contentChild,
  effect,
  inject,
  input,
  model,
  output,
  untracked,
} from '@angular/core';

import { EagamiI18nService } from '../i18n/i18n.service';
import type { EaSize } from '../sizes';
import { CalendarPanelComponent } from './calendar-panel.component';
import { CalendarState } from './calendar-state';
import type {
  CalendarDateRange,
  CalendarMode,
  CalendarWeekStart,
} from './calendar-types';

/** Visual size of the calendar. */
export type CalendarSize = EaSize;

/**
 * Month grid that is always on show, for booking pages and event listings. Picks
 * one date, or a start and end date in `range` mode, within `minDate` and
 * `maxDate` and around disabled weekdays and dates. An `ng-template #day` draws
 * under each day's number, to mark it with a dot or a price, and any text in it
 * becomes part of the day's accessible name. The keyboard and the heading's
 * choice of months and years work as in `ea-date-picker`, which opens the same
 * grid from a field.
 */
@Component({
  selector: 'ea-calendar',
  imports: [CalendarPanelComponent],
  template: `
    <div
      class="ea-calendar"
      role="group"
      [class]="'ea-calendar--' + size()"
      [attr.aria-label]="ariaLabelledby() ? null : resolvedAriaLabel()"
      [attr.aria-labelledby]="ariaLabelledby() || null"
      [attr.aria-disabled]="disabled() || null">
      <ea-calendar-panel
        [inline]="true"
        [state]="calendar"
        [disabled]="disabled()"
        [dayTemplate]="dayTemplate()" />
    </div>
  `,
  styleUrl: './calendar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[attr.aria-label]': 'null',
    '[attr.aria-labelledby]': 'null',
  },
})
export class CalendarComponent {
  private readonly i18n = inject(EagamiI18nService);

  /** Accessible name of the calendar, falling back to the active locale's translation. */
  readonly ariaLabel = input<string | undefined>(undefined, { alias: 'aria-label' });
  /** Space-separated ids of the elements whose text names the calendar, in place of `aria-label`. */
  readonly ariaLabelledby = input<string | undefined>(undefined, {
    alias: 'aria-labelledby',
  });
  readonly size = input<CalendarSize>('md');
  /** Makes every date and the month navigation unavailable. */
  readonly disabled = input<boolean>(false);
  /** Picks one date, or a start and end date in `range` mode, where only the two ends need to be available days. */
  readonly mode = input<CalendarMode>('single');
  readonly minDate = input<Date | null>(null);
  readonly maxDate = input<Date | null>(null);
  /** Weekdays that cannot be picked, numbered as `Date.getDay()` does: 0 for Sunday through 6 for Saturday. */
  readonly disabledWeekdays = input<readonly number[]>([]);
  /** Individual dates and ranges that cannot be picked, on top of the `minDate` and `maxDate` bounds. */
  readonly disabledDates = input<readonly (Date | CalendarDateRange)[]>([]);
  readonly weekStartsOn = input<CalendarWeekStart>(1);
  readonly locale = input<string | undefined>(undefined);

  /** Selected date, two-way bindable via `[(value)]`. */
  readonly value = model<Date | null>(null);
  /** Selected start and end dates in `range` mode, two-way bindable via `[(range)]`. */
  readonly range = model<CalendarDateRange | null>(null);

  /** Fires when the user picks a date. */
  readonly changed = output<Date>();
  /** Fires in `range` mode when the user picks the second end of a range. */
  readonly rangeChanged = output<CalendarDateRange>();

  protected readonly dayTemplate = contentChild<TemplateRef<{ $implicit: Date }>>('day');

  protected readonly resolvedAriaLabel = computed(() => {
    const messages = this.i18n.messages().datePicker;
    return (
      this.ariaLabel() ??
      (this.mode() === 'range' ? messages.rangeDialogLabel : messages.dialogLabel)
    );
  });

  protected readonly calendar = new CalendarState({
    isRange: computed(() => this.mode() === 'range'),
    value: this.value,
    range: this.range,
    minDate: this.minDate,
    maxDate: this.maxDate,
    disabledWeekdays: this.disabledWeekdays,
    disabledDates: this.disabledDates,
    disabled: this.disabled,
    weekStartsOn: this.weekStartsOn,
    locale: computed(() => this.locale() ?? this.i18n.locale()),
    onDatePicked: date => {
      this.calendar.showMonthOf(date);
      this.value.set(date);
      this.changed.emit(date);
    },
    onRangePicked: range => {
      this.range.set(range);
      this.rangeChanged.emit(range);
    },
  });

  constructor() {
    // Brings a selection set from outside into view; one the user makes is there already
    effect(() => {
      const range = this.range();
      const ends =
        this.mode() === 'range'
          ? range
            ? [range.start, range.end]
            : []
          : [this.value()];
      const dates = ends.filter(date => date !== null);
      untracked(() => {
        if (dates.length > 0 && !dates.some(date => this.isInView(date))) {
          this.calendar.focusDate(dates[0]);
        } else if (!this.calendar.focusedDate()) {
          this.calendar.focusDate(dates[0] ?? new Date());
        }
      });
    });

    effect(() => {
      this.mode();
      untracked(() => this.calendar.rangeAnchor.set(null));
    });
  }

  private isInView(date: Date): boolean {
    return (
      date.getFullYear() === this.calendar.viewYear() &&
      date.getMonth() === this.calendar.viewMonth()
    );
  }
}
