import {
  AccordionComponent,
  type AccordionHeadingLevel,
  AccordionItemComponent,
  type AccordionSize,
  BadgeComponent,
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
import type { DemoIconSlug } from '../_playground/demo-icons';
import { type DemoRowField, DemoRows, valueOptions } from '../_playground/demo-rows';
import { DemoRowsEditorComponent } from '../_playground/demo-rows-editor.component';
import { ICON_NONE, iconComponentForSlug } from '../_playground/icon-knob';
import { type KnobValue, buildKnobs, initialKnobState } from '../_playground/knob';
import { iconComponentName } from '../_playground/snippet';

interface AccordionRow {
  heading: string;
  content: string;
  icon: string;
  badge: string;
  disabled: boolean;
  expanded: boolean;
}

interface AccordionKnobState {
  // Index signature lets this typed state satisfy the playground's generic
  // KnobState input; the explicit field below still drives the checked binding.
  [key: string]: KnobValue;
  size: AccordionSize;
  multi: boolean;
  headingLevel: AccordionHeadingLevel;
  highlightExpanded: boolean;
}

const SLUG = 'accordion';

const ITEM_ICONS: readonly (DemoIconSlug | typeof ICON_NONE)[] = [
  ICON_NONE,
  'info',
  'settings',
  'star',
  'book',
  'package',
  'palette',
];

@Component({
  selector: 'web-accordion-demo-page',
  templateUrl: './accordion-demo-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    AccordionComponent,
    AccordionItemComponent,
    BadgeComponent,
    UiComponentDemoLayoutComponent,
    ComponentPlaygroundComponent,
    DemoRowsEditorComponent,
  ],
})
export class AccordionDemoPageComponent {
  protected readonly messages = inject(WebI18nService).messages;
  protected readonly slug = SLUG;
  protected readonly knobs = buildKnobs(PLAYGROUND_KNOBS.accordion, UI_API[SLUG]);
  protected readonly iconFor = iconComponentForSlug;
  protected readonly state = signal<AccordionKnobState>(
    initialKnobState(this.knobs, PLAYGROUND_KNOBS.accordion) as AccordionKnobState,
  );

  protected readonly items = new DemoRows<AccordionRow>(
    () => this.seedItems(),
    () => {
      const m = this.messages().ui.component.demos.accordion;
      return {
        heading: m.newSectionHeading,
        content: m.newSectionContent,
        icon: ICON_NONE,
        badge: '',
        disabled: false,
        expanded: false,
      };
    },
  );

  // Without multi, opening one item closes the rest, as a header click would
  protected readonly fields = computed<readonly DemoRowField<AccordionRow>[]>(() => {
    const common = this.messages().ui.component.common;
    return [
      { key: 'heading', label: common.heading, wide: true },
      { key: 'content', label: common.content, wide: true },
      {
        key: 'icon',
        label: common.icon,
        control: 'select',
        options: valueOptions(ITEM_ICONS),
      },
      { key: 'disabled', label: common.disabled, control: 'checkbox' },
      {
        key: 'expanded',
        label: this.messages().ui.component.demos.accordion.expanded,
        control: 'checkbox',
        exclusive: !this.state().multi,
      },
    ];
  });

  protected readonly expanded = computed(() =>
    this.items
      .items()
      .filter(item => item.expanded)
      .map(item => this.valueFor(item.id)),
  );

  /** Snippet children for the playground's generated code, mirroring the live items. */
  protected readonly childMarkup = computed(() =>
    this.items
      .items()
      .map(item => {
        const attrs = [`value="${this.valueFor(item.id)}"`];
        if (!item.badge) {
          attrs.push(`label="${item.heading}"`);
        }
        if (item.icon !== ICON_NONE) {
          attrs.push(`[icon]="${iconComponentName(item.icon)}"`);
        }
        if (item.disabled) {
          attrs.push('[disabled]="true"');
        }
        const attrBlock = attrs
          .map((attr, index) => (index === attrs.length - 1 ? `  ${attr}>` : `  ${attr}`))
          .join('\n');
        const label = item.badge
          ? [
              '  <span slot="label">',
              `    ${item.heading}`,
              '    <ea-badge',
              '      variant="info"',
              '      size="sm">',
              `      ${item.badge}`,
              '    </ea-badge>',
              '  </span>',
              '',
            ].join('\n')
          : '';
        return `<ea-accordion-item\n${attrBlock}\n${label}  ${item.content}\n</ea-accordion-item>`;
      })
      .join('\n'),
  );

  /** The live expansion as a snippet binding, so the code opens the same items. */
  protected readonly extraAttributes = computed(() => {
    const expanded = this.expanded();
    return expanded.length
      ? [`[expandedValues]="[${expanded.map(value => `'${value}'`).join(', ')}]"`]
      : [];
  });

  protected onKnob({ name, value }: KnobChange): void {
    this.state.update(current => ({ ...current, [name]: value }) as AccordionKnobState);
  }

  protected reset(): void {
    this.state.set(
      initialKnobState(this.knobs, PLAYGROUND_KNOBS.accordion) as AccordionKnobState,
    );
    this.items.reset();
  }

  protected valueFor(id: number): string {
    return `item-${id}`;
  }

  // Keeps the rows in step with the items opened and closed in the preview
  protected onExpandedChange(values: readonly string[]): void {
    for (const item of this.items.items()) {
      const expanded = values.includes(this.valueFor(item.id));
      if (item.expanded !== expanded) {
        this.items.update(item.id, { expanded });
      }
    }
  }

  // The first item starts open
  private seedItems(): AccordionRow[] {
    const m = this.messages().ui.component.demos.accordion;
    return [
      { heading: m.whatLabel, content: m.whatBody, icon: 'info', badge: '' },
      { heading: m.installLabel, content: m.installBody, icon: 'package', badge: '' },
      { heading: m.themeLabel, content: m.themeBody, icon: 'palette', badge: m.newBadge },
    ].map((item, index) => ({ ...item, disabled: false, expanded: index === 0 }));
  }
}
