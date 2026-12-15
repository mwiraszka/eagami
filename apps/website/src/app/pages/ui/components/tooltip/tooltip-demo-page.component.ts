import {
  BadgeCheckIconComponent,
  BuildingIconComponent,
  InputComponent,
  MapPinIconComponent,
  TooltipDirective,
  type TooltipPosition,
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
import {
  type KnobValue,
  buildKnobs,
  initialKnobState,
  injectKnobDefaults,
} from '../_playground/knob';

interface TooltipKnobState {
  // Index signature lets this typed state satisfy the playground's generic
  // KnobState input; the explicit fields below still drive checked bindings.
  [key: string]: KnobValue;
  eaTooltip: string;
  tooltipPosition: TooltipPosition;
  maxWidth: string;
  showDelay: number;
  dismissDelay: number;
  flip: boolean;
  whenClipped: boolean;
}

const SLUG = 'tooltip';
const DEMO_AVATAR_SRC = 'assets/demo-avatar.png';

/** The parts of the tooltip made from a template; a blank one is left out of it. */
interface TipContent {
  image: string;
  name: string;
  role: string;
  company: string;
  location: string;
  status: string;
}

@Component({
  selector: 'web-tooltip-demo-page',
  templateUrl: './tooltip-demo-page.component.html',
  styleUrl: './tooltip-demo-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    BadgeCheckIconComponent,
    BuildingIconComponent,
    InputComponent,
    MapPinIconComponent,
    TooltipDirective,
    UiComponentDemoLayoutComponent,
    ComponentPlaygroundComponent,
  ],
})
export class TooltipDemoPageComponent {
  protected readonly messages = inject(WebI18nService).messages;

  protected readonly slug = SLUG;
  private readonly knobDefaults = injectKnobDefaults(SLUG);
  protected readonly knobs = buildKnobs(PLAYGROUND_KNOBS.tooltip, UI_API[SLUG]);
  protected readonly state = signal<TooltipKnobState>(
    initialKnobState(
      this.knobs,
      PLAYGROUND_KNOBS.tooltip,
      this.knobDefaults,
    ) as TooltipKnobState,
  );

  protected readonly tip = linkedSignal<TipContent>(() => this.sampleTip());

  protected readonly tipFields = computed<{ key: keyof TipContent; label: string }[]>(
    () => {
      const m = this.messages().ui.component.demos.tooltip;
      return [
        { key: 'name', label: m.name },
        { key: 'role', label: m.role },
        { key: 'company', label: m.company },
        { key: 'location', label: m.location },
        { key: 'status', label: m.status },
        { key: 'image', label: this.messages().ui.component.common.imageSource },
      ];
    },
  );

  protected updateTip(key: keyof TipContent, value: string): void {
    this.tip.update(tip => ({ ...tip, [key]: value }));
  }

  protected onKnob({ name, value }: KnobChange): void {
    this.state.update(current => ({ ...current, [name]: value }) as TooltipKnobState);
  }

  protected reset(): void {
    this.tip.set(this.sampleTip());
    this.state.set(
      initialKnobState(
        this.knobs,
        PLAYGROUND_KNOBS.tooltip,
        this.knobDefaults,
      ) as TooltipKnobState,
    );
  }

  private sampleTip(): TipContent {
    return {
      image: DEMO_AVATAR_SRC,
      name: 'Bob Vance',
      role: 'Vance Refrigeration',
      company: 'Dunder Mifflin',
      location: 'Scranton, PA',
      status: this.messages().ui.component.demos.tooltip.templateTipStatus,
    };
  }
}
