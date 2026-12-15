import { TextareaComponent, type TextareaResize, type TextareaSize } from '@eagami/ui';
import { PLAYGROUND_KNOBS } from '@eagami/ui-knobs';

import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  signal,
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
import { labelIconFor, labelIconKnob } from '../_playground/icon-knob';
import {
  type KnobValue,
  buildKnobs,
  initialKnobState,
  injectKnobDefaults,
} from '../_playground/knob';
import { typedPlaceholderAttribute } from '../_playground/snippet';

interface TextareaKnobState {
  // Index signature lets this typed state satisfy the playground's generic
  // KnobState input; the explicit fields below still drive checked bindings.
  [key: string]: KnobValue;
  label: string;
  labelIcon: string;
  placeholder: string;
  size: TextareaSize;
  resize: TextareaResize;
  maxLength: number;
  showCount: boolean;
  minHeight: string;
  maxHeight: string;
  disabled: boolean;
  readonly: boolean;
  required: boolean;
  optional: boolean;
  typedHints: boolean;
  triggerError: boolean;
}

const SLUG = 'textarea';
const NO_HINTS: readonly string[] = [];

@Component({
  selector: 'web-textarea-demo-page',
  templateUrl: './textarea-demo-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ReactiveFormsModule,
    TextareaComponent,
    UiComponentDemoLayoutComponent,
    ComponentPlaygroundComponent,
    DemoRowsEditorComponent,
  ],
})
export class TextareaDemoPageComponent {
  protected readonly messages = inject(WebI18nService).messages;

  protected readonly slug = SLUG;
  private readonly knobDefaults = injectKnobDefaults(SLUG);
  protected readonly knobs = [
    ...buildKnobs(PLAYGROUND_KNOBS.textarea, UI_API[SLUG]),
    labelIconKnob(),
  ];
  protected readonly state = signal<TextareaKnobState>(
    initialKnobState(
      this.knobs,
      PLAYGROUND_KNOBS.textarea,
      this.knobDefaults,
    ) as TextareaKnobState,
  );

  protected readonly hints = new DemoRows<{ hint: string }>(
    () =>
      this.messages().ui.component.sharedOptions.typedPlaceholderHints.map(hint => ({
        hint,
      })),
    () => ({ hint: this.messages().ui.component.common.newItem }),
  );

  protected readonly hintFields = computed<readonly DemoRowField<{ hint: string }>[]>(
    () => [
      { key: 'hint', label: this.messages().ui.component.common.typedHint, wide: true },
    ],
  );

  protected readonly typedPlaceholder = computed(() =>
    this.state().typedHints ? this.hints.items().map(({ hint }) => hint) : NO_HINTS,
  );

  protected readonly extraAttributes = computed(() =>
    this.state().typedHints ? [typedPlaceholderAttribute(this.typedPlaceholder())] : [],
  );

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
    // The control panel is keyed by string; one cast bridges it back to the
    // statically typed state that keeps the live <ea-textarea> bindings checked.
    this.state.update(current => ({ ...current, [name]: value }) as TextareaKnobState);
  }

  protected reset(): void {
    this.hints.reset();
    this.state.set(
      initialKnobState(
        this.knobs,
        PLAYGROUND_KNOBS.textarea,
        this.knobDefaults,
      ) as TextareaKnobState,
    );
  }
}
