import {
  DatePickerComponent,
  type DatePickerControlValue,
  type DatePickerFormat,
  type DatePickerMode,
  type DatePickerSize,
  type DatePickerWeekStart,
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
  signal,
  untracked,
} from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

import { UI_API } from '@app/data/ui-api.generated';

import { UiComponentDemoLayoutComponent } from '../_layout/ui-component-demo-layout.component';
import {
  ComponentPlaygroundComponent,
  type KnobChange,
} from '../_playground/component-playground.component';
import { labelIconFor, labelIconKnob } from '../_playground/icon-knob';
import {
  type KnobValue,
  buildKnobs,
  initialKnobState,
  injectKnobDefaults,
} from '../_playground/knob';

interface DatePickerKnobState {
  // Index signature lets this typed state satisfy the playground's generic
  // KnobState input; the explicit fields below still drive checked bindings.
  [key: string]: KnobValue;
  label: string;
  labelIcon: string;
  placeholder: string;
  mode: DatePickerMode;
  size: DatePickerSize;
  format: DatePickerFormat;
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

const SLUG = 'date-picker';

@Component({
  selector: 'web-date-picker-demo-page',
  templateUrl: './date-picker-demo-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ReactiveFormsModule,
    DatePickerComponent,
    UiComponentDemoLayoutComponent,
    ComponentPlaygroundComponent,
  ],
})
export class DatePickerDemoPageComponent {
  protected readonly slug = SLUG;
  private readonly knobDefaults = injectKnobDefaults(SLUG);
  protected readonly knobs = [
    ...buildKnobs(PLAYGROUND_KNOBS['date-picker'], UI_API[SLUG]),
    labelIconKnob(),
  ];
  protected readonly state = signal<DatePickerKnobState>(
    initialKnobState(
      this.knobs,
      PLAYGROUND_KNOBS['date-picker'],
      this.knobDefaults,
    ) as DatePickerKnobState,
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

  protected readonly control = new FormControl<DatePickerControlValue>(null, {
    validators: () => (this.state().triggerError ? { required: true } : null),
  });

  private readonly mode = computed(() => this.state().mode);

  constructor() {
    // A date and a range are different shapes, so neither carries over a mode switch
    effect(() => {
      this.mode();
      untracked(() => this.control.setValue(null));
    });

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

  protected readonly labelIconComponent = labelIconFor(this.state);

  protected onKnob({ name, value }: KnobChange): void {
    this.state.update(current => ({ ...current, [name]: value }) as DatePickerKnobState);
  }

  protected reset(): void {
    this.state.set(
      initialKnobState(
        this.knobs,
        PLAYGROUND_KNOBS['date-picker'],
        this.knobDefaults,
      ) as DatePickerKnobState,
    );
  }
}
