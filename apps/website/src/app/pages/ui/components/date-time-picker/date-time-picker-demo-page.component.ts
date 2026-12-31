import {
  type DatePickerFormat,
  type DatePickerWeekStart,
  DateTimePickerComponent,
  type DateTimePickerSize,
  type TimePickerFormat,
} from '@eagami/ui';
import {
  DATE_PICKER_WEEKDAY_KNOBS,
  PLAYGROUND_KNOBS,
  parseDateListKnob,
} from '@eagami/ui-knobs';

import { ChangeDetectionStrategy, Component, computed, effect } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

import { UI_API } from '@app/data/ui-api.generated';

import { UiComponentDemoLayoutComponent } from '../_layout/ui-component-demo-layout.component';
import {
  ComponentPlaygroundComponent,
  type KnobChange,
} from '../_playground/component-playground.component';
import { injectKnobState } from '../_playground/demo-state';
import { labelIconFor, labelIconKnob } from '../_playground/icon-knob';
import { type KnobValue, buildKnobs } from '../_playground/knob';

interface DateTimePickerKnobState {
  // Index signature lets this typed state satisfy the playground's generic
  // KnobState input; the explicit fields below still drive checked bindings.
  [key: string]: KnobValue;
  label: string;
  labelIcon: string;
  placeholder: string;
  size: DateTimePickerSize;
  format: DatePickerFormat;
  timeFormat: TimePickerFormat;
  includeSeconds: boolean;
  minuteStep: number;
  secondStep: number;
  defaultTime: string;
  disabled: boolean;
  readonly: boolean;
  required: boolean;
  optional: boolean;
  weekStartsOn: string;
  disableMondays: boolean;
  disableTuesdays: boolean;
  disableWednesdays: boolean;
  disableThursdays: boolean;
  disableFridays: boolean;
  disableSaturdays: boolean;
  disableSundays: boolean;
  disabledDates: string;
  triggerError: boolean;
}

const SLUG = 'date-time-picker';

@Component({
  selector: 'web-date-time-picker-demo-page',
  templateUrl: './date-time-picker-demo-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ReactiveFormsModule,
    DateTimePickerComponent,
    UiComponentDemoLayoutComponent,
    ComponentPlaygroundComponent,
  ],
})
export class DateTimePickerDemoPageComponent {
  protected readonly slug = SLUG;
  protected readonly knobs = [
    ...buildKnobs(PLAYGROUND_KNOBS['date-time-picker'], UI_API[SLUG]),
    labelIconKnob(),
  ];
  protected readonly state = injectKnobState<DateTimePickerKnobState>(
    SLUG,
    this.knobs,
    PLAYGROUND_KNOBS['date-time-picker'],
  );

  protected readonly weekStartsOn = computed<DatePickerWeekStart>(() =>
    this.state().weekStartsOn === 'Sunday' ? 0 : 1,
  );

  protected readonly disabledWeekdays = computed(() => {
    const state = this.state();
    return DATE_PICKER_WEEKDAY_KNOBS.flatMap((knob, day) => (state[knob] ? [day] : []));
  });

  protected readonly disabledDates = computed(() =>
    parseDateListKnob(this.state().disabledDates),
  );

  protected readonly extraAttributes = computed(() => {
    const attributes: string[] = [];
    if (this.weekStartsOn() === 0) {
      attributes.push('[weekStartsOn]="0"');
    }
    const weekdays = this.disabledWeekdays();
    if (weekdays.length > 0) {
      attributes.push(`[disabledWeekdays]="[${weekdays.join(', ')}]"`);
    }
    if (this.disabledDates().length > 0) {
      attributes.push('[disabledDates]="disabledDates"');
    }
    return attributes;
  });

  protected readonly control = new FormControl<Date | null>(null, {
    validators: () => (this.state().triggerError ? { required: true } : null),
  });

  protected readonly labelIconComponent = labelIconFor(this.state);

  constructor() {
    // The demo-only `triggerError` knob forces a validation error for as long
    // as it stays on, so the localized message persists no matter what value is
    // entered or which other controls change.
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

  protected onKnob({ name, value }: KnobChange): void {
    this.state.update(
      current => ({ ...current, [name]: value }) as DateTimePickerKnobState,
    );
  }

  protected reset(): void {
    this.state.reset();
  }
}
