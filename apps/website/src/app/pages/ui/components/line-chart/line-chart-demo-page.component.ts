import {
  type ChartLabelOrientation,
  type ChartSeries,
  type ChartSize,
  type LineChartAnimation,
  LineChartComponent,
  type LineChartCurve,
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
import { DemoGrid, cellNumber } from '../_playground/demo-grid';
import { DemoGridEditorComponent } from '../_playground/demo-grid-editor.component';
import { type DemoRowField, DemoRows } from '../_playground/demo-rows';
import { DemoRowsEditorComponent } from '../_playground/demo-rows-editor.component';
import { type KnobValue, buildKnobs, initialKnobState } from '../_playground/knob';
import { injectReferenceLineRows } from '../_playground/reference-line-rows';

interface LineChartKnobState {
  // Index signature lets this typed state satisfy the playground's generic
  // KnobState input; the explicit fields below still drive the checked bindings.
  [key: string]: KnobValue;
  curve: LineChartCurve;
  size: ChartSize;
  animation: LineChartAnimation;
  animationDuration: number;
  height: number;
  showArea: boolean;
  stacked: boolean;
  showPoints: boolean;
  showGrid: boolean;
  showLegend: boolean;
  showAxisBreak: boolean;
  xLabelOrientation: ChartLabelOrientation;
  visibleXSpan: number;
}

const SLUG = 'line-chart';

interface TickRow {
  value: string;
  label: string;
}

// Daily visitors on irregular days, placed by day of the year against a tick at the
// start of each month
const YEAR = 2025;
const SEED_POINTS = [
  { x: 5, value: 540 },
  { x: 28, value: 685 },
  { x: 50, value: 610 },
  { x: 75, value: 820 },
  { x: 98, value: 910 },
];
const SEED_TICK_DAYS = [0, 31, 59, 90];
const DAYS_BETWEEN_POINTS = 7;
const DAYS_BETWEEN_TICKS = 30;
// The mean of the seeded points
const SEED_AVERAGE = 713;

function dateOfDay(day: number): Date {
  return new Date(YEAR, 0, 1 + day);
}

@Component({
  selector: 'web-line-chart-demo-page',
  templateUrl: './line-chart-demo-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    LineChartComponent,
    UiComponentDemoLayoutComponent,
    DemoChartSaveComponent,
    ComponentPlaygroundComponent,
    DemoGridEditorComponent,
    DemoRowsEditorComponent,
  ],
})
export class LineChartDemoPageComponent {
  private readonly i18n = inject(WebI18nService);
  protected readonly messages = this.i18n.messages;
  protected readonly slug = SLUG;
  protected readonly knobs = buildKnobs(PLAYGROUND_KNOBS['line-chart'], UI_API[SLUG]);
  protected readonly state = signal<LineChartKnobState>(
    initialKnobState(this.knobs, PLAYGROUND_KNOBS['line-chart']) as LineChartKnobState,
  );

  protected readonly extraAttributes = [
    '[labels]="labels"',
    '[series]="series"',
    '[xValues]="xValues"',
    '[xTicks]="xTicks"',
    '[referenceLines]="referenceLines"',
  ];

  // The first column places each point along the x-axis, and every other one is a series
  protected readonly grid = new DemoGrid({
    seed: () => {
      const m = this.messages().ui.component.demos.lineChart;
      return {
        columns: [{ label: m.xPosition }, { label: m.visitors }],
        rows: SEED_POINTS.map(({ x, value }) => ({
          label: this.dayTitle(x),
          cells: [String(x), String(value)],
        })),
      };
    },
    newColumn: position => ({
      label: `${this.messages().ui.component.common.series} ${position - 1}`,
    }),
    newRow: (rows, columnCount) => {
      const x = Math.max(0, ...rows.map(row => cellNumber(row.cells[0]) ?? 0));
      const last = rows.at(-1)?.cells.slice(1) ?? Array(columnCount - 1).fill('300');
      const next = x + DAYS_BETWEEN_POINTS;
      return { label: this.dayTitle(next), cells: [String(next), ...last] };
    },
    newCell: row => row.cells.at(-1) ?? '300',
  });

  // A new tick falls a month after the last one
  protected readonly ticks: DemoRows<TickRow> = new DemoRows(
    () =>
      SEED_TICK_DAYS.map(day => ({ value: String(day), label: this.monthLabel(day) })),
    () => {
      const last = cellNumber(this.ticks.items().at(-1)?.value) ?? 0;
      const day = last + DAYS_BETWEEN_TICKS;
      return { value: String(day), label: this.monthLabel(day) };
    },
  );

  protected readonly tickFields = computed<readonly DemoRowField<TickRow>[]>(() => [
    { key: 'value', label: this.messages().ui.component.demos.lineChart.xPosition },
    { key: 'label', label: this.messages().ui.component.common.label, wide: true },
  ]);

  protected readonly references = injectReferenceLineRows(
    ({ ui }) => [{ label: ui.component.demos.lineChart.average, value: SEED_AVERAGE }],
    ({ ui }) => ui.component.demos.lineChart.value,
  );

  // Plotted in order of their x position, whatever order they were entered in
  private readonly points = computed(() =>
    this.grid
      .rows()
      .flatMap(({ label, cells }) => {
        const x = cellNumber(cells[0]);
        return x === null ? [] : [{ x, label, values: cells.slice(1).map(cellNumber) }];
      })
      .sort((a, b) => a.x - b.x),
  );

  protected readonly labels = computed(() => this.points().map(point => point.label));

  protected readonly series = computed<ChartSeries[]>(() =>
    this.grid
      .columns()
      .slice(1)
      .map(({ label }, s) => ({
        name: label,
        data: this.points().map(point => point.values[s]),
      })),
  );

  protected readonly xValues = computed(() => this.points().map(point => point.x));
  protected readonly xTicks = computed(() =>
    this.ticks.items().flatMap(({ value, label }) => {
      const x = cellNumber(value);
      return x === null ? [] : [{ value: x, label }];
    }),
  );

  protected onKnob({ name, value }: KnobChange): void {
    this.state.update(current => ({ ...current, [name]: value }) as LineChartKnobState);
  }

  protected reset(): void {
    this.state.set(
      initialKnobState(this.knobs, PLAYGROUND_KNOBS['line-chart']) as LineChartKnobState,
    );
    this.grid.reset();
    this.ticks.reset();
    this.references.rows.reset();
  }

  private dayTitle(day: number): string {
    return dateOfDay(day).toLocaleDateString(this.i18n.locale(), {
      month: 'short',
      day: 'numeric',
    });
  }

  private monthLabel(day: number): string {
    return dateOfDay(day).toLocaleDateString(this.i18n.locale(), { month: 'short' });
  }
}
