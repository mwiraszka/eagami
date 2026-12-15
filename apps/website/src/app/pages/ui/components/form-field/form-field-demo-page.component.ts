import { FormFieldComponent, type FormFieldSize } from '@eagami/ui';
import { PLAYGROUND_KNOBS } from '@eagami/ui-knobs';

import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  linkedSignal,
} from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

import { UI_API } from '@app/data/ui-api.generated';
import { WebI18nService } from '@app/i18n/web-i18n.service';

import { UiComponentDemoLayoutComponent } from '../_layout/ui-component-demo-layout.component';
import {
  ComponentPlaygroundComponent,
  type KnobChange,
} from '../_playground/component-playground.component';
import { labelIconFor, labelIconKnob } from '../_playground/icon-knob';
import {
  type KnobValue,
  type PlaygroundKnob,
  buildKnobs,
  initialKnobState,
  injectKnobDefaults,
} from '../_playground/knob';
import { childElement } from '../_playground/snippet';
import { demoTextKnob } from '../_playground/text-knob';

interface FormFieldKnobState {
  // Index signature lets this typed state satisfy the playground's generic
  // KnobState input; the explicit fields below still drive checked bindings.
  [key: string]: KnobValue;
  inputType: string;
  inputPlaceholder: string;
  label: string;
  labelIcon: string;
  hint: string;
  size: FormFieldSize;
  required: boolean;
  optional: boolean;
  triggerError: boolean;
}

const SLUG = 'form-field';

// The projected control is the visitor's own element, so these sit outside the field's API
const INPUT_TYPE_KNOB: PlaygroundKnob = {
  name: 'inputType',
  control: 'select',
  options: ['text', 'email', 'password', 'search', 'tel', 'url'],
  default: 'email',
  demoOnly: true,
};

@Component({
  selector: 'web-form-field-demo-page',
  templateUrl: './form-field-demo-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ReactiveFormsModule,
    FormFieldComponent,
    UiComponentDemoLayoutComponent,
    ComponentPlaygroundComponent,
  ],
})
export class FormFieldDemoPageComponent {
  protected readonly messages = inject(WebI18nService).messages;

  protected readonly slug = SLUG;
  private readonly knobDefaults = injectKnobDefaults(SLUG);
  protected readonly knobs = [
    ...buildKnobs(PLAYGROUND_KNOBS[SLUG], UI_API[SLUG]),
    labelIconKnob(),
    INPUT_TYPE_KNOB,
    demoTextKnob('inputPlaceholder'),
  ];
  protected readonly state = linkedSignal(() => this.initialState());

  protected readonly childMarkup = computed(() => {
    const { inputType, inputPlaceholder } = this.state();
    return childElement('input', [
      `type="${inputType}"`,
      inputPlaceholder && `placeholder="${inputPlaceholder}"`,
    ]);
  });

  protected readonly control = new FormControl('', {
    validators: () => (this.state().triggerError ? { required: true } : null),
  });

  constructor() {
    // The demo-only `triggerError` knob forces a validation error for as long
    // as it stays on, so the localized message persists no matter what value is
    // entered or which other controls change.
    effect(() => {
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
    // statically typed state that keeps the live <ea-form-field> bindings checked.
    this.state.update(current => ({ ...current, [name]: value }) as FormFieldKnobState);
  }

  protected reset(): void {
    this.state.set(this.initialState());
  }

  private initialState(): FormFieldKnobState {
    return initialKnobState(this.knobs, PLAYGROUND_KNOBS[SLUG], {
      ...this.knobDefaults,
      inputPlaceholder: this.messages().ui.component.demos.formField.emailPlaceholder,
    }) as FormFieldKnobState;
  }
}
