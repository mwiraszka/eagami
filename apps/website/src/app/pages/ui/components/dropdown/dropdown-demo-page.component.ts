import { DropdownComponent, type DropdownSize, type SelectOptions } from '@eagami/ui';
import { PLAYGROUND_KNOBS } from '@eagami/ui-knobs';

import { ChangeDetectionStrategy, Component, computed, effect } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

import { UI_API } from '@app/data/ui-api.generated';

import { UiComponentDemoLayoutComponent } from '../_layout/ui-component-demo-layout.component';
import {
  ComponentPlaygroundComponent,
  type KnobChange,
} from '../_playground/component-playground.component';
import { DemoRowsEditorComponent } from '../_playground/demo-rows-editor.component';
import { LOADING_TIME_KNOB, injectDemoServer } from '../_playground/demo-server';
import { injectKnobState } from '../_playground/demo-state';
import { labelIconFor, labelIconKnob } from '../_playground/icon-knob';
import { type KnobValue, buildKnobs } from '../_playground/knob';
import { demoOptionGroups, optionsAttribute } from '../_playground/option-groups';
import { fruitSamples, injectOptionRows } from '../_playground/option-rows';

interface DropdownKnobState {
  // Index signature lets this typed state satisfy the playground's generic
  // KnobState input; the explicit fields below still drive checked bindings.
  [key: string]: KnobValue;
  label: string;
  labelIcon: string;
  placeholder: string;
  size: DropdownSize;
  disabled: boolean;
  readonly: boolean;
  required: boolean;
  optional: boolean;
  clearable: boolean;
  searchable: boolean;
  remoteSearch: boolean;
  loading: boolean;
  loadingTime: number;
  groupedOptions: boolean;
  firstGroup: string;
  firstGroupLabel: string;
  secondGroup: string;
  secondGroupLabel: string;
  triggerError: boolean;
}

const SLUG = 'dropdown';

@Component({
  selector: 'web-dropdown-demo-page',
  templateUrl: './dropdown-demo-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ReactiveFormsModule,
    DropdownComponent,
    UiComponentDemoLayoutComponent,
    ComponentPlaygroundComponent,
    DemoRowsEditorComponent,
  ],
})
export class DropdownDemoPageComponent {
  protected readonly slug = SLUG;
  protected readonly knobs = [
    ...buildKnobs(PLAYGROUND_KNOBS[SLUG], UI_API[SLUG]),
    LOADING_TIME_KNOB,
    labelIconKnob(),
  ];
  protected readonly state = injectKnobState<DropdownKnobState>(
    SLUG,
    this.knobs,
    PLAYGROUND_KNOBS[SLUG],
  );

  protected readonly optionRows = injectOptionRows(fruitSamples, { details: true });

  protected readonly options = computed<SelectOptions>(() => {
    const state = this.state();
    const options = this.optionRows.options();
    return state.groupedOptions ? demoOptionGroups(options, state) : options;
  });

  protected readonly server = injectDemoServer(
    this.options,
    () => this.state().loadingTime,
  );

  protected readonly extraAttributes = computed(() => [
    optionsAttribute(this.options()),
    ...(this.state().remoteSearch ? ['(searched)="search($event)"'] : []),
  ]);

  protected readonly control = new FormControl(null, {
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

  protected readonly labelIconComponent = labelIconFor(this.state);

  protected onKnob({ name, value }: KnobChange): void {
    this.state.update(current => ({ ...current, [name]: value }) as DropdownKnobState);
  }

  protected reset(): void {
    this.optionRows.rows.reset();
    this.state.reset();
  }
}
