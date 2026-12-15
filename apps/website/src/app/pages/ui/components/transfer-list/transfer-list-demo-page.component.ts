import {
  TransferListComponent,
  type TransferListHeadingLevel,
  type TransferListItem,
  type TransferListSize,
} from '@eagami/ui';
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
import {
  type KnobValue,
  buildKnobs,
  initialKnobState,
  injectKnobDefaults,
} from '../_playground/knob';
import { dataMember } from '../_playground/snippet';

interface TransferListKnobState {
  [key: string]: KnobValue;
  label: string;
  size: TransferListSize;
  disabled: boolean;
  readonly: boolean;
  optional: boolean;
  triggerError: boolean;
  sourceLabel: string;
  targetLabel: string;
  headingLevel: TransferListHeadingLevel;
}

interface ItemRow {
  label: string;
  disabled: boolean;
}

const SLUG = 'transfer-list';

@Component({
  selector: 'web-transfer-list-demo-page',
  templateUrl: './transfer-list-demo-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    TransferListComponent,
    ReactiveFormsModule,
    UiComponentDemoLayoutComponent,
    ComponentPlaygroundComponent,
    DemoRowsEditorComponent,
  ],
})
export class TransferListDemoPageComponent {
  protected readonly messages = inject(WebI18nService).messages;

  protected readonly slug = SLUG;
  private readonly knobDefaults = injectKnobDefaults(SLUG);
  protected readonly knobs = buildKnobs(PLAYGROUND_KNOBS['transfer-list'], UI_API[SLUG]);
  protected readonly state = signal<TransferListKnobState>(this.initialState());

  protected readonly extraAttributes = ['[items]="items"'];

  protected readonly control = new FormControl<readonly string[]>([], {
    nonNullable: true,
    validators: () => (this.state().triggerError ? { required: true } : null),
  });

  protected readonly rows = new DemoRows<ItemRow>(
    () => {
      const m = this.messages().ui.component.demos.transferList;
      return [
        { label: m.roleAdmin, disabled: false },
        { label: m.roleEditor, disabled: false },
        { label: m.roleViewer, disabled: false },
        { label: m.roleGuest, disabled: false },
        { label: m.roleBilling, disabled: false },
        { label: m.roleOwner, disabled: true },
      ];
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

  protected readonly items = computed<TransferListItem[]>(() =>
    this.rows.items().map(({ id, label, disabled }) => ({
      id: `item-${id}`,
      label,
      ...(disabled && { disabled }),
    })),
  );

  protected readonly itemsSnippet = computed(() => dataMember('items', this.items()));

  constructor() {
    // The demo-only `triggerError` knob forces a validation error for as long
    // as it stays on, so the localized message persists whichever roles are moved.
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
      current =>
        ({ ...current, [name]: this.coerceLabel(name, value) }) as TransferListKnobState,
    );
  }

  protected reset(): void {
    this.rows.reset();
    this.control.reset();
    this.state.set(this.initialState());
  }

  // Seed the label knobs with the component's resolved defaults so the controls
  // read the same values the demo card shows, rather than starting blank.
  private initialState(): TransferListKnobState {
    const base = initialKnobState(
      this.knobs,
      PLAYGROUND_KNOBS['transfer-list'],
      this.knobDefaults,
    ) as TransferListKnobState;
    const m = this.messages().ui.component.demos.transferList;
    return { ...base, sourceLabel: m.sourceLabel, targetLabel: m.targetLabel };
  }

  // Clearing a label field would otherwise fall back to the component's own
  // default; reinstate it in the control too so the field always matches the card.
  private coerceLabel(name: string, value: KnobValue): KnobValue {
    if ((name === 'sourceLabel' || name === 'targetLabel') && value === '') {
      const m = this.messages().ui.component.demos.transferList;
      return name === 'sourceLabel' ? m.sourceLabel : m.targetLabel;
    }
    return value;
  }
}
