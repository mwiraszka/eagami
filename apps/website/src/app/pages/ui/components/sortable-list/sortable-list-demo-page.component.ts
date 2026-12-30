import {
  SortableListComponent,
  type SortableListItem,
  type SortableListSize,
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
import { labelIconFor, labelIconKnob } from '../_playground/icon-knob';
import { type KnobValue, buildKnobs } from '../_playground/knob';
import { dataMember } from '../_playground/snippet';

interface SortableListKnobState {
  // Index signature lets this typed state satisfy the playground's generic
  // KnobState input; the explicit fields below still drive checked bindings.
  [key: string]: KnobValue;
  label: string;
  labelIcon: string;
  hint: string;
  size: SortableListSize;
  disabled: boolean;
  readonly: boolean;
  required: boolean;
  optional: boolean;
  triggerError: boolean;
}

interface ItemRow {
  label: string;
  disabled: boolean;
}

const SLUG = 'sortable-list';

@Component({
  selector: 'web-sortable-list-demo-page',
  templateUrl: './sortable-list-demo-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ReactiveFormsModule,
    SortableListComponent,
    UiComponentDemoLayoutComponent,
    ComponentPlaygroundComponent,
    DemoRowsEditorComponent,
  ],
})
export class SortableListDemoPageComponent {
  protected readonly messages = inject(WebI18nService).messages;
  protected readonly slug = SLUG;
  protected readonly knobs = [
    ...buildKnobs(PLAYGROUND_KNOBS[SLUG], UI_API[SLUG]),
    labelIconKnob(),
  ];
  protected readonly state = injectKnobState<SortableListKnobState>(
    SLUG,
    this.knobs,
    PLAYGROUND_KNOBS[SLUG],
  );
  protected readonly labelIconComponent = labelIconFor(this.state);

  protected readonly rows = new DemoRows<ItemRow>(
    () => {
      const m = this.messages().ui.component.demos.sortableList;
      return [m.plants, m.dog, m.breakfast, m.letters, m.chapter].map(label => ({
        label,
        disabled: false,
      }));
    },
    () => ({ label: this.messages().ui.component.common.newItem, disabled: false }),
  );

  protected readonly fields = computed<readonly DemoRowField<ItemRow>[]>(() => {
    const common = this.messages().ui.component.common;
    return [
      { key: 'label', label: common.label, wide: true },
      { key: 'disabled', label: common.disabled, control: 'checkbox' },
    ];
  });

  protected readonly items = computed<SortableListItem[]>(() =>
    this.rows.items().map(({ id, label, disabled }) => ({
      id: `item-${id}`,
      label,
      ...(disabled && { disabled }),
    })),
  );

  protected readonly extraAttributes = ['[items]="items"', '[(value)]="order"'];
  protected readonly itemsSnippet = computed(() => dataMember('items', this.items()));

  protected readonly control = new FormControl<readonly string[]>([], {
    nonNullable: true,
    validators: () => (this.state().triggerError ? { required: true } : null),
  });

  constructor() {
    // The demo-only `triggerError` knob forces a validation error for as long
    // as it stays on, whatever order the items are in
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
    this.state.update(
      current => ({ ...current, [name]: value }) as SortableListKnobState,
    );
  }

  protected reset(): void {
    this.state.reset();
    this.rows.reset();
    this.control.reset();
  }
}
