import {
  MultiSelectComponent,
  type MultiSelectSize,
  type SelectOptions,
} from '@eagami/ui';
import { PLAYGROUND_KNOBS } from '@eagami/ui-knobs';

import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  signal,
} from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

import { UI_API } from '@app/data/ui-api.generated';

import { UiComponentDemoLayoutComponent } from '../_layout/ui-component-demo-layout.component';
import {
  ComponentPlaygroundComponent,
  type KnobChange,
} from '../_playground/component-playground.component';
import { DemoRowsEditorComponent } from '../_playground/demo-rows-editor.component';
import { labelIconFor, labelIconKnob } from '../_playground/icon-knob';
import {
  type KnobValue,
  buildKnobs,
  initialKnobState,
  injectKnobDefaults,
} from '../_playground/knob';
import { demoOptionGroups, optionsAttribute } from '../_playground/option-groups';
import { injectOptionRows } from '../_playground/option-rows';

interface MultiSelectKnobState {
  // Index signature lets this typed state satisfy the playground's generic
  // KnobState input; the explicit fields below still drive checked bindings.
  [key: string]: KnobValue;
  label: string;
  labelIcon: string;
  placeholder: string;
  size: MultiSelectSize;
  searchable: boolean;
  allowCreate: boolean;
  disabled: boolean;
  readonly: boolean;
  required: boolean;
  optional: boolean;
  maxVisibleChips: number;
  maxChipWidth: string;
  groupedOptions: boolean;
  firstGroup: string;
  firstGroupLabel: string;
  secondGroup: string;
  secondGroupLabel: string;
  triggerError: boolean;
}

const SLUG = 'multi-select';

@Component({
  selector: 'web-multi-select-demo-page',
  templateUrl: './multi-select-demo-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ReactiveFormsModule,
    MultiSelectComponent,
    UiComponentDemoLayoutComponent,
    ComponentPlaygroundComponent,
    DemoRowsEditorComponent,
  ],
})
export class MultiSelectDemoPageComponent {
  protected readonly slug = SLUG;
  private readonly knobDefaults = injectKnobDefaults(SLUG);
  protected readonly knobs = [
    ...buildKnobs(PLAYGROUND_KNOBS[SLUG], UI_API[SLUG]),
    labelIconKnob(),
  ];
  protected readonly state = signal<MultiSelectKnobState>(
    initialKnobState(
      this.knobs,
      PLAYGROUND_KNOBS[SLUG],
      this.knobDefaults,
    ) as MultiSelectKnobState,
  );

  protected readonly optionRows = injectOptionRows(shared => shared.fruitOptions);

  protected readonly options = computed<SelectOptions>(() => {
    const state = this.state();
    const options = this.optionRows.options();
    return state.groupedOptions ? demoOptionGroups(options, state) : options;
  });

  protected readonly extraAttributes = computed(() => [optionsAttribute(this.options())]);

  protected readonly control = new FormControl<readonly string[]>([], {
    nonNullable: true,
    validators: () => (this.state().triggerError ? { required: true } : null),
  });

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

  // What a consumer does for real: create the record, then select it. Here the
  // record is just another option appended to the list.
  protected onCreated(text: string): void {
    const value = text.toLowerCase();
    this.optionRows.rows.add({ label: text, value, disabled: false });
    this.control.setValue([...this.control.value, value]);
  }

  protected readonly labelIconComponent = labelIconFor(this.state);

  protected onKnob({ name, value }: KnobChange): void {
    this.state.update(current => ({ ...current, [name]: value }) as MultiSelectKnobState);
  }

  protected reset(): void {
    this.optionRows.rows.reset();
    this.state.set(
      initialKnobState(
        this.knobs,
        PLAYGROUND_KNOBS[SLUG],
        this.knobDefaults,
      ) as MultiSelectKnobState,
    );
  }
}
