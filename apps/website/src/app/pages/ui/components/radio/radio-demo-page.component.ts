import { RadioComponent, RadioGroupComponent, type RadioSize } from '@eagami/ui';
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
import { injectOptionRows } from '../_playground/option-rows';
import { childElement } from '../_playground/snippet';

interface RadioKnobState {
  // Index signature lets this typed state satisfy the playground's generic
  // KnobState input; the explicit fields below still drive checked bindings.
  [key: string]: KnobValue;
  label: string;
  labelIcon: string;
  size: RadioSize;
  disabled: boolean;
  readonly: boolean;
  optional: boolean;
  triggerError: boolean;
}

const SLUG = 'radio';
// The playground demos the group, so its inputs supply the snippet's defaults
const API_SLUG = 'radio-group';

@Component({
  selector: 'web-radio-demo-page',
  templateUrl: './radio-demo-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ReactiveFormsModule,
    RadioComponent,
    RadioGroupComponent,
    UiComponentDemoLayoutComponent,
    ComponentPlaygroundComponent,
    DemoRowsEditorComponent,
  ],
})
export class RadioDemoPageComponent {
  protected readonly slug = SLUG;
  private readonly knobDefaults = injectKnobDefaults(SLUG);
  protected readonly knobs = [
    ...buildKnobs(PLAYGROUND_KNOBS.radio, UI_API[API_SLUG]),
    labelIconKnob(),
  ];
  protected readonly state = signal<RadioKnobState>(
    initialKnobState(
      this.knobs,
      PLAYGROUND_KNOBS.radio,
      this.knobDefaults,
    ) as RadioKnobState,
  );

  protected readonly optionRows = injectOptionRows(shared => shared.fruitOptions);

  protected readonly childMarkup = computed(() =>
    this.optionRows
      .options()
      .map(({ value, label, disabled }) =>
        childElement('ea-radio', [
          `value="${value}"`,
          `label="${label}"`,
          !!disabled && '[disabled]="true"',
        ]),
      )
      .join('\n'),
  );

  protected readonly control = new FormControl<string | null>(this.firstValue(), {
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
    // The control panel is keyed by string; one cast bridges it back to the
    // statically typed state that keeps the live <ea-radio> bindings checked.
    this.state.update(current => ({ ...current, [name]: value }) as RadioKnobState);
  }

  protected reset(): void {
    this.optionRows.rows.reset();
    this.control.setValue(this.firstValue());
    this.state.set(
      initialKnobState(
        this.knobs,
        PLAYGROUND_KNOBS.radio,
        this.knobDefaults,
      ) as RadioKnobState,
    );
  }

  private firstValue(): string | null {
    return this.optionRows.options()[0]?.value ?? null;
  }
}
