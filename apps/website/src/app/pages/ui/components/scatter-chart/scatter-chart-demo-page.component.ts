import {
  ButtonComponent,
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
import { DemoRows } from '../_playground/demo-rows';
import { DemoRowsEditorComponent } from '../_playground/demo-rows-editor.component';
import { demoState, injectKnobState } from '../_playground/demo-state';
import { type KnobValue, type PlaygroundKnob, buildKnobs } from '../_playground/knob';
import { injectReferenceLineRows } from '../_playground/reference-line-rows';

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
  x: string;
  y: string;
  size: string;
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
    DemoChartSaveComponent,
    ComponentPlaygroundComponent,
    DemoRowsEditorComponent,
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
  protected readonly state = injectKnobState<ScatterChartKnobState>(
    SLUG,
    this.knobs,
    PLAYGROUND_KNOBS[SLUG],
    ({ ui }) => {
      const m = ui.component.demos.scatterChart;
      return { xTitle: m.distance, yTitle: m.climb, sizeTitle: m.duration };
    },
  );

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
  protected readonly points = demoState<DemoPoint[]>(() => this.seedPoints());
  protected readonly climbLines = injectReferenceLineRows(
    ({ ui }) => [
      { label: ui.component.demos.scatterChart.steep, value: SEED_STEEP_CLIMB },
    ],
    ({ ui }) => ui.component.demos.scatterChart.climb,
  );
  protected readonly distanceLines = injectReferenceLineRows(
    ({ ui }) => [
      { label: ui.component.demos.scatterChart.dayLimit, value: SEED_DAY_DISTANCE },
    ],
    ({ ui }) => ui.component.demos.scatterChart.distance,
  );

  // A point is plotted once both its distance and climb read as numbers, and a blank
  // duration leaves it at the plain point size
  protected readonly series = computed<ScatterChartSeries[]>(() =>
    this.seriesRows.items().map(({ id, name }) => ({
      name,
      points: this.pointsIn(id).flatMap(({ label, x, y, size }) => {
        const distance = cellNumber(x);
        const climb = cellNumber(y);
        return distance === null || climb === null
          ? []
          : [{ label, x: distance, y: climb, size: cellNumber(size) }];
      }),
    })),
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
    this.state.reset();
    this.seriesRows.reset();
    this.nextId = 1;
    this.points.reset();
    this.climbLines.rows.reset();
    this.distanceLines.rows.reset();
  }

  protected pointsIn(series: number): DemoPoint[] {
    return this.points().filter(point => point.series === series);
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

  // A new point lands a little further and higher than the series' last one
  protected addPoint(series: number): void {
    const last = this.pointsIn(series).at(-1);
    const x = cellNumber(last?.x);
    const y = cellNumber(last?.y);
    this.points.update(points => [
      ...points,
      {
        id: this.nextId++,
        series,
        label: `${this.messages().ui.component.demos.scatterChart.trail} ${points.length + 1}`,
        x: String(x === null ? 10 : x + 2),
        y: String(y === null ? 500 : y + 100),
        size: last?.size ?? '',
      },
    ]);
  }

  protected removePoint(id: number): void {
    this.points.update(points => points.filter(p => p.id !== id));
  }

  private seedPoints(): DemoPoint[] {
    const messages = this.messages().ui.component.demos.scatterChart;
    return SEED.map(({ series, key, x, y, size }) => ({
      id: this.nextId++,
      series,
      label: messages[key],
      x: String(x),
      y: String(y),
      size: String(size),
    }));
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
