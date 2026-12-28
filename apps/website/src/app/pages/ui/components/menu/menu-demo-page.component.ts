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

import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  viewChildren,
} from '@angular/core';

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
  /** Label of the item whose submenu the row sits in; blank for the menu itself. */
  parent: string;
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

/** The menu itself, or the submenu that the item in `owner` opens. */
interface DemoMenu {
  id: string;
  owner: DemoRow<ItemRow> | null;
  sections: MenuSection[];
}

const ROOT_ID = 'demo-menu';

function submenuId(rowId: number): string {
  return `demo-submenu-${rowId}`;
}

const ITEM: ItemRow = {
  label: '',
  type: 'action',
  group: '',
  parent: '',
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
        { ...ITEM, label: m.share },
        { ...ITEM, label: m.copyLink, parent: m.share },
        { ...ITEM, label: m.email, parent: m.share },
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
      { key: 'parent', label: m.submenuField },
      { key: 'checked', label: m.checkedField, control: 'checkbox' },
      { key: 'variant', label: common.variant, control: 'select', options: VARIANTS },
      { key: 'disabled', label: common.disabled, control: 'checkbox' },
      { key: 'separator', label: m.separatorField, control: 'checkbox' },
    ];
  });

  private readonly menuRefs = viewChildren(MenuComponent);

  protected readonly rootMenu = computed(() => this.menuById(ROOT_ID));

  protected readonly menus = computed<DemoMenu[]>(() => {
    const rows = this.items.items();
    const owners = new Map(rows.map(row => [row, this.ownerOf(row)]));
    const under = (owner: DemoRow<ItemRow> | null) =>
      rows.filter(row => owners.get(row) === owner);
    return [
      { id: ROOT_ID, owner: null, sections: this.sectionsOf(under(null)) },
      ...rows
        .filter(row => under(row).length > 0)
        .map(row => ({
          id: submenuId(row.id),
          owner: row,
          sections: this.sectionsOf(under(row)),
        })),
    ];
  });

  // A row naming no other item, or one inside its own submenu, stays in the menu itself
  private ownerOf(row: DemoRow<ItemRow>): DemoRow<ItemRow> | null {
    const named = ({ parent }: ItemRow) =>
      parent.trim()
        ? this.items.items().find(({ label }) => label.trim() === parent.trim())
        : undefined;
    const seen = new Set([row]);
    for (let owner = named(row); owner; owner = named(owner)) {
      if (seen.has(owner)) {
        return null;
      }
      seen.add(owner);
    }
    return named(row) ?? null;
  }

  private menuById(id: string): MenuComponent | undefined {
    return this.menuRefs().find(menu => menu.id() === id);
  }

  protected submenuOf(row: DemoRow<ItemRow>): MenuComponent | undefined {
    return this.menuById(submenuId(row.id));
  }

  private sectionsOf(rows: readonly DemoRow<ItemRow>[]): MenuSection[] {
    const sections: MenuSection[] = [];
    for (const row of rows) {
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
  }

  protected readonly childMarkup = computed(() => this.menuMarkup(this.menus()[0]));

  private menuMarkup({ sections }: DemoMenu): string {
    return sections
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
      .join('\n');
  }

  // The name a submenu goes by in the snippet, or null for an item that opens none
  private submenuRef(row: DemoRow<ItemRow>): string | null {
    const index = this.menus().findIndex(({ owner }) => owner === row);
    return index > 0 ? `submenu${index}` : null;
  }

  protected readonly onRightClick = computed(
    () => this.state().opensOn === 'right-click',
  );

  protected readonly extraSnippet = computed(() => {
    const trigger = this.onRightClick()
      ? '<div [eaContextMenuTrigger]="menuRef">Right-click here</div>'
      : '<ea-button [eaMenuTrigger]="menuRef">Open menu</ea-button>';
    const submenus = this.menus().flatMap(menu =>
      menu.owner
        ? [
            `<ea-menu #${this.submenuRef(menu.owner)} aria-label="${menu.owner.label}">`,
            this.menuMarkup(menu).replace(/^/gm, '  '),
            '</ea-menu>',
          ]
        : [],
    );
    return [trigger, ...submenus].join('\n');
  });

  private itemMarkup(row: DemoRow<ItemRow>): string[] {
    const { label, type, checked, variant, disabled, separator } = row;
    const submenu = this.submenuRef(row);
    const item = childElement(
      'ea-menu-item',
      [
        submenu !== null && `[submenu]="${submenu}"`,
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
