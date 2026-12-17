import {
  ButtonComponent,
  type ChartSize,
  type GaugeAnimation,
  type GaugeBand,
  GaugeComponent,
  InputComponent,
  PlusIconComponent,
  TooltipDirective,
  TrashIconComponent,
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
import { demoState } from '../_playground/demo-state';
import { type KnobValue, buildKnobs, initialKnobState } from '../_playground/knob';

interface GaugeKnobState {
  // Index signature lets this typed state satisfy the playground's generic
  // KnobState input; the explicit fields below still drive the checked bindings.
  [key: string]: KnobValue;
  value: number;
  min: number;
  max: number;
  caption: string;
  showLimits: boolean;
  width: number;
  size: ChartSize;
  animation: GaugeAnimation;
  animationDuration: number;
  color: string;
}

const SLUG = 'gauge';

interface DemoBand {
  id: number;
  from: number;
  to: number;
  label: string;
  color?: string;
}

@Component({
  selector: 'web-gauge-demo-page',
  templateUrl: './gauge-demo-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ButtonComponent,
    GaugeComponent,
    InputComponent,
    PlusIconComponent,
    TooltipDirective,
    TrashIconComponent,
    UiComponentDemoLayoutComponent,
    ComponentPlaygroundComponent,
  ],
})
export class GaugeDemoPageComponent {
  private readonly i18n = inject(WebI18nService);
  protected readonly messages = this.i18n.messages;
  protected readonly slug = SLUG;
  protected readonly knobs = buildKnobs(PLAYGROUND_KNOBS[SLUG], UI_API[SLUG]);
  protected readonly state = signal<GaugeKnobState>(
    initialKnobState(this.knobs, PLAYGROUND_KNOBS[SLUG]) as GaugeKnobState,
  );

  protected readonly extraAttributes = ['[bands]="bands"', '[formatValue]="formatValue"'];

  // The bands sort everyday noise by how loud it is, in decibels
  protected readonly formatValue = computed(() => {
    const number = new Intl.NumberFormat(this.i18n.locale());
    const { unit } = this.messages().ui.component.demos.gauge;
    return (value: number) => `${number.format(value)} ${unit}`;
  });

  private nextId = 1;
  protected readonly bandRows = demoState<DemoBand[]>(() => this.seedBands());

  protected readonly bands = computed<GaugeBand[]>(() =>
    this.bandRows().map(({ from, to, label, color }) => ({ from, to, label, color })),
  );

  protected onKnob({ name, value }: KnobChange): void {
    this.state.update(current => ({ ...current, [name]: value }) as GaugeKnobState);
  }

  protected reset(): void {
    this.state.set(
      initialKnobState(this.knobs, PLAYGROUND_KNOBS[SLUG]) as GaugeKnobState,
    );
    this.bandRows.reset();
  }

  // Blank or partly typed numbers keep the last valid value until the input reads as one
  protected toNumber(text: string, fallback: number): number {
    const value = Number(text);
    return text.trim() !== '' && Number.isFinite(value) ? value : fallback;
  }

  protected updateBand(id: number, patch: Partial<DemoBand>): void {
    this.bandRows.update(bands =>
      bands.map(band => (band.id === id ? { ...band, ...patch } : band)),
    );
  }

  // A new band carries on from the last one to the end of the scale
  protected addBand(): void {
    const from = this.bandRows().at(-1)?.to ?? this.state().min;
    this.bandRows.update(bands => [
      ...bands,
      { id: this.nextId++, from, to: Math.max(from, this.state().max), label: '' },
    ]);
  }

  protected removeBand(id: number): void {
    this.bandRows.update(bands => bands.filter(band => band.id !== id));
  }

  private seedBands(): DemoBand[] {
    this.nextId = 1;
    const messages = this.messages().ui.component.demos.gauge;
    return [
      {
        id: this.nextId++,
        from: 0,
        to: 40,
        label: messages.low,
        color: 'var(--color-success-default)',
      },
      {
        id: this.nextId++,
        from: 40,
        to: 70,
        label: messages.medium,
        color: 'var(--color-warning-default)',
      },
      {
        id: this.nextId++,
        from: 70,
        to: 100,
        label: messages.high,
        color: 'var(--color-error-default)',
      },
    ];
  }
}
