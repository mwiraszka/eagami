import {
  StepComponent,
  StepperComponent,
  type StepperOrientation,
  type StepperSize,
} from '@eagami/ui';
import { PLAYGROUND_KNOBS } from '@eagami/ui-knobs';

import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';

import { UI_API } from '@app/data/ui-api.generated';
import { WebI18nService } from '@app/i18n/web-i18n.service';

import { UiComponentDemoLayoutComponent } from '../_layout/ui-component-demo-layout.component';
import {
  ComponentPlaygroundComponent,
  type KnobChange,
} from '../_playground/component-playground.component';
import { type DemoRowField, DemoRows } from '../_playground/demo-rows';
import { DemoRowsEditorComponent } from '../_playground/demo-rows-editor.component';
import { type KnobValue, buildKnobs, initialKnobState } from '../_playground/knob';
import { childElement } from '../_playground/snippet';

interface StepperKnobState {
  // Index signature lets this typed state satisfy the playground's generic
  // KnobState input; the explicit fields below still drive checked bindings.
  [key: string]: KnobValue;
  linear: boolean;
  orientation: StepperOrientation;
  size: StepperSize;
}

const SLUG = 'stepper';

interface StepRow {
  label: string;
  content: string;
  completed: boolean;
  optional: boolean;
  disabled: boolean;
  errorMsg: string;
}

const UNSET = { completed: false, optional: false, disabled: false, errorMsg: '' };

@Component({
  selector: 'web-stepper-demo-page',
  templateUrl: './stepper-demo-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    StepComponent,
    StepperComponent,
    UiComponentDemoLayoutComponent,
    ComponentPlaygroundComponent,
    DemoRowsEditorComponent,
  ],
})
export class StepperDemoPageComponent {
  protected readonly messages = inject(WebI18nService).messages;
  protected readonly slug = SLUG;
  protected readonly knobs = buildKnobs(PLAYGROUND_KNOBS.stepper, UI_API[SLUG]);
  protected readonly state = signal<StepperKnobState>(
    initialKnobState(this.knobs, PLAYGROUND_KNOBS.stepper) as StepperKnobState,
  );

  protected readonly steps = new DemoRows<StepRow>(
    () => {
      const m = this.messages().ui.component.demos.stepper;
      return [
        { label: m.accountLabel, content: m.accountContent, ...UNSET },
        { label: m.profileLabel, content: m.profileContent, ...UNSET },
        { label: m.reviewLabel, content: m.reviewContent, ...UNSET },
      ];
    },
    () => {
      const common = this.messages().ui.component.common;
      return { label: common.newItem, content: common.content, ...UNSET };
    },
  );

  protected readonly fields = computed<readonly DemoRowField<StepRow>[]>(() => {
    const common = this.messages().ui.component.common;
    return [
      { key: 'label', label: common.label },
      { key: 'content', label: common.content, wide: true },
      { key: 'errorMsg', label: common.errorMsg, wide: true },
      { key: 'completed', label: common.completed, control: 'checkbox' },
      { key: 'optional', label: common.optional, control: 'checkbox' },
      { key: 'disabled', label: common.disabled, control: 'checkbox' },
    ];
  });

  protected readonly childMarkup = computed(() =>
    this.steps
      .items()
      .map(({ label, content, completed, optional, disabled, errorMsg }) =>
        childElement(
          'ea-step',
          [
            `label="${label}"`,
            completed && '[completed]="true"',
            optional && '[optional]="true"',
            disabled && '[disabled]="true"',
            errorMsg && `errorMsg="${errorMsg}"`,
          ],
          content,
        ),
      )
      .join('\n'),
  );

  protected onKnob({ name, value }: KnobChange): void {
    this.state.update(current => ({ ...current, [name]: value }) as StepperKnobState);
  }

  protected reset(): void {
    this.steps.reset();
    this.state.set(
      initialKnobState(this.knobs, PLAYGROUND_KNOBS.stepper) as StepperKnobState,
    );
  }
}
