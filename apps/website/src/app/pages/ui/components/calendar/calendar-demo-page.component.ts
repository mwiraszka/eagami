import {
  CalendarComponent,
  type CalendarDateRange,
  type CalendarMode,
  type CalendarSize,
  type CalendarWeekStart,
} from '@eagami/ui';
import {
  DATE_PICKER_WEEKDAY_KNOBS,
  PLAYGROUND_KNOBS,
  parseDateListKnob,
} from '@eagami/ui-knobs';

import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  untracked,
} from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

import { UI_API } from '@app/data/ui-api.generated';
import { WebI18nService } from '@app/i18n/web-i18n.service';

import { UiComponentDemoLayoutComponent } from '../_layout/ui-component-demo-layout.component';
import {
  ComponentPlaygroundComponent,
  type KnobChange,
} from '../_playground/component-playground.component';
import { type DemoRowField, DemoRows } from '../_playground/demo-rows';
import { DemoRowsEditorComponent } from '../_playground/demo-rows-editor.component';
import { injectKnobState } from '../_playground/demo-state';
import { labelIconFor, labelIconKnob } from '../_playground/icon-knob';
import { type KnobValue, buildKnobs } from '../_playground/knob';
import { dataMember } from '../_playground/snippet';

interface CalendarKnobState {
  // Index signature lets this typed state satisfy the playground's generic
  // KnobState input; the explicit fields below still drive checked bindings.
  [key: string]: KnobValue;
  label: string;
  labelIcon: string;
  mode: CalendarMode;
  size: CalendarSize;
  weekStartsOn: string;
  minDate: string;
  maxDate: string;
  disabledDates: string;
  disabled: boolean;
  readonly: boolean;
  required: boolean;
  optional: boolean;
  triggerError: boolean;
}

interface MarkRow {
  date: string;
  label: string;
}

const SLUG = 'calendar';

function isoDate(date: Date): string {
  const pad = (value: number): string => String(value).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** A day of the current month, so the samples are on show when the page opens. */
function thisMonth(day: number): string {
  const today = new Date();
  return isoDate(new Date(today.getFullYear(), today.getMonth(), day));
}

function dateKnob(text: string): Date | null {
  const [entry] = parseDateListKnob(text);
  return entry instanceof Date ? entry : null;
}

@Component({
  selector: 'web-calendar-demo-page',
  templateUrl: './calendar-demo-page.component.html',
  styleUrl: './calendar-demo-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ReactiveFormsModule,
    CalendarComponent,
    UiComponentDemoLayoutComponent,
    ComponentPlaygroundComponent,
    DemoRowsEditorComponent,
  ],
})
export class CalendarDemoPageComponent {
  protected readonly messages = inject(WebI18nService).messages;

  protected readonly slug = SLUG;
  protected readonly knobs = [
    ...buildKnobs(PLAYGROUND_KNOBS[SLUG], UI_API[SLUG]),
    labelIconKnob(),
  ];
  protected readonly state = injectKnobState<CalendarKnobState>(
    SLUG,
    this.knobs,
    PLAYGROUND_KNOBS[SLUG],
  );
  protected readonly labelIconComponent = labelIconFor(this.state);

  protected readonly control = new FormControl<Date | CalendarDateRange | null>(null, {
    validators: () => (this.state().triggerError ? { required: true } : null),
  });
  private readonly mode = computed(() => this.state().mode);

  protected readonly marks = new DemoRows<MarkRow>(
    () => {
      const m = this.messages().ui.component.demos.calendar;
      return [
        { date: thisMonth(8), label: m.bookClub },
        { date: thisMonth(17), label: m.market },
        { date: thisMonth(24), label: m.openMic },
      ];
    },
    () => ({ date: thisMonth(12), label: this.messages().ui.component.common.newItem }),
  );

  protected readonly markFields = computed<readonly DemoRowField<MarkRow>[]>(() => [
    { key: 'date', label: this.messages().ui.component.demos.calendar.dateLabel },
    { key: 'label', label: this.messages().ui.component.common.label, wide: true },
  ]);

  protected readonly weekStartsOn = computed<CalendarWeekStart>(() =>
    this.state().weekStartsOn === 'Sunday' ? 0 : 1,
  );
  protected readonly minDate = computed(() => dateKnob(this.state().minDate));
  protected readonly maxDate = computed(() => dateKnob(this.state().maxDate));
  protected readonly disabledDates = computed(() =>
    parseDateListKnob(this.state().disabledDates),
  );
  protected readonly disabledWeekdays = computed(() => {
    const state = this.state();
    return DATE_PICKER_WEEKDAY_KNOBS.flatMap((knob, day) => (state[knob] ? [day] : []));
  });

  protected readonly extraAttributes = computed(() => [
    '[formControl]="control"',
    ...(this.weekStartsOn() === 0 ? ['[weekStartsOn]="0"'] : []),
    ...(this.minDate() ? ['[minDate]="minDate"'] : []),
    ...(this.maxDate() ? ['[maxDate]="maxDate"'] : []),
    ...(this.disabledDates().length ? ['[disabledDates]="disabledDates"'] : []),
    ...(this.disabledWeekdays().length
      ? [`[disabledWeekdays]="[${this.disabledWeekdays().join(', ')}]"`]
      : []),
  ]);

  protected readonly childMarkup = computed(() =>
    this.marks.items().length
      ? [
          '<ng-template #day let-date>',
          '  @for (event of eventsOn(date); track event) {',
          '    <span class="dot" aria-hidden="true"></span>',
          '    <span class="visually-hidden">{{ event }}</span>',
          '  }',
          '</ng-template>',
        ].join('\n')
      : '',
  );

  protected readonly dataSnippet = computed(() =>
    this.marks.items().length
      ? dataMember(
          'events',
          this.marks.items().map(({ date, label }) => ({ date, label })),
        )
      : '',
  );

  constructor() {
    // A date and a range are different shapes, so neither carries over a mode switch
    effect(() => {
      this.mode();
      untracked(() => this.control.setValue(null));
    });

    // The error stays for as long as its knob is on, whatever is picked
    effect(() => {
      if (this.state().disabled) {
        this.control.disable({ emitEvent: false });
      } else {
        this.control.enable({ emitEvent: false });
      }
      this.control.updateValueAndValidity({ emitEvent: false });
      if (this.state().triggerError) {
        this.control.markAsTouched();
      } else {
        this.control.markAsUntouched();
      }
    });
  }

  protected marksOn(date: Date): readonly MarkRow[] {
    const day = isoDate(date);
    return this.marks.items().filter(mark => mark.date.trim() === day);
  }

  protected onKnob({ name, value }: KnobChange): void {
    this.state.update(current => ({ ...current, [name]: value }) as CalendarKnobState);
  }

  protected reset(): void {
    this.state.reset();
    this.marks.reset();
    this.control.setValue(null);
  }
}
