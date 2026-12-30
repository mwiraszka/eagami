import {
  type ChartSize,
  type GaugeAnimation,
  type GaugeBand,
  GaugeComponent,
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
import { DemoChartSaveComponent } from '../_playground/demo-chart-save.component';
import { cellNumber } from '../_playground/demo-grid';
import { type DemoRowField, DemoRows } from '../_playground/demo-rows';
import { DemoRowsEditorComponent } from '../_playground/demo-rows-editor.component';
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

interface BandRow {
  from: string;
  to: string;
  label: string;
  color?: string;
}

@Component({
  selector: 'web-gauge-demo-page',
  templateUrl: './gauge-demo-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    GaugeComponent,
    UiComponentDemoLayoutComponent,
    DemoChartSaveComponent,
    ComponentPlaygroundComponent,
    DemoRowsEditorComponent,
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

  // A new band carries on from the last one to the end of the scale
  protected readonly bandRows: DemoRows<BandRow> = new DemoRows(
    () => this.seedBands(),
    () => {
      const { min, max } = this.state();
      const from = cellNumber(this.bandRows.items().at(-1)?.to) ?? min;
      return { from: String(from), to: String(Math.max(from, max)), label: '' };
    },
  );

  protected readonly bandFields = computed<readonly DemoRowField<BandRow>[]>(() => {
    const m = this.messages().ui.component.demos.gauge;
    return [
      { key: 'from', label: m.from },
      { key: 'to', label: m.to },
      { key: 'label', label: this.messages().ui.component.common.label, wide: true },
    ];
  });

  protected readonly bands = computed<GaugeBand[]>(() =>
    this.bandRows.items().flatMap(({ from, to, label, color }) => {
      const start = cellNumber(from);
      const end = cellNumber(to);
      return start === null || end === null
        ? []
        : [{ from: start, to: end, label, color }];
    }),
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

  private seedBands(): BandRow[] {
    const messages = this.messages().ui.component.demos.gauge;
    return [
      {
        from: '0',
        to: '40',
        label: messages.low,
        color: 'var(--color-success-default)',
      },
      {
        from: '40',
        to: '70',
        label: messages.medium,
        color: 'var(--color-warning-default)',
      },
      {
        from: '70',
        to: '100',
        label: messages.high,
        color: 'var(--color-error-default)',
      },
    ];
  }
}
