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
import { DemoGrid, cellNumber } from '../_playground/demo-grid';
import { DemoGridEditorComponent } from '../_playground/demo-grid-editor.component';
import { type KnobValue, buildKnobs, initialKnobState } from '../_playground/knob';
import { dataMember } from '../_playground/snippet';

interface HeatmapKnobState {
  // Index signature lets this typed state satisfy the playground's generic
  // KnobState input; the explicit fields below still drive the checked bindings.
  [key: string]: KnobValue;
  scale: HeatmapScale;
  size: ChartSize;
  animation: HeatmapAnimation;
  animationDuration: number;
  height: number;
  showValues: boolean;
  showLegend: boolean;
  xLabelOrientation: ChartLabelOrientation;
}

const SLUG = 'heatmap';

// Monthly returns of a portfolio, in percent, with the last months of 2025 still to come
const FIRST_YEAR = 2021;
const RETURNS: (number | null)[][] = [
  [-0.8, 2.9, 3.4, 4.1, 0.6, 1.9, 2.1, 2.6, -4.6, 6.4, -0.9, 4.2],
  [-5.6, -3.1, 3.2, -8.8, 0.1, -8.4, 8.9, -4.2, -9.3, 7.8, 5.4, -5.9],
  [6.2, -2.6, 3.5, 1.5, 0.3, 6.5, 3.1, -1.8, -4.9, -2.2, 8.9, 4.4],
  [1.6, 5.2, 3.1, -4.2, 4.8, 3.5, 1.1, 2.3, 2.0, -1.0, 5.7, -2.5],
  [2.7, -1.4, -5.8, -0.8, 6.2, 5.0, 2.2, 1.9, 3.5, null, null, null],
];

@Component({
  selector: 'web-heatmap-demo-page',
  templateUrl: './heatmap-demo-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    HeatmapComponent,
    UiComponentDemoLayoutComponent,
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
      rows: RETURNS.map((returns, i) => ({
        label: this.yearLabel(i),
        cells: returns.map(value => (value === null ? '' : String(value))),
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
    const percent = new Intl.NumberFormat(this.i18n.locale(), {
      style: 'percent',
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
      signDisplay: 'exceptZero',
    });
    return (value: number) => percent.format(value / 100);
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
