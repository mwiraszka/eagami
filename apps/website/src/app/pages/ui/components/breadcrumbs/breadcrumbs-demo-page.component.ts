import {
  type BreadcrumbClickEvent,
  type BreadcrumbItem,
  BreadcrumbsComponent,
  type BreadcrumbsOverflow,
  type BreadcrumbsSeparator,
  type BreadcrumbsSize,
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
import { dataMember } from '../_playground/snippet';

interface BreadcrumbsKnobState {
  [key: string]: KnobValue;
  separator: BreadcrumbsSeparator;
  size: BreadcrumbsSize;
  maxItems: number;
  overflow: BreadcrumbsOverflow;
  width: number;
  ariaLabel: string;
}

interface BreadcrumbRow {
  label: string;
  href: string;
  disabled: boolean;
}

const SLUG = 'breadcrumbs';

@Component({
  selector: 'web-breadcrumbs-demo-page',
  templateUrl: './breadcrumbs-demo-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    BreadcrumbsComponent,
    UiComponentDemoLayoutComponent,
    ComponentPlaygroundComponent,
    DemoRowsEditorComponent,
  ],
})
export class BreadcrumbsDemoPageComponent {
  protected readonly messages = inject(WebI18nService).messages;

  protected readonly slug = SLUG;
  protected readonly knobs = buildKnobs(PLAYGROUND_KNOBS['breadcrumbs'], UI_API[SLUG]);
  protected readonly state = signal<BreadcrumbsKnobState>(
    initialKnobState(this.knobs, PLAYGROUND_KNOBS['breadcrumbs']) as BreadcrumbsKnobState,
  );

  protected readonly extraAttributes = ['[items]="items"'];

  protected readonly rows = new DemoRows<BreadcrumbRow>(
    () => {
      const shared = this.messages().ui.component.sharedOptions;
      return [
        { label: shared.breadcrumbHome, href: '/' },
        { label: shared.breadcrumbProducts, href: '/products' },
        { label: shared.breadcrumbElectronics, href: '/products/electronics' },
        { label: shared.breadcrumbComputers, href: '/products/electronics/computers' },
        {
          label: shared.breadcrumbLaptops,
          href: '/products/electronics/computers/laptops',
        },
        { label: shared.breadcrumbMacBookPro, href: '' },
      ].map(item => ({ ...item, disabled: false }));
    },
    () => ({
      label: this.messages().ui.component.common.newItem,
      href: '',
      disabled: false,
    }),
  );

  protected readonly fields = computed<readonly DemoRowField<BreadcrumbRow>[]>(() => {
    const common = this.messages().ui.component.common;
    return [
      { key: 'label', label: common.label, wide: true },
      { key: 'href', label: common.link, wide: true },
      { key: 'disabled', label: common.disabled, control: 'checkbox' },
    ];
  });

  protected readonly items = computed<BreadcrumbItem[]>(() =>
    this.rows.items().map(({ label, href, disabled }) => ({
      label,
      ...(href && { href }),
      ...(disabled && { disabled }),
    })),
  );

  protected readonly itemsSnippet = computed(() => dataMember('items', this.items()));

  protected onBreadcrumbClick(event: BreadcrumbClickEvent): void {
    event.event.preventDefault();
  }

  protected onKnob({ name, value }: KnobChange): void {
    this.state.update(current => ({ ...current, [name]: value }) as BreadcrumbsKnobState);
  }

  protected reset(): void {
    this.rows.reset();
    this.state.set(
      initialKnobState(
        this.knobs,
        PLAYGROUND_KNOBS['breadcrumbs'],
      ) as BreadcrumbsKnobState,
    );
  }
}
