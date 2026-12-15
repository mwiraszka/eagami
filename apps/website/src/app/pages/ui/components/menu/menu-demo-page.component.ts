import {
  ButtonComponent,
  ContextMenuTriggerDirective,
  MenuComponent,
  MenuItemComponent,
  type MenuItemVariant,
  type MenuPlacement,
  type MenuSize,
  MenuTriggerDirective,
  ToastService,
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
import { type DemoRowField, DemoRows, valueOptions } from '../_playground/demo-rows';
import { DemoRowsEditorComponent } from '../_playground/demo-rows-editor.component';
import {
  type KnobValue,
  buildKnobs,
  initialKnobState,
  injectKnobDefaults,
} from '../_playground/knob';
import { type DemoOpensOn, OPENS_ON_KNOB } from '../_playground/opens-on-knob';
import { childElement } from '../_playground/snippet';

interface MenuKnobState {
  [key: string]: KnobValue;
  opensOn: DemoOpensOn;
  placement: MenuPlacement;
  size: MenuSize;
  ariaLabel: string;
  disabled: boolean;
  maxHeight: string;
}

const SLUG = 'menu';

const VARIANTS = valueOptions(['default', 'danger'] satisfies MenuItemVariant[]);

interface ItemRow {
  label: string;
  variant: MenuItemVariant;
  disabled: boolean;
}

@Component({
  selector: 'web-menu-demo-page',
  templateUrl: './menu-demo-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ButtonComponent,
    ContextMenuTriggerDirective,
    MenuComponent,
    MenuItemComponent,
    MenuTriggerDirective,
    UiComponentDemoLayoutComponent,
    ComponentPlaygroundComponent,
    DemoRowsEditorComponent,
  ],
})
export class MenuDemoPageComponent {
  private readonly toastService = inject(ToastService);
  protected readonly messages = inject(WebI18nService).messages;

  protected readonly slug = SLUG;
  protected readonly extraAttributes = ['#menuRef'];

  private readonly knobDefaults = injectKnobDefaults(SLUG);
  protected readonly knobs = [
    OPENS_ON_KNOB,
    ...buildKnobs(PLAYGROUND_KNOBS.menu, UI_API[SLUG]),
  ];
  protected readonly state = signal<MenuKnobState>(
    initialKnobState(
      this.knobs,
      PLAYGROUND_KNOBS.menu,
      this.knobDefaults,
    ) as MenuKnobState,
  );

  protected readonly items = new DemoRows<ItemRow>(
    () => {
      const m = this.messages().ui.component.demos.menu;
      return [
        { label: m.edit, variant: 'default', disabled: false },
        { label: m.duplicate, variant: 'default', disabled: false },
        { label: m.archive, variant: 'default', disabled: false },
        { label: m.delete, variant: 'danger', disabled: false },
      ];
    },
    () => ({
      label: this.messages().ui.component.common.newItem,
      variant: 'default',
      disabled: false,
    }),
  );

  protected readonly fields = computed<readonly DemoRowField<ItemRow>[]>(() => {
    const common = this.messages().ui.component.common;
    return [
      { key: 'label', label: common.label, wide: true },
      { key: 'variant', label: common.variant, control: 'select', options: VARIANTS },
      { key: 'disabled', label: common.disabled, control: 'checkbox' },
    ];
  });

  protected readonly childMarkup = computed(() =>
    this.items
      .items()
      .map(({ label, variant, disabled }) =>
        childElement(
          'ea-menu-item',
          [
            variant !== 'default' && `variant="${variant}"`,
            disabled && '[disabled]="true"',
          ],
          label,
        ),
      )
      .join('\n'),
  );

  protected readonly onRightClick = computed(
    () => this.state().opensOn === 'right-click',
  );

  protected readonly extraSnippet = computed(() =>
    this.onRightClick()
      ? '<div [eaContextMenuTrigger]="menuRef">Right-click here</div>'
      : '<ea-button [eaMenuTrigger]="menuRef">Open menu</ea-button>',
  );

  protected choose(item: string): void {
    this.toastService.info(this.messages().ui.component.demos.menu.chosenToast(item));
  }

  protected onKnob({ name, value }: KnobChange): void {
    this.state.update(current => ({ ...current, [name]: value }) as MenuKnobState);
  }

  protected reset(): void {
    this.items.reset();
    this.state.set(
      initialKnobState(
        this.knobs,
        PLAYGROUND_KNOBS.menu,
        this.knobDefaults,
      ) as MenuKnobState,
    );
  }
}
