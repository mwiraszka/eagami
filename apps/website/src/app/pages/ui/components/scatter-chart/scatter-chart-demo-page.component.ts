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
  type Signal,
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

type TrailKey =
  | 'lakeLoop'
  | 'forestPath'
  | 'ridgeWalk'
  | 'summitClimb'
  | 'coastalPath'
  | 'valleyTrail'
  | 'glacierHut';

// Distance in kilometres (x) and climb in metres (y) of each trail, sized by the hours
// it takes
const SEED: readonly {
  series: number;
  key: TrailKey;
  x: number;
  y: number;
  size: number;
}[] = [
  { series: 1, key: 'lakeLoop', x: 6, y: 340, size: 2 },
  { series: 1, key: 'forestPath', x: 9.5, y: 480, size: 3 },
  { series: 1, key: 'ridgeWalk', x: 13, y: 760, size: 5 },
  { series: 1, key: 'summitClimb', x: 15.5, y: 1150, size: 7 },
  { series: 2, key: 'coastalPath', x: 28, y: 540, size: 10 },
  { series: 2, key: 'valleyTrail', x: 34, y: 900, size: 12 },
  { series: 2, key: 'glacierHut', x: 24, y: 1420, size: 11 },
];
const SEED_STEEP_CLIMB = 1000;
const SEED_DAY_DISTANCE = 20;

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
    '[formatX]="formatDistance"',
    '[formatY]="formatClimb"',
    '[formatSize]="formatDuration"',
    '[referenceLines]="referenceLines"',
    '[xReferenceLines]="xReferenceLines"',
  ];

  private nextId = 1;
  protected readonly seriesRows = new DemoRows<{ name: string }>(
    () => {
      const m = this.messages().ui.component.demos.scatterChart;
      return [{ name: m.dayHikes }, { name: m.overnightHikes }];
    },
    id => ({ name: `${this.messages().ui.component.common.series} ${id}` }),
  );
  protected readonly points = signal<DemoPoint[]>(this.seedPoints());
  protected readonly climbLines = signal<DemoReferenceLine[]>(this.seedClimbLines());
  protected readonly distanceLines = signal<DemoReferenceLine[]>(
    this.seedDistanceLines(),
  );

  protected readonly series = computed<ScatterChartSeries[]>(() =>
    this.seriesRows.items().map(({ id, name }) => ({
      name,
      points: this.pointsIn(id).map(({ label, x, y, size }) => ({ label, x, y, size })),
    })),
  );

  protected readonly referenceLines = computed<ChartReferenceLine[]>(() =>
    this.climbLines().map(({ label, value }) => ({ label, value })),
  );

  protected readonly xReferenceLines = computed<ChartReferenceLine[]>(() =>
    this.distanceLines().map(({ label, value }) => ({ label, value })),
  );

  protected readonly formatDistance = this.unitFormat('kilometer');
  protected readonly formatClimb = this.unitFormat('meter');
  protected readonly formatDuration = this.unitFormat('hour');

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
    this.climbLines.set(this.seedClimbLines());
    this.distanceLines.set(this.seedDistanceLines());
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
        label: `${this.messages().ui.component.demos.scatterChart.trail} ${points.length + 1}`,
        x: last ? last.x + 2 : 10,
        y: last ? last.y + 100 : 500,
        size: last?.size ?? null,
      },
    ]);
  }

  protected removePoint(id: number): void {
    this.points.update(points => points.filter(p => p.id !== id));
  }

  protected updateClimbLine(id: number, patch: Partial<DemoReferenceLine>): void {
    this.climbLines.update(lines =>
      lines.map(line => (line.id === id ? { ...line, ...patch } : line)),
    );
  }

  protected addClimbLine(): void {
    const last = this.climbLines().at(-1);
    this.climbLines.update(lines => [
      ...lines,
      { id: this.nextId++, label: '', value: last?.value ?? SEED_STEEP_CLIMB },
    ]);
  }

  protected removeClimbLine(id: number): void {
    this.climbLines.update(lines => lines.filter(line => line.id !== id));
  }

  protected updateDistanceLine(id: number, patch: Partial<DemoReferenceLine>): void {
    this.distanceLines.update(lines =>
      lines.map(line => (line.id === id ? { ...line, ...patch } : line)),
    );
  }

  protected addDistanceLine(): void {
    const last = this.distanceLines().at(-1);
    this.distanceLines.update(lines => [
      ...lines,
      { id: this.nextId++, label: '', value: last?.value ?? SEED_DAY_DISTANCE },
    ]);
  }

  protected removeDistanceLine(id: number): void {
    this.distanceLines.update(lines => lines.filter(line => line.id !== id));
  }

  private initialState(): ScatterChartKnobState {
    const m = this.messages().ui.component.demos.scatterChart;
    return initialKnobState(this.knobs, PLAYGROUND_KNOBS[SLUG], {
      xTitle: m.distance,
      yTitle: m.climb,
      sizeTitle: m.duration,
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

  private seedClimbLines(): DemoReferenceLine[] {
    return [
      {
        id: this.nextId++,
        label: this.messages().ui.component.demos.scatterChart.steep,
        value: SEED_STEEP_CLIMB,
      },
    ];
  }

  private seedDistanceLines(): DemoReferenceLine[] {
    return [
      {
        id: this.nextId++,
        label: this.messages().ui.component.demos.scatterChart.dayLimit,
        value: SEED_DAY_DISTANCE,
      },
    ];
  }

  private unitFormat(unit: string): Signal<(value: number) => string> {
    return computed(() => {
      const number = new Intl.NumberFormat(this.i18n.locale(), {
        style: 'unit',
        unit,
        maximumFractionDigits: 1,
      });
      return (value: number) => number.format(value);
    });
  }
}
