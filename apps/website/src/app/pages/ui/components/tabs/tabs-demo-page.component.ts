import {
  TabComponent,
  TabsComponent,
  type TabsOrientation,
  type TabsSize,
  type TabsVariant,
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
import { childElement } from '../_playground/snippet';

interface TabsKnobState {
  // Index signature lets this typed state satisfy the playground's generic
  // KnobState input; the explicit fields below still drive checked bindings.
  [key: string]: KnobValue;
  size: TabsSize;
  variant: TabsVariant;
  orientation: TabsOrientation;
}

const SLUG = 'tabs';

interface TabRow {
  label: string;
  content: string;
  disabled: boolean;
}

@Component({
  selector: 'web-tabs-demo-page',
  templateUrl: './tabs-demo-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    TabComponent,
    TabsComponent,
    UiComponentDemoLayoutComponent,
    ComponentPlaygroundComponent,
    DemoRowsEditorComponent,
  ],
})
export class TabsDemoPageComponent {
  protected readonly messages = inject(WebI18nService).messages;
  protected readonly slug = SLUG;
  protected readonly knobs = buildKnobs(PLAYGROUND_KNOBS.tabs, UI_API[SLUG]);
  protected readonly state = signal<TabsKnobState>(
    initialKnobState(this.knobs, PLAYGROUND_KNOBS.tabs) as TabsKnobState,
  );

  protected readonly tabs = new DemoRows<TabRow>(
    () => {
      const m = this.messages().ui.component.demos.tabs;
      return [
        { label: m.account, content: m.accountContent, disabled: false },
        { label: m.security, content: m.securityContent, disabled: false },
        { label: m.notifications, content: m.notificationsContent, disabled: false },
      ];
    },
    () => {
      const common = this.messages().ui.component.common;
      return { label: common.newItem, content: common.content, disabled: false };
    },
  );

  protected readonly fields = computed<readonly DemoRowField<TabRow>[]>(() => {
    const common = this.messages().ui.component.common;
    return [
      { key: 'label', label: common.label },
      { key: 'content', label: common.content, wide: true },
      { key: 'disabled', label: common.disabled, control: 'checkbox' },
    ];
  });

  protected readonly childMarkup = computed(() =>
    this.tabs
      .items()
      .map(({ id, label, content, disabled }) =>
        childElement(
          'ea-tab',
          [
            `value="${this.valueFor(id)}"`,
            `label="${label}"`,
            disabled && '[disabled]="true"',
          ],
          content,
        ),
      )
      .join('\n'),
  );

  protected valueFor(id: number): string {
    return `tab-${id}`;
  }

  protected onKnob({ name, value }: KnobChange): void {
    this.state.update(current => ({ ...current, [name]: value }) as TabsKnobState);
  }

  protected reset(): void {
    this.tabs.reset();
    this.state.set(initialKnobState(this.knobs, PLAYGROUND_KNOBS.tabs) as TabsKnobState);
  }
}
