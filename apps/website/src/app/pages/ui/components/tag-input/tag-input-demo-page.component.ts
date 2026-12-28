import { TagInputComponent, type TagInputSize, type TagValidator } from '@eagami/ui';
import { PLAYGROUND_KNOBS } from '@eagami/ui-knobs';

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
import { type DemoRowField, DemoRows } from '../_playground/demo-rows';
import { DemoRowsEditorComponent } from '../_playground/demo-rows-editor.component';
import { injectKnobState } from '../_playground/demo-state';
import { labelIconFor, labelIconKnob } from '../_playground/icon-knob';
import { type KnobValue, buildKnobs } from '../_playground/knob';
import { dataMember, quoted } from '../_playground/snippet';

interface TagInputKnobState {
  // Index signature lets this typed state satisfy the playground's generic
  // KnobState input; the explicit fields below still drive checked bindings.
  [key: string]: KnobValue;
  label: string;
  labelIcon: string;
  placeholder: string;
  hint: string;
  size: TagInputSize;
  separators: string;
  maxTags: number;
  minTagLength: number;
  disabled: boolean;
  readonly: boolean;
  required: boolean;
  optional: boolean;
  triggerError: boolean;
}

interface SuggestionRow {
  label: string;
}

const SLUG = 'tag-input';

@Component({
  selector: 'web-tag-input-demo-page',
  templateUrl: './tag-input-demo-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ReactiveFormsModule,
    TagInputComponent,
    UiComponentDemoLayoutComponent,
    ComponentPlaygroundComponent,
    DemoRowsEditorComponent,
  ],
})
export class TagInputDemoPageComponent {
  protected readonly messages = inject(WebI18nService).messages;
  protected readonly slug = SLUG;
  protected readonly knobs = [
    ...buildKnobs(PLAYGROUND_KNOBS[SLUG], UI_API[SLUG]),
    labelIconKnob(),
  ];
  protected readonly state = injectKnobState<TagInputKnobState>(
    SLUG,
    this.knobs,
    PLAYGROUND_KNOBS[SLUG],
  );
  protected readonly labelIconComponent = labelIconFor(this.state);

  protected readonly rows = new DemoRows<SuggestionRow>(
    () => {
      const m = this.messages().ui.component.demos.tagInput;
      return [m.garlic, m.mozzarella, m.oliveOil, m.oregano].map(label => ({ label }));
    },
    () => ({ label: this.messages().ui.component.common.newItem }),
  );

  protected readonly fields = computed<readonly DemoRowField<SuggestionRow>[]>(() => [
    { key: 'label', label: this.messages().ui.component.common.label, wide: true },
  ]);

  protected readonly suggestions = computed(() => [
    ...new Set(
      this.rows
        .items()
        .map(({ label }) => label.trim())
        .filter(Boolean),
    ),
  ]);

  /** Every character typed into the control is a separator of its own. */
  protected readonly separators = computed(() => [...this.state().separators]);

  protected readonly validateTag = computed<TagValidator>(() => {
    const min = this.state().minTagLength;
    const { tooShort } = this.messages().ui.component.demos.tagInput;
    return tag => (tag.length < min ? tooShort(tag, min) : null);
  });

  protected readonly extraAttributes = [
    '[suggestions]="suggestions"',
    '[separators]="separators"',
    '[validateTag]="validateTag"',
  ];

  protected readonly extraSnippet = computed(() => {
    const min = this.state().minTagLength;
    const message = this.messages()
      .ui.component.demos.tagInput.tooShort('…', min)
      .replace('…', '${tag}');
    return [
      dataMember('suggestions', this.suggestions()),
      `separators = [${this.separators().map(quoted).join(', ')}];`,
      `validateTag = (tag: string) =>\n  tag.length < ${min} ? \`${message}\` : null;`,
    ].join('\n');
  });

  protected readonly control = new FormControl<readonly string[]>([], {
    nonNullable: true,
    validators: () => (this.state().triggerError ? { required: true } : null),
  });

  constructor() {
    this.fill();
    effect(() => {
      this.messages();
      untracked(() => this.fill());
    });

    // The demo-only `triggerError` knob forces a validation error for as long
    // as it stays on, whichever tags the field holds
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
    this.state.update(current => ({ ...current, [name]: value }) as TagInputKnobState);
  }

  protected reset(): void {
    this.state.reset();
    this.rows.reset();
    this.fill();
  }

  private fill(): void {
    const m = this.messages().ui.component.demos.tagInput;
    this.control.setValue([m.tomatoes, m.basil]);
  }
}
