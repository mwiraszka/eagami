import {
  type ChartLabelOrientation,
  type ChartSize,
  type HeatmapAnimation,
  HeatmapComponent,
  type HeatmapScale,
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
import { type KnobValue, buildKnobs, initialKnobState } from '../_playground/knob';
import { dataMember } from '../_playground/snippet';

interface HeatmapKnobState {
  // Index signature lets this typed state satisfy the playground's generic
  // KnobState input; the explicit fields below still drive the checked bindings.
  [key: string]: KnobValue;
  scale: HeatmapScale;
  lowColor: string;
  highColor: string;
  size: ChartSize;
  animation: HeatmapAnimation;
  animationDuration: number;
  height: number;
  showValues: boolean;
  showLegend: boolean;
  xLabelOrientation: ChartLabelOrientation;
}

const SLUG = 'heatmap';

// How far each month's temperature strayed from its long-term average, in degrees, with
// the last months of 2025 still to come
const FIRST_YEAR = 2021;
const DEPARTURES: (number | null)[][] = [
  [-0.4, 0.9, -0.6, -1.8, -1.9, 1.4, 0.2, -0.9, 0.7, 0.1, -0.3, 0.6],
  [1.2, 2.1, 0.5, -0.4, 1.6, 2.2, 1.5, 2.4, -0.6, 2.7, 1.3, 0.4],
  [2.4, 0.8, 1.1, -0.7, 0.3, 2.0, 1.2, 1.1, 3.1, 2.3, 0.9, 1.8],
  [0.5, 3.6, 2.5, 1.0, 0.9, 0.6, 1.4, 2.3, 0.8, 1.2, -0.2, 0.7],
  [1.3, -0.5, 1.9, 1.5, -0.8, 1.9, 0.4, 0.9, 1.0, null, null, null],
];

@Component({
  selector: 'web-heatmap-demo-page',
  templateUrl: './heatmap-demo-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    HeatmapComponent,
    UiComponentDemoLayoutComponent,
    DemoChartSaveComponent,
    ComponentPlaygroundComponent,
    DemoGridEditorComponent,
  ],
})
export class HeatmapDemoPageComponent {
  private readonly i18n = inject(WebI18nService);
  protected readonly messages = this.i18n.messages;
  protected readonly slug = SLUG;
  protected readonly knobs = buildKnobs(PLAYGROUND_KNOBS[SLUG], UI_API[SLUG]);
  protected readonly state = signal<HeatmapKnobState>(
    initialKnobState(this.knobs, PLAYGROUND_KNOBS[SLUG]) as HeatmapKnobState,
  );

  protected readonly extraAttributes = [
    '[rows]="rows"',
    '[columns]="columns"',
    '[values]="values"',
    '[formatValue]="formatValue"',
  ];

  protected readonly grid = new DemoGrid({
    seed: () => ({
      columns: Array.from({ length: 12 }, (_, i) => ({ label: this.monthLabel(i) })),
      rows: DEPARTURES.map((departures, i) => ({
        label: this.yearLabel(i),
        cells: departures.map(value => (value === null ? '' : String(value))),
      })),
    }),
    newColumn: position => ({ label: this.monthLabel(position - 1) }),
    newRow: (rows, columnCount) => ({
      label: this.yearLabel(rows.length),
      cells: Array(columnCount).fill('0'),
    }),
    newCell: () => '0',
  });

  protected readonly rows = computed(() => this.grid.rows().map(row => row.label));
  protected readonly columns = computed(() =>
    this.grid.columns().map(column => column.label),
  );
  // A blank cell has no value, which leaves its square empty
  protected readonly values = computed(() =>
    this.grid.rows().map(row => row.cells.map(cellNumber)),
  );

  protected readonly dataSnippet = computed(() =>
    [
      dataMember('rows', this.rows()),
      dataMember('columns', this.columns()),
      dataMember('values', this.values()),
    ].join('\n'),
  );

  protected readonly formatValue = computed(() => {
    const number = new Intl.NumberFormat(this.i18n.locale(), {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
      signDisplay: 'exceptZero',
    });
    return (value: number) => `${number.format(value)}°`;
  });

  protected onKnob({ name, value }: KnobChange): void {
    this.state.update(current => ({ ...current, [name]: value }) as HeatmapKnobState);
  }

  protected reset(): void {
    this.grid.reset();
    this.state.set(
      initialKnobState(this.knobs, PLAYGROUND_KNOBS[SLUG]) as HeatmapKnobState,
    );
  }

  private monthLabel(index: number): string {
    return new Date(FIRST_YEAR, index, 1).toLocaleDateString(this.i18n.locale(), {
      month: 'short',
    });
  }

  private yearLabel(index: number): string {
    return new Date(FIRST_YEAR + index, 0, 1).toLocaleDateString(this.i18n.locale(), {
      year: 'numeric',
    });
  }
}
