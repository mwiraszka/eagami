import {
  type ChartLabelOrientation,
  type ChartSize,
  type WaterfallChartAnimation,
  WaterfallChartComponent,
  type WaterfallChartStep,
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
import { injectReferenceLineRows } from '../_playground/reference-line-rows';

interface WaterfallChartKnobState {
  // Index signature lets this typed state satisfy the playground's generic
  // KnobState input; the explicit fields below still drive the checked bindings.
  [key: string]: KnobValue;
  size: ChartSize;
  animation: WaterfallChartAnimation;
  animationDuration: number;
  height: number;
  showValues: boolean;
  showConnectors: boolean;
  showGrid: boolean;
  xLabelOrientation: ChartLabelOrientation;
}

const SLUG = 'waterfall-chart';

interface StepRow {
  label: string;
  value: string;
  total: boolean;
}

// A newsletter's subscribers over a year, with what each kind of change added or took away
const SEED_OPENING = 1200;
const SEED_GOAL = 2000;

@Component({
  selector: 'web-waterfall-chart-demo-page',
  templateUrl: './waterfall-chart-demo-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    WaterfallChartComponent,
    UiComponentDemoLayoutComponent,
    DemoChartSaveComponent,
    ComponentPlaygroundComponent,
    DemoRowsEditorComponent,
  ],
})
export class WaterfallChartDemoPageComponent {
  protected readonly messages = inject(WebI18nService).messages;
  protected readonly slug = SLUG;
  protected readonly knobs = buildKnobs(PLAYGROUND_KNOBS[SLUG], UI_API[SLUG]);
  protected readonly state = signal<WaterfallChartKnobState>(
    initialKnobState(this.knobs, PLAYGROUND_KNOBS[SLUG]) as WaterfallChartKnobState,
  );

  protected readonly extraAttributes = [
    '[data]="data"',
    '[referenceLines]="referenceLines"',
  ];

  protected readonly steps: DemoRows<StepRow> = new DemoRows(
    () => this.seedSteps(),
    () => ({
      label: `${this.messages().ui.component.demos.waterfallChart.step} ${this.steps.items().length + 1}`,
      value: '100',
      total: false,
    }),
  );

  protected readonly stepFields = computed<readonly DemoRowField<StepRow>[]>(() => {
    const m = this.messages().ui.component.demos.waterfallChart;
    return [
      { key: 'label', label: this.messages().ui.component.common.label, wide: true },
      { key: 'value', label: m.value },
      { key: 'total', label: m.total, control: 'checkbox' },
    ];
  });

  protected readonly references = injectReferenceLineRows(
    ({ ui }) => [{ label: ui.component.demos.waterfallChart.goal, value: SEED_GOAL }],
    ({ ui }) => ui.component.demos.waterfallChart.value,
  );

  // A blank value leaves a change as a gap and shows a total's running total
  protected readonly data = computed<WaterfallChartStep[]>(() =>
    this.steps
      .items()
      .map(({ label, value, total }) => ({ label, value: cellNumber(value), total })),
  );

  protected onKnob({ name, value }: KnobChange): void {
    this.state.update(
      current => ({ ...current, [name]: value }) as WaterfallChartKnobState,
    );
  }

  protected reset(): void {
    this.state.set(
      initialKnobState(this.knobs, PLAYGROUND_KNOBS[SLUG]) as WaterfallChartKnobState,
    );
    this.steps.reset();
    this.references.rows.reset();
  }

  private seedSteps(): StepRow[] {
    const messages = this.messages().ui.component.demos.waterfallChart;
    const changes = [
      { label: messages.signUps, value: 860 },
      { label: messages.referrals, value: 340 },
      { label: messages.unsubscribed, value: -410 },
      { label: messages.event, value: 220 },
      { label: messages.inactive, value: -130 },
    ];
    return [
      { label: messages.opening, value: String(SEED_OPENING), total: true },
      ...changes.map(({ label, value }) => ({
        label,
        value: String(value),
        total: false,
      })),
      { label: messages.closing, value: '', total: true },
    ];
  }
}
