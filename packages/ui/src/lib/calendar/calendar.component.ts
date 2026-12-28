import {
  ChangeDetectionStrategy,
  Component,
  Injector,
  type TemplateRef,
  afterNextRender,
  computed,
  contentChild,
  effect,
  forwardRef,
  inject,
  input,
  model,
  output,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { type ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

import { LabelledFieldControlBase } from '../field/field-base.directive';
import { FieldLabelComponent } from '../field/field-label.component';
import { FieldMessagesComponent } from '../field/field-messages.component';
import { injectControlErrorState } from '../forms/control-error-state';
import { EagamiI18nService } from '../i18n/i18n.service';
import type { EaSize } from '../sizes';
import { uniqueId } from '../unique-id';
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
 * grid from a field. Integrates with Angular forms via `ControlValueAccessor`,
 * with a `CalendarDateRange` as the value in `range` mode.
 */
@Component({
  selector: 'ea-calendar',
  imports: [CalendarPanelComponent, FieldLabelComponent, FieldMessagesComponent],
  templateUrl: './calendar.component.html',
  styleUrl: './calendar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[attr.aria-label]': 'null',
    '[attr.aria-labelledby]': 'null',
  },
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CalendarComponent),
      multi: true,
    },
  ],
})
export class CalendarComponent
  extends LabelledFieldControlBase
  implements ControlValueAccessor
{
  private readonly injector = inject(Injector);
  protected readonly i18n = inject(EagamiI18nService);

  /** Accessible name of the calendar when no visible `label` is set, falling back to the active locale's translation. */
  readonly ariaLabel = input<string | undefined>(undefined, { alias: 'aria-label' });
  /** Space-separated ids of the elements whose text names the calendar, in place of `aria-label`. */
  readonly ariaLabelledby = input<string | undefined>(undefined, {
    alias: 'aria-labelledby',
  });
  readonly size = input<CalendarSize>('md');
  /** Makes every date and the month navigation unavailable. */
  readonly disabled = input<boolean>(false);
  /** Keeps the dates from being picked, while the months can still be browsed. */
  readonly readonly = input<boolean>(false);
  readonly id = input<string>(uniqueId('ea-calendar'));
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
  /** Fires with the first day of the month on show, for the month it opens on and each one after, so its availability can be loaded. */
  readonly monthChanged = output<Date>();

  private readonly panel = viewChild.required(CalendarPanelComponent);
  protected readonly dayTemplate = contentChild<TemplateRef<{ $implicit: Date }>>('day');

  private readonly _formDisabled = signal(false);
  private onChange: (value: Date | CalendarDateRange) => void = () => {};
  private onTouched: () => void = () => {};

  protected readonly isDisabled = computed(() => this.disabled() || this._formDisabled());

  private readonly errorState = injectControlErrorState({
    errorMsg: this.errorMsg,
    errorMessages: this.errorMessages,
    showErrorsOn: this.showErrorsOn,
    focus: () => this.focus(),
  });
  protected readonly errorText = this.errorState.error;
  protected readonly hasError = this.errorState.hasError;
  protected readonly showHint = computed(() => !!this.hint() && !this.hasError());

  protected readonly labelledBy = computed(
    () => this.ariaLabelledby() || (this.label() ? `${this.id()}-label` : null),
  );

  // A group has no required state of its own, so the requirement is described instead
  protected readonly describedBy = computed(() => {
    if (this.hasError()) {
      return `${this.id()}-error`;
    }
    const ids = [
      ...(this.showHint() ? [`${this.id()}-hint`] : []),
      ...(this.required() ? [`${this.id()}-required`] : []),
    ];
    return ids.join(' ') || null;
  });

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
    disabled: this.isDisabled,
    readonly: this.readonly,
    weekStartsOn: this.weekStartsOn,
    locale: computed(() => this.locale() ?? this.i18n.locale()),
    onDatePicked: date => {
      this.calendar.showMonthOf(date);
      this.value.set(date);
      this.onChange(date);
      this.changed.emit(date);
    },
    onRangePicked: range => {
      this.range.set(range);
      this.onChange(range);
      this.rangeChanged.emit(range);
    },
  });

  constructor() {
    super();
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

    // After the effect above, which picks the month the calendar opens on
    effect(() => {
      const month = new Date(this.calendar.viewYear(), this.calendar.viewMonth(), 1);
      untracked(() => this.monthChanged.emit(month));
    });

    effect(() => {
      this.mode();
      untracked(() => this.calendar.rangeAnchor.set(null));
    });
  }

  writeValue(value: Date | CalendarDateRange | null): void {
    if (this.mode() === 'range') {
      this.range.set(value instanceof Date ? null : value);
    } else {
      this.value.set(value instanceof Date ? value : null);
    }
  }

  registerOnChange(fn: (value: Date | CalendarDateRange) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this._formDisabled.set(isDisabled);
  }

  /** Moves keyboard focus to the selected day, or to the day the arrow keys start from. */
  override focus(): void {
    this.panel().focusCell();
  }

  // Turning the month replaces the focused day, which browsers report as focus
  // going nowhere, so where it ends up is only known once the new month is drawn
  protected onFocusOut(event: FocusEvent): void {
    const root = event.currentTarget as HTMLElement;
    if (event.relatedTarget instanceof Node) {
      if (!root.contains(event.relatedTarget)) {
        this.onTouched();
      }
      return;
    }
    afterNextRender(
      () => {
        if (!root.contains(root.ownerDocument.activeElement)) {
          this.onTouched();
        }
      },
      { injector: this.injector },
    );
  }

  private isInView(date: Date): boolean {
    return (
      date.getFullYear() === this.calendar.viewYear() &&
      date.getMonth() === this.calendar.viewMonth()
    );
  }
}
