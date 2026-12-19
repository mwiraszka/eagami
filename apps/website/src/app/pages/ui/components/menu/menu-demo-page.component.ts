import {
  ButtonComponent,
  ContextMenuTriggerDirective,
  MenuComponent,
  MenuGroupComponent,
  MenuItemComponent,
  type MenuItemType,
  type MenuItemVariant,
  type MenuPlacement,
  MenuSeparatorComponent,
  type MenuSize,
  MenuTriggerDirective,
  ToastService,
} from '@eagami/ui';
import { PLAYGROUND_KNOBS } from '@eagami/ui-knobs';

import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';

import { UI_API } from '@app/data/ui-api.generated';
import { WebI18nService } from '@app/i18n/web-i18n.service';

import { UiComponentDemoLayoutComponent } from '../_layout/ui-component-demo-layout.component';
import {
  ComponentPlaygroundComponent,
  type KnobChange,
} from '../_playground/component-playground.component';
import {
  type DemoRow,
  type DemoRowField,
  DemoRows,
  valueOptions,
} from '../_playground/demo-rows';
import { DemoRowsEditorComponent } from '../_playground/demo-rows-editor.component';
import { injectKnobState } from '../_playground/demo-state';
import { type KnobValue, buildKnobs } from '../_playground/knob';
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
const TYPES = valueOptions(['action', 'checkbox', 'radio'] satisfies MenuItemType[]);

interface ItemRow {
  label: string;
  type: MenuItemType;
  /** Label of the `ea-menu-group` the item sits in; rows in a run with the same one share it. */
  group: string;
  /** Whether a checkbox is on, or a radio is the one its group has picked. */
  checked: boolean;
  variant: MenuItemVariant;
  disabled: boolean;
  /** Puts an `ea-menu-separator` after the item. */
  separator: boolean;
}

/** A run of rows with the same group label, which renders as one `ea-menu-group`. */
interface MenuSection {
  id: number;
  label: string;
  /** Wraps the rows in an `ea-menu-group`: a label names it, and radios need one to pick from. */
  grouped: boolean;
  /** Label of the radio the group has picked. */
  value: string | null;
  rows: DemoRow<ItemRow>[];
}

const ITEM: ItemRow = {
  label: '',
  type: 'action',
  group: '',
  checked: false,
  variant: 'default',
  disabled: false,
  separator: false,
};

@Component({
  selector: 'web-menu-demo-page',
  templateUrl: './menu-demo-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ButtonComponent,
    ContextMenuTriggerDirective,
    MenuComponent,
    MenuGroupComponent,
    MenuItemComponent,
    MenuSeparatorComponent,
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

  protected readonly knobs = [
    OPENS_ON_KNOB,
    ...buildKnobs(PLAYGROUND_KNOBS.menu, UI_API[SLUG]),
  ];
  protected readonly state = injectKnobState<MenuKnobState>(
    SLUG,
    this.knobs,
    PLAYGROUND_KNOBS.menu,
  );

  protected readonly items = new DemoRows<ItemRow>(
    () => {
      const m = this.messages().ui.component.demos.menu;
      const sorted: Partial<ItemRow> = { type: 'radio', group: m.sortBy };
      return [
        { ...ITEM, label: m.edit },
        { ...ITEM, label: m.duplicate },
        { ...ITEM, label: m.archive, separator: true },
        { ...ITEM, ...sorted, label: m.sortName, checked: true },
        { ...ITEM, ...sorted, label: m.sortDate },
        { ...ITEM, ...sorted, label: m.sortSize, separator: true },
        { ...ITEM, label: m.showHidden, type: 'checkbox', separator: true },
        { ...ITEM, label: m.delete, variant: 'danger' },
      ];
    },
    () => ({ ...ITEM, label: this.messages().ui.component.common.newItem }),
  );

  protected readonly fields = computed<readonly DemoRowField<ItemRow>[]>(() => {
    const common = this.messages().ui.component.common;
    const m = this.messages().ui.component.demos.menu;
    return [
      { key: 'label', label: common.label, wide: true },
      { key: 'type', label: m.typeField, control: 'select', options: TYPES },
      { key: 'group', label: common.group },
      { key: 'checked', label: m.checkedField, control: 'checkbox' },
      { key: 'variant', label: common.variant, control: 'select', options: VARIANTS },
      { key: 'disabled', label: common.disabled, control: 'checkbox' },
      { key: 'separator', label: m.separatorField, control: 'checkbox' },
    ];
  });

  protected readonly sections = computed<MenuSection[]>(() => {
    const sections: MenuSection[] = [];
    for (const row of this.items.items()) {
      const label = row.group.trim();
      const last = sections.at(-1);
      if (last?.label === label) {
        last.rows.push(row);
      } else {
        sections.push({ id: row.id, label, grouped: false, value: null, rows: [row] });
      }
    }
    for (const section of sections) {
      const radios = section.rows.filter(row => row.type === 'radio');
      section.grouped = !!section.label || radios.length > 0;
      section.value = radios.find(row => row.checked)?.label ?? null;
    }
    return sections;
  });

  protected readonly childMarkup = computed(() =>
    this.sections()
      .map(section => {
        const items = section.rows.flatMap(row => this.itemMarkup(row));
        if (!section.grouped) {
          return items.join('\n');
        }
        const attributes = [
          section.label && `label="${section.label}"`,
          section.value !== null && `value="${section.value}"`,
        ].filter(Boolean);
        const inner = items.join('\n').replace(/^/gm, '  ');
        return [
          `<ea-menu-group ${attributes.join(' ')}>`.replace(' >', '>'),
          inner,
          '</ea-menu-group>',
        ].join('\n');
      })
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

  private itemMarkup({
    label,
    type,
    checked,
    variant,
    disabled,
    separator,
  }: ItemRow): string[] {
    const item = childElement(
      'ea-menu-item',
      [
        type !== 'action' && `type="${type}"`,
        type === 'radio' && `value="${label}"`,
        type === 'checkbox' && checked && '[checked]="true"',
        variant !== 'default' && `variant="${variant}"`,
        disabled && '[disabled]="true"',
      ],
      label,
    );
    return separator ? [item, '<ea-menu-separator />'] : [item];
  }

  protected setChecked(id: number, checked: boolean): void {
    this.items.update(id, { checked });
  }

  protected pick(section: MenuSection, value: string | null): void {
    for (const row of section.rows) {
      if (row.type === 'radio') {
        this.items.update(row.id, { checked: row.label === value });
      }
    }
  }

  protected choose(item: string): void {
    this.toastService.info(this.messages().ui.component.demos.menu.chosenToast(item));
  }

  protected onKnob({ name, value }: KnobChange): void {
    this.state.update(current => ({ ...current, [name]: value }) as MenuKnobState);
  }

  protected reset(): void {
    this.items.reset();
    this.state.reset();
  }
}
