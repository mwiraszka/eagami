import {
  FileUploaderComponent,
  type FileUploaderSize,
  type FileUploaderVariant,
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
import {
  iconComponentForSlug,
  iconKnob,
  labelIconFor,
  labelIconKnob,
} from '../_playground/icon-knob';
import {
  type KnobValue,
  buildKnobs,
  initialKnobState,
  injectKnobDefaults,
} from '../_playground/knob';

interface FileUploaderKnobState {
  // Index signature lets this typed state satisfy the playground's generic
  // KnobState input; the explicit fields below still drive checked bindings.
  [key: string]: KnobValue;
  label: string;
  labelIcon: string;
  size: FileUploaderSize;
  variant: FileUploaderVariant;
  buttonLabel: string;
  buttonIcon: string;
  accept: string;
  multiple: boolean;
  maxFiles: number;
  maxSize: number;
  showFileList: boolean;
  showConstraints: boolean;
  disabled: boolean;
  readonly: boolean;
  required: boolean;
  optional: boolean;
  triggerError: boolean;
}

const SLUG = 'file-uploader';

@Component({
  selector: 'web-file-uploader-demo-page',
  templateUrl: './file-uploader-demo-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ReactiveFormsModule,
    FileUploaderComponent,
    UiComponentDemoLayoutComponent,
    ComponentPlaygroundComponent,
  ],
})
export class FileUploaderDemoPageComponent {
  protected readonly slug = SLUG;
  private readonly knobDefaults = injectKnobDefaults(SLUG);
  protected readonly knobs = [
    ...buildKnobs(PLAYGROUND_KNOBS[SLUG], UI_API[SLUG]),
    {
      ...iconKnob(['upload', 'upload-cloud', 'paperclip', 'file-text'], {
        name: 'buttonIcon',
      }),
      condition: { arg: 'variant', eq: 'button' },
    },
    labelIconKnob(),
  ];
  protected readonly state = signal<FileUploaderKnobState>(
    initialKnobState(
      this.knobs,
      PLAYGROUND_KNOBS[SLUG],
      this.knobDefaults,
    ) as FileUploaderKnobState,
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
  protected readonly buttonIconComponent = computed(() =>
    iconComponentForSlug(this.state().buttonIcon),
  );

  protected onKnob({ name, value }: KnobChange): void {
    this.state.update(
      current => ({ ...current, [name]: value }) as FileUploaderKnobState,
    );
  }

  protected reset(): void {
    this.state.set(
      initialKnobState(
        this.knobs,
        PLAYGROUND_KNOBS[SLUG],
        this.knobDefaults,
      ) as FileUploaderKnobState,
    );
  }
}
