import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  Injector,
  type TemplateRef,
  afterNextRender,
  inject,
  input,
} from '@angular/core';

import { isRtl } from '../direction';
import { EagamiI18nService } from '../i18n/i18n.service';
import { ChevronDownIconComponent } from '../icons/chevron-down.component';
import { ChevronLeftIconComponent } from '../icons/chevron-left.component';
import { ChevronRightIconComponent } from '../icons/chevron-right.component';
import { addDays, addMonths, startOfDay } from './calendar-dates';
import {
  type CalendarDay,
  type CalendarPeriod,
  type CalendarState,
  MONTHS_PER_YEAR,
  MONTH_COLUMNS,
  YEARS_PER_PAGE,
  YEAR_COLUMNS,
} from './calendar-state';

/** The month grid with its heading and footer, shared by `ea-calendar` and the date picker. */
@Component({
  selector: 'ea-calendar-panel',
  imports: [
    ChevronDownIconComponent,
    ChevronLeftIconComponent,
    ChevronRightIconComponent,
    NgTemplateOutlet,
  ],
  templateUrl: './calendar-panel.component.html',
  styleUrl: './calendar-panel.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.ea-calendar-panel--inline]': 'inline()' },
})
export class CalendarPanelComponent {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly injector = inject(Injector);
  protected readonly i18n = inject(EagamiI18nService);

  readonly state = input.required<CalendarState>();
  /** Whether the grid is always on the page rather than opened in a dialog. */
  readonly inline = input<boolean>(false);
  readonly disabled = input<boolean>(false);
  readonly readonly = input<boolean>(false);
  /** Drawn under each day's number. */
  readonly dayTemplate = input<TemplateRef<{ $implicit: Date }> | undefined>(undefined);

  // The roving cell of whichever view is showing
  focusCell(): void {
    this.host.nativeElement
      .querySelector<HTMLButtonElement>(
        '.ea-calendar__day--focused, .ea-calendar__period--focused',
      )
      ?.focus();
  }

  protected openNextView(): void {
    this.state().openNextView();
    this.focusCellAfterRender();
  }

  protected choosePeriod(period: CalendarPeriod): void {
    this.state().choosePeriod(period);
    if (!period.isDisabled) {
      this.focusCellAfterRender();
    }
  }

  // Previews the range ending at the day under the pointer
  protected onDayHover(day: CalendarDay): void {
    if (this.state().rangeAnchor()) {
      this.state().hoveredDate.set(day.date);
    }
  }

  protected rangeDayLabel(day: CalendarDay): string | null {
    const messages = this.i18n.messages().datePicker;
    if (day.isRangeStart) {
      return messages.rangeStartDay(day.day);
    }
    return day.isRangeEnd ? messages.rangeEndDay(day.day) : null;
  }

  protected handleGridKeydown(event: KeyboardEvent): void {
    const state = this.state();
    const focused = state.focusedDate();
    if (!focused) {
      return;
    }
    const step = isRtl(event.currentTarget as Element) ? -1 : 1;
    // Days since the start of the focused week
    const column = (focused.getDay() - state.weekStartsOn() + 7) % 7;
    let next: Date;

    switch (event.key) {
      case 'ArrowLeft':
        next = addDays(focused, -step);
        break;
      case 'ArrowRight':
        next = addDays(focused, step);
        break;
      case 'ArrowUp':
        next = addDays(focused, -7);
        break;
      case 'ArrowDown':
        next = addDays(focused, 7);
        break;
      case 'PageUp':
        next = addMonths(focused, event.shiftKey ? -12 : -1);
        break;
      case 'PageDown':
        next = addMonths(focused, event.shiftKey ? 12 : 1);
        break;
      case 'Home':
        next = addDays(focused, -column);
        break;
      case 'End':
        next = addDays(focused, 6 - column);
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        state.pick(startOfDay(focused));
        return;
      default:
        return;
    }

    event.preventDefault();
    state.hoveredDate.set(null);
    state.focusDate(next);
    this.focusCellAfterRender();
  }

  protected handlePeriodKeydown(event: KeyboardEvent): void {
    const state = this.state();
    const byMonth = state.view() === 'months';
    const columns = byMonth ? MONTH_COLUMNS : YEAR_COLUMNS;
    const page = byMonth ? MONTHS_PER_YEAR : YEARS_PER_PAGE;
    const index = byMonth
      ? state.viewYear() * MONTHS_PER_YEAR + state.viewMonth()
      : state.viewYear();
    const forward = isRtl(event.currentTarget as Element) ? -1 : 1;
    // Every page starts a row, so a cell's column follows from its index alone
    const column = index % columns;
    const steps: Record<string, number> = {
      ArrowLeft: -forward,
      ArrowRight: forward,
      ArrowUp: -columns,
      ArrowDown: columns,
      PageUp: -page,
      PageDown: page,
      Home: -column,
      End: columns - 1 - column,
    };
    const step = steps[event.key];
    if (step === undefined) {
      return;
    }
    event.preventDefault();
    state.showPeriod(index + step);
    this.focusCellAfterRender();
  }

  private focusCellAfterRender(): void {
    afterNextRender(() => this.focusCell(), { injector: this.injector });
  }
}
