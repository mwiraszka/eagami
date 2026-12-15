import {
  ButtonComponent,
  type ChartReferenceLine,
  type ChartSize,
  InputComponent,
  PlusIconComponent,
  type ScatterChartAnimation,
  ScatterChartComponent,
  type ScatterChartSeries,
  TooltipDirective,
  TrashIconComponent,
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
import { DemoRows } from '../_playground/demo-rows';
import {
  type KnobValue,
  type PlaygroundKnob,
  buildKnobs,
  initialKnobState,
} from '../_playground/knob';

interface ScatterChartKnobState {
  // Index signature lets this typed state satisfy the playground's generic
  // KnobState input; the explicit fields below still drive the checked bindings.
  [key: string]: KnobValue;
  xTitle: string;
  yTitle: string;
  sizeTitle: string;
  size: ChartSize;
  animation: ScatterChartAnimation;
  animationDuration: number;
  height: number;
  maxBubbleRadius: number;
  showGrid: boolean;
  showLegend: boolean;
}

const SLUG = 'scatter-chart';

interface DemoPoint {
  id: number;
  /** Id of the series the point belongs to. */
  series: number;
  label: string;
  x: number;
  y: number;
  size: number | null;
}

interface DemoReferenceLine {
  id: number;
  label: string;
  value: number;
}

type HoldingKey =
  | 'usLargeCap'
  | 'usSmallCap'
  | 'international'
  | 'emergingMarkets'
  | 'government'
  | 'corporate'
  | 'highYield';

// Annual volatility (x) and annual return (y) of each holding in percent, sized by
// the value held in it
const SEED: readonly {
  series: number;
  key: HoldingKey;
  x: number;
  y: number;
  size: number;
}[] = [
  { series: 1, key: 'usLargeCap', x: 15.8, y: 10.2, size: 42000 },
  { series: 1, key: 'usSmallCap', x: 21.4, y: 11.6, size: 14000 },
  { series: 1, key: 'international', x: 16.9, y: 7.4, size: 22000 },
  { series: 1, key: 'emergingMarkets', x: 22.8, y: 8.9, size: 9000 },
  { series: 2, key: 'government', x: 4.6, y: 3.2, size: 26000 },
  { series: 2, key: 'corporate', x: 6.9, y: 4.8, size: 18000 },
  { series: 2, key: 'highYield', x: 10.4, y: 6.5, size: 7000 },
];
const SEED_TARGET_RETURN = 6;
const SEED_RISK_LIMIT = 18;

const TITLE_KNOBS = ['xTitle', 'yTitle', 'sizeTitle'].map((name): PlaygroundKnob => ({
  name,
  control: 'text',
  options: [],
  default: '',
}));

@Component({
  selector: 'web-scatter-chart-demo-page',
  templateUrl: './scatter-chart-demo-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ButtonComponent,
    InputComponent,
    PlusIconComponent,
    ScatterChartComponent,
    TooltipDirective,
    TrashIconComponent,
    UiComponentDemoLayoutComponent,
    ComponentPlaygroundComponent,
  ],
})
export class ScatterChartDemoPageComponent {
  private readonly i18n = inject(WebI18nService);
  protected readonly messages = this.i18n.messages;
  protected readonly slug = SLUG;
  protected readonly knobs = [
    ...TITLE_KNOBS,
    ...buildKnobs(PLAYGROUND_KNOBS[SLUG], UI_API[SLUG]),
  ];
  protected readonly state = linkedSignal(() => this.initialState());

  protected readonly extraAttributes = [
    '[series]="series"',
    '[formatX]="formatPercent"',
    '[formatY]="formatPercent"',
    '[formatSize]="formatSize"',
    '[referenceLines]="referenceLines"',
    '[xReferenceLines]="xReferenceLines"',
  ];

  private nextId = 1;
  protected readonly seriesRows = new DemoRows<{ name: string }>(
    () => {
      const m = this.messages().ui.component.demos.scatterChart;
      return [{ name: m.equities }, { name: m.bonds }];
    },
    id => ({ name: `${this.messages().ui.component.common.series} ${id}` }),
  );
  protected readonly points = signal<DemoPoint[]>(this.seedPoints());
  protected readonly returnLines = signal<DemoReferenceLine[]>(this.seedReturnLines());
  protected readonly riskLines = signal<DemoReferenceLine[]>(this.seedRiskLines());

  protected readonly series = computed<ScatterChartSeries[]>(() =>
    this.seriesRows.items().map(({ id, name }) => ({
      name,
      points: this.pointsIn(id).map(({ label, x, y, size }) => ({ label, x, y, size })),
    })),
  );

  protected readonly referenceLines = computed<ChartReferenceLine[]>(() =>
    this.returnLines().map(({ label, value }) => ({ label, value })),
  );

  protected readonly xReferenceLines = computed<ChartReferenceLine[]>(() =>
    this.riskLines().map(({ label, value }) => ({ label, value })),
  );

