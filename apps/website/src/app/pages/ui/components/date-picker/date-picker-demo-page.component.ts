import {
  DatePickerComponent,
  type DatePickerControlValue,
  type DatePickerFormat,
  type DatePickerMode,
  type DatePickerShortcutPreset,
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
import { type DemoRowField, DemoRows, valueOptions } from '../_playground/demo-rows';
import { DemoRowsEditorComponent } from '../_playground/demo-rows-editor.component';
import { injectKnobState } from '../_playground/demo-state';
import { labelIconFor, labelIconKnob } from '../_playground/icon-knob';
import { type KnobValue, buildKnobs } from '../_playground/knob';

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

interface ShortcutRow {
  shortcut: DatePickerShortcutPreset;
}

const SHORTCUTS: readonly DatePickerShortcutPreset[] = [
  'today',
  'yesterday',
  'tomorrow',
  'thisWeek',
  'lastWeek',
  'last7Days',
  'last30Days',
  'thisMonth',
  'lastMonth',
  'thisYear',
];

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
    DemoRowsEditorComponent,
  ],
})
export class DatePickerDemoPageComponent {
  protected readonly messages = inject(WebI18nService).messages;
  protected readonly slug = SLUG;
  protected readonly knobs = [
    ...buildKnobs(PLAYGROUND_KNOBS['date-picker'], UI_API[SLUG]),
    labelIconKnob(),
  ];
  protected readonly state = injectKnobState<DatePickerKnobState>(
    SLUG,
    this.knobs,
    PLAYGROUND_KNOBS['date-picker'],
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

  protected readonly shortcutRows = new DemoRows<ShortcutRow>(
    () =>
      (['today', 'tomorrow', 'thisWeek', 'last7Days', 'thisMonth'] as const).map(
        shortcut => ({ shortcut }),
      ),
    () => ({ shortcut: 'today' }),
  );
  protected readonly shortcutFields = computed<readonly DemoRowField<ShortcutRow>[]>(
    () => [
      {
        key: 'shortcut',
        label: this.messages().ui.component.demos.datePicker.shortcut,
        control: 'select',
        options: valueOptions(SHORTCUTS),
      },
    ],
  );
  protected readonly shortcuts = computed(() =>
    this.shortcutRows.items().map(row => row.shortcut),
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
    const shortcuts = this.shortcuts();
    if (shortcuts.length > 0) {
      attributes.push(`[shortcuts]="[${shortcuts.map(name => `'${name}'`).join(', ')}]"`);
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
    this.state.reset();
    this.shortcutRows.reset();
  }
}
