import {
  type BarChartAnimation,
  BarChartComponent,
  type BarChartOrientation,
  type ChartLabelOrientation,
  type ChartSeries,
  type ChartSize,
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
import { DemoRowsEditorComponent } from '../_playground/demo-rows-editor.component';
import { type KnobValue, buildKnobs, initialKnobState } from '../_playground/knob';
import { injectReferenceLineRows } from '../_playground/reference-line-rows';

interface BarChartKnobState {
  // Index signature lets this typed state satisfy the playground's generic
  // KnobState input; the explicit fields below still drive the checked bindings.
  [key: string]: KnobValue;
  orientation: BarChartOrientation;
  size: ChartSize;
  animation: BarChartAnimation;
  animationDuration: number;
  height: number;
  stacked: boolean;
  showValues: boolean;
  showGrid: boolean;
  showLegend: boolean;
  showAxisBreak: boolean;
  xLabelOrientation: ChartLabelOrientation;
}

const SLUG = 'bar-chart';

// One row of values per quarter, in the order of the series below
// Books read in each season, against a goal for the season
const SEED_VALUES = [
  [4, 2, 3],
  [7, 3, 5],
  [5, 4, 2],
  [9, 6, 4],
];
const SEED_GOAL = 8;

@Component({
  selector: 'web-bar-chart-demo-page',
  templateUrl: './bar-chart-demo-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    BarChartComponent,
    UiComponentDemoLayoutComponent,
    DemoChartSaveComponent,
    ComponentPlaygroundComponent,
    DemoGridEditorComponent,
    DemoRowsEditorComponent,
  ],
})
export class BarChartDemoPageComponent {
  protected readonly messages = inject(WebI18nService).messages;
  protected readonly slug = SLUG;
  protected readonly knobs = buildKnobs(PLAYGROUND_KNOBS['bar-chart'], UI_API[SLUG]);
  protected readonly state = signal<BarChartKnobState>(
    initialKnobState(this.knobs, PLAYGROUND_KNOBS['bar-chart']) as BarChartKnobState,
  );

  protected readonly extraAttributes = [
    '[labels]="labels"',
    '[series]="series"',
    '[referenceLines]="referenceLines"',
  ];

  protected readonly grid = new DemoGrid({
    seed: () => {
      const m = this.messages().ui.component.demos.barChart;
      return {
        columns: [m.fiction, m.nonFiction, m.comics].map(label => ({ label })),
        rows: SEED_VALUES.map((values, i) => ({
          label: m.seasons[i],
          cells: values.map(String),
        })),
      };
    },
    newColumn: position => ({
      label: `${this.messages().ui.component.common.series} ${position}`,
    }),
    newRow: (rows, columnCount) => ({
      label: `${this.messages().ui.component.demos.barChart.category} ${rows.length + 1}`,
      cells: rows.at(-1)?.cells ?? Array(columnCount).fill('5'),
    }),
    newCell: row => row.cells.at(-1) ?? '5',
  });

  protected readonly references = injectReferenceLineRows(
    ({ ui }) => [{ label: ui.component.demos.barChart.goal, value: SEED_GOAL }],
    ({ ui }) => ui.component.demos.barChart.value,
  );

  protected readonly labels = computed(() => this.grid.rows().map(row => row.label));

  protected readonly series = computed<ChartSeries[]>(() =>
    this.grid.columns().map(({ label }, s) => ({
      name: label,
      data: this.grid.rows().map(row => cellNumber(row.cells[s])),
    })),
  );

  protected onKnob({ name, value }: KnobChange): void {
    this.state.update(current => ({ ...current, [name]: value }) as BarChartKnobState);
  }

  protected reset(): void {
    this.state.set(
      initialKnobState(this.knobs, PLAYGROUND_KNOBS['bar-chart']) as BarChartKnobState,
    );
    this.grid.reset();
    this.references.rows.reset();
  }
}
