import {
  ButtonComponent,
  type ChartLabelOrientation,
  type ChartReferenceLine,
  type ChartSize,
  CheckboxComponent,
  InputComponent,
  PlusIconComponent,
  TooltipDirective,
  TrashIconComponent,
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
import { demoState } from '../_playground/demo-state';
import { type KnobValue, buildKnobs, initialKnobState } from '../_playground/knob';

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

interface DemoStep {
  id: number;
  label: string;
  value: number | null;
  total: boolean;
}

interface DemoReferenceLine {
  id: number;
  label: string;
  value: number;
}

// A newsletter's subscribers over a year, with what each kind of change added or took away
const SEED_OPENING = 1200;
const SEED_GOAL = 2000;

@Component({
  selector: 'web-waterfall-chart-demo-page',
  templateUrl: './waterfall-chart-demo-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ButtonComponent,
    CheckboxComponent,
    InputComponent,
    PlusIconComponent,
    TooltipDirective,
    TrashIconComponent,
    WaterfallChartComponent,
    UiComponentDemoLayoutComponent,
    ComponentPlaygroundComponent,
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

  private nextId = 1;
  protected readonly steps = demoState<DemoStep[]>(() => this.seedSteps());
  protected readonly referenceRows = demoState<DemoReferenceLine[]>(() =>
    this.seedReferenceLines(),
  );

  protected readonly data = computed<WaterfallChartStep[]>(() =>
    this.steps().map(({ label, value, total }) => ({ label, value, total })),
  );

  protected readonly referenceLines = computed<ChartReferenceLine[]>(() =>
    this.referenceRows().map(({ label, value }) => ({ label, value })),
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
    this.nextId = 1;
    this.steps.reset();
    this.referenceRows.reset();
  }

  // Blank or partly typed numbers keep the last valid value until the input reads as one
  protected toNumber(text: string, fallback: number): number {
    const value = Number(text);
    return text.trim() !== '' && Number.isFinite(value) ? value : fallback;
  }

  protected updateStep(id: number, patch: Partial<DemoStep>): void {
    this.steps.update(steps => steps.map(s => (s.id === id ? { ...s, ...patch } : s)));
  }

  // A blank value leaves a change as a gap and shows a total's running total
  protected updateValue(id: number, text: string): void {
    this.steps.update(steps =>
      steps.map(s =>
        s.id === id
          ? { ...s, value: text.trim() === '' ? null : this.toNumber(text, s.value ?? 0) }
          : s,
      ),
    );
  }

  protected addStep(): void {
    this.steps.update(steps => [
      ...steps,
      {
        id: this.nextId++,
        label: `${this.messages().ui.component.demos.waterfallChart.step} ${steps.length + 1}`,
        value: 100,
        total: false,
      },
    ]);
  }

  protected removeStep(id: number): void {
    this.steps.update(steps => steps.filter(s => s.id !== id));
  }

  protected updateReferenceLine(id: number, patch: Partial<DemoReferenceLine>): void {
    this.referenceRows.update(lines =>
      lines.map(line => (line.id === id ? { ...line, ...patch } : line)),
    );
  }

  protected addReferenceLine(): void {
    const last = this.referenceRows().at(-1);
    this.referenceRows.update(lines => [
      ...lines,
      { id: this.nextId++, label: '', value: last?.value ?? SEED_GOAL },
    ]);
  }

  protected removeReferenceLine(id: number): void {
    this.referenceRows.update(lines => lines.filter(line => line.id !== id));
  }

  private seedReferenceLines(): DemoReferenceLine[] {
    return [
      {
        id: this.nextId++,
        label: this.messages().ui.component.demos.waterfallChart.goal,
        value: SEED_GOAL,
      },
    ];
  }

  private seedSteps(): DemoStep[] {
    const messages = this.messages().ui.component.demos.waterfallChart;
    const changes = [
      { label: messages.signUps, value: 860 },
      { label: messages.referrals, value: 340 },
      { label: messages.unsubscribed, value: -410 },
      { label: messages.event, value: 220 },
      { label: messages.inactive, value: -130 },
    ];
    return [
      { id: this.nextId++, label: messages.opening, value: SEED_OPENING, total: true },
      ...changes.map(change => ({ ...change, id: this.nextId++, total: false })),
      { id: this.nextId++, label: messages.closing, value: null, total: true },
    ];
  }
}
