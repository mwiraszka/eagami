import {
  ButtonComponent,
  type DrawerAnimation,
  DrawerComponent,
  type DrawerMode,
  type DrawerPosition,
  type DrawerSize,
} from '@eagami/ui';
import { PLAYGROUND_KNOBS } from '@eagami/ui-knobs';

import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  linkedSignal,
  signal,
} from '@angular/core';

import { UI_API } from '@app/data/ui-api.generated';
import { WebI18nService } from '@app/i18n/web-i18n.service';

import { UiComponentDemoLayoutComponent } from '../_layout/ui-component-demo-layout.component';
import {
  ComponentPlaygroundComponent,
  type KnobChange,
} from '../_playground/component-playground.component';
import { type KnobValue, buildKnobs, initialKnobState } from '../_playground/knob';
import { demoTextKnob } from '../_playground/text-knob';

interface DrawerKnobState {
  [key: string]: KnobValue;
  headerText: string;
  bodyText: string;
  cancelText: string;
  saveText: string;
  mode: DrawerMode;
  position: DrawerPosition;
  size: DrawerSize;
  closeOnBackdrop: boolean;
  closeOnEscape: boolean;
  animation: DrawerAnimation;
  showClose: boolean;
}

const SLUG = 'drawer';

const TEXT_KNOBS = ['headerText', 'bodyText', 'cancelText', 'saveText'];

@Component({
  selector: 'web-drawer-demo-page',
  templateUrl: './drawer-demo-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ButtonComponent,
    DrawerComponent,
    UiComponentDemoLayoutComponent,
    ComponentPlaygroundComponent,
  ],
})
export class DrawerDemoPageComponent {
  protected readonly messages = inject(WebI18nService).messages;

  protected readonly slug = SLUG;
  protected readonly open = signal(false);
  protected readonly extraAttributes = ['[(open)]="open"'];

  protected readonly knobs = [
    ...TEXT_KNOBS.map(demoTextKnob),
    ...buildKnobs(PLAYGROUND_KNOBS.drawer, UI_API[SLUG]),
  ];
  protected readonly state = linkedSignal(() => this.initialState());

  protected readonly childMarkup = computed(() => {
    const { headerText, bodyText, cancelText, saveText } = this.state();
    return [
      `<span slot="header">${headerText}</span>`,
      `<p>${bodyText}</p>`,
      '<span slot="footer">',
      `  <ea-button variant="secondary">${cancelText}</ea-button>`,
      `  <ea-button>${saveText}</ea-button>`,
      '</span>',
    ].join('\n');
  });

  protected onKnob({ name, value }: KnobChange): void {
    this.state.update(current => {
      const next = { ...current, [name]: value } as DrawerKnobState;
      // The sample text describes the edge it slides from, until the visitor rewrites it
      const from = this.sampleText(current.position);
      const to = this.sampleText(next.position);
      return {
        ...next,
        headerText: next.headerText === from.headerText ? to.headerText : next.headerText,
        bodyText: next.bodyText === from.bodyText ? to.bodyText : next.bodyText,
      };
    });
  }

  protected reset(): void {
    this.state.set(this.initialState());
  }

  private initialState(): DrawerKnobState {
    const common = this.messages().ui.component.common;
    return initialKnobState(this.knobs, PLAYGROUND_KNOBS.drawer, {
      ...this.sampleText('right'),
      cancelText: common.cancel,
      saveText: common.save,
    }) as DrawerKnobState;
  }

  private sampleText(position: DrawerPosition): { headerText: string; bodyText: string } {
    const m = this.messages().ui.component.demos.drawer;
    const left = { headerText: m.leftTitle, bodyText: m.leftBody };
    const right = { headerText: m.rightTitle, bodyText: m.rightBody };
    return {
      left,
      right,
      start: left,
      end: right,
      top: { headerText: m.topTitle, bodyText: m.topBody },
      bottom: { headerText: m.bottomTitle, bodyText: m.bottomBody },
    }[position];
  }
}
