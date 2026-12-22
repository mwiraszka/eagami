import {
  AutocompleteComponent,
  type AutocompleteSize,
  type SelectOption,
  type SelectOptions,
} from '@eagami/ui';
import { PLAYGROUND_KNOBS } from '@eagami/ui-knobs';

import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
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
import {
  ICON_NONE,
  iconComponentForSlug,
  labelIconFor,
  labelIconKnob,
} from '../_playground/icon-knob';
import { type KnobValue, buildKnobs } from '../_playground/knob';
import { demoOptionGroups, optionsAttribute } from '../_playground/option-groups';
import { ICON_CHOICES } from '../_playground/option-rows';

interface OptionRow {
  label: string;
  icon: string;
  description: string;
}

interface AutocompleteKnobState {
  // Index signature lets this typed state satisfy the playground's generic
  // KnobState input; the explicit fields below still drive checked bindings.
  [key: string]: KnobValue;
  label: string;
  labelIcon: string;
  placeholder: string;
  size: AutocompleteSize;
  minLength: number;
  maxLength: number;
  maxResults: number;
  clearable: boolean;
  loading: boolean;
  disabled: boolean;
  readonly: boolean;
  required: boolean;
  optional: boolean;
  groupedOptions: boolean;
  firstGroup: string;
  firstGroupLabel: string;
  secondGroup: string;
  secondGroupLabel: string;
  triggerError: boolean;
}

const SLUG = 'autocomplete';

function slugify(label: string): string {
  return label
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

@Component({
  selector: 'web-autocomplete-demo-page',
  templateUrl: './autocomplete-demo-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ReactiveFormsModule,
    AutocompleteComponent,
    UiComponentDemoLayoutComponent,
    ComponentPlaygroundComponent,
    DemoRowsEditorComponent,
  ],
})
export class AutocompleteDemoPageComponent {
  protected readonly messages = inject(WebI18nService).messages;
  protected readonly slug = SLUG;
  protected readonly knobs = [
    ...buildKnobs(PLAYGROUND_KNOBS.autocomplete, UI_API[SLUG]),
    labelIconKnob(),
  ];
  protected readonly state = injectKnobState<AutocompleteKnobState>(
    SLUG,
    this.knobs,
    PLAYGROUND_KNOBS.autocomplete,
  );

  protected readonly optionItems = new DemoRows<OptionRow>(
    () => {
      const m = this.messages().ui.component.demos.autocomplete;
      const breed = (label: string): OptionRow => ({
        label,
        icon: ICON_NONE,
        description: '',
      });
      return [
        {
          ...breed(m.goldenRetriever),
          icon: 'heart',
          description: m.goldenRetrieverDescription,
        },
        breed(m.germanShepherd),
        { ...breed(m.beagle), description: m.beagleDescription },
        breed(m.poodle),
        breed(m.boxer),
        breed(m.dachshund),
      ];
    },
    () => ({
      label: this.messages().ui.component.demos.autocomplete.newBreed,
      icon: ICON_NONE,
      description: '',
    }),
  );

  protected readonly optionFields = computed<readonly DemoRowField<OptionRow>[]>(() => {
    const common = this.messages().ui.component.common;
    return [
      { key: 'label', label: common.optionLabel, wide: true },
      { key: 'icon', label: common.icon, control: 'select', options: ICON_CHOICES },
      { key: 'description', label: common.description, wide: true },
    ];
  });

  private readonly breeds = computed<SelectOption[]>(() =>
    this.optionItems
      .items()
      .filter(item => item.label.trim() !== '')
      .map(item => ({
        value: slugify(item.label) || `option-${item.id}`,
        label: item.label,
        icon: iconComponentForSlug(item.icon),
        description: item.description || undefined,
      })),
  );

  protected readonly options = computed<SelectOptions>(() => {
    const state = this.state();
    return state.groupedOptions ? demoOptionGroups(this.breeds(), state) : this.breeds();
  });

  /** Snippet `[options]` binding for the playground's generated code, mirroring the live list. */
  protected readonly extraAttributes = computed(() => [optionsAttribute(this.options())]);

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
    this.state.update(
      current => ({ ...current, [name]: value }) as AutocompleteKnobState,
    );
  }

  protected reset(): void {
    this.state.reset();
    this.optionItems.reset();
  }
}