  protected readonly formatPercent = computed(() => {
    const percent = new Intl.NumberFormat(this.i18n.locale(), {
      style: 'percent',
      maximumFractionDigits: 1,
    });
    return (value: number) => percent.format(value / 100);
  });

  protected readonly formatSize = computed(() => {
    const compact = new Intl.NumberFormat(this.i18n.locale(), {
      notation: 'compact',
      maximumFractionDigits: 1,
    });
    return (value: number) => compact.format(value);
  });

  protected onKnob({ name, value }: KnobChange): void {
    this.state.update(
      current => ({ ...current, [name]: value }) as ScatterChartKnobState,
    );
  }

  protected reset(): void {
    this.state.set(this.initialState());
    this.seriesRows.reset();
    this.nextId = 1;
    this.points.set(this.seedPoints());
    this.returnLines.set(this.seedReturnLines());
    this.riskLines.set(this.seedRiskLines());
  }

  protected pointsIn(series: number): DemoPoint[] {
    return this.points().filter(point => point.series === series);
  }

  // Blank or partly typed numbers keep the last valid value until the input reads as one
  protected toNumber(text: string, fallback: number): number {
    const value = Number(text);
    return text.trim() !== '' && Number.isFinite(value) ? value : fallback;
  }

  // Starts with a point of its own, so it shows up in the chart straight away
  protected addSeries(): void {
    this.seriesRows.add();
    this.addPoint(this.seriesRows.items().at(-1)!.id);
  }

  protected removeSeries(id: number): void {
    this.seriesRows.remove(id);
    this.points.update(points => points.filter(point => point.series !== id));
  }

  protected updatePoint(id: number, patch: Partial<DemoPoint>): void {
    this.points.update(points => points.map(p => (p.id === id ? { ...p, ...patch } : p)));
  }

  // A blank size leaves the point at the plain point size
  protected updateSize(id: number, text: string): void {
    this.points.update(points =>
      points.map(p =>
        p.id === id
          ? { ...p, size: text.trim() === '' ? null : this.toNumber(text, p.size ?? 0) }
          : p,
      ),
    );
  }

  protected addPoint(series: number): void {
    const last = this.pointsIn(series).at(-1);
    this.points.update(points => [
      ...points,
      {
        id: this.nextId++,
        series,
        label: `${this.messages().ui.component.demos.scatterChart.holding} ${points.length + 1}`,
        x: last ? last.x + 2 : 10,
        y: last ? last.y + 1 : 5,
        size: last?.size ?? null,
      },
    ]);
  }

  protected removePoint(id: number): void {
    this.points.update(points => points.filter(p => p.id !== id));
  }

  protected updateReturnLine(id: number, patch: Partial<DemoReferenceLine>): void {
    this.returnLines.update(lines =>
      lines.map(line => (line.id === id ? { ...line, ...patch } : line)),
    );
  }

  protected addReturnLine(): void {
    const last = this.returnLines().at(-1);
    this.returnLines.update(lines => [
      ...lines,
      { id: this.nextId++, label: '', value: last?.value ?? SEED_TARGET_RETURN },
    ]);
  }

  protected removeReturnLine(id: number): void {
    this.returnLines.update(lines => lines.filter(line => line.id !== id));
  }

  protected updateRiskLine(id: number, patch: Partial<DemoReferenceLine>): void {
    this.riskLines.update(lines =>
      lines.map(line => (line.id === id ? { ...line, ...patch } : line)),
    );
  }

  protected addRiskLine(): void {
    const last = this.riskLines().at(-1);
    this.riskLines.update(lines => [
      ...lines,
      { id: this.nextId++, label: '', value: last?.value ?? SEED_RISK_LIMIT },
    ]);
  }

  protected removeRiskLine(id: number): void {
    this.riskLines.update(lines => lines.filter(line => line.id !== id));
  }

  private initialState(): ScatterChartKnobState {
    const m = this.messages().ui.component.demos.scatterChart;
    return initialKnobState(this.knobs, PLAYGROUND_KNOBS[SLUG], {
      xTitle: m.risk,
      yTitle: m.annualReturn,
      sizeTitle: m.value,
    }) as ScatterChartKnobState;
  }

  private seedPoints(): DemoPoint[] {
    const messages = this.messages().ui.component.demos.scatterChart;
    return SEED.map(({ series, key, x, y, size }) => ({
      id: this.nextId++,
      series,
      label: messages[key],
      x,
      y,
      size,
    }));
  }

  private seedReturnLines(): DemoReferenceLine[] {
    return [
      {
        id: this.nextId++,
        label: this.messages().ui.component.demos.scatterChart.target,
        value: SEED_TARGET_RETURN,
      },
    ];
  }

  private seedRiskLines(): DemoReferenceLine[] {
    return [
      {
        id: this.nextId++,
        label: this.messages().ui.component.demos.scatterChart.riskLimit,
        value: SEED_RISK_LIMIT,
      },
    ];
  }
}
