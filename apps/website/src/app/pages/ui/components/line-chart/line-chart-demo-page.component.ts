import {
  ButtonComponent,
  type ChartLabelOrientation,
  type ChartReferenceLine,
  type ChartSeries,
  type ChartSize,
  InputComponent,
  type LineChartAnimation,
  LineChartComponent,
  type LineChartCurve,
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
import { DemoGrid, cellNumber } from '../_playground/demo-grid';
import { DemoGridEditorComponent } from '../_playground/demo-grid-editor.component';
import { demoState } from '../_playground/demo-state';
import { type KnobValue, buildKnobs, initialKnobState } from '../_playground/knob';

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
  showPoints: boolean;
  showGrid: boolean;
  showLegend: boolean;
  showAxisBreak: boolean;
  xLabelOrientation: ChartLabelOrientation;
  visibleXSpan: number;
}

const SLUG = 'line-chart';

interface DemoTick {
  id: number;
  value: number;
  label: string;
}

interface DemoReferenceLine {
  id: number;
  label: string;
  value: number;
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
    ButtonComponent,
    InputComponent,
    LineChartComponent,
    PlusIconComponent,
    TooltipDirective,
    TrashIconComponent,
    UiComponentDemoLayoutComponent,
    ComponentPlaygroundComponent,
    DemoGridEditorComponent,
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

  private nextId = 1;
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
  protected readonly ticks = demoState<DemoTick[]>(() => this.seedTicks());
  protected readonly referenceRows = demoState<DemoReferenceLine[]>(() =>
    this.seedReferenceLines(),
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

  protected readonly referenceLines = computed<ChartReferenceLine[]>(() =>
    this.referenceRows().map(({ label, value }) => ({ label, value })),
  );

  protected readonly xValues = computed(() => this.points().map(point => point.x));
  protected readonly xTicks = computed(() =>
    this.ticks().map(({ value, label }) => ({ value, label })),
  );

  protected onKnob({ name, value }: KnobChange): void {
    this.state.update(current => ({ ...current, [name]: value }) as LineChartKnobState);
  }

  protected reset(): void {
    this.state.set(
      initialKnobState(this.knobs, PLAYGROUND_KNOBS['line-chart']) as LineChartKnobState,
    );
    this.nextId = 1;
    this.grid.reset();
    this.ticks.reset();
    this.referenceRows.reset();
  }

  // Blank or partly typed numbers keep the last valid value until the input reads as one
  protected toNumber(text: string, fallback: number): number {
    const value = Number(text);
    return text.trim() !== '' && Number.isFinite(value) ? value : fallback;
  }

  protected updateTick(id: number, patch: Partial<DemoTick>): void {
    this.ticks.update(ticks =>
      ticks.map(tick => (tick.id === id ? { ...tick, ...patch } : tick)),
    );
  }

  protected addTick(): void {
    const last = this.ticks().at(-1);
    const value = (last?.value ?? 0) + DAYS_BETWEEN_TICKS;
    this.ticks.update(ticks => [
      ...ticks,
      { id: this.nextId++, value, label: this.monthLabel(value) },
    ]);
  }

  protected removeTick(id: number): void {
    this.ticks.update(ticks => ticks.filter(tick => tick.id !== id));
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
      { id: this.nextId++, label: '', value: last?.value ?? 500 },
    ]);
  }

  protected removeReferenceLine(id: number): void {
    this.referenceRows.update(lines => lines.filter(line => line.id !== id));
  }

  private seedTicks(): DemoTick[] {
    return SEED_TICK_DAYS.map(value => ({
      id: this.nextId++,
      value,
      label: this.monthLabel(value),
    }));
  }

  private seedReferenceLines(): DemoReferenceLine[] {
    return [
      {
        id: this.nextId++,
        label: this.messages().ui.component.demos.lineChart.average,
        value: SEED_AVERAGE,
      },
    ];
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
