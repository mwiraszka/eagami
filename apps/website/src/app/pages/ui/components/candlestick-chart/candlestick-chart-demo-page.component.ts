import {
  type CandlestickChartAnimation,
  type CandlestickChartCandle,
  CandlestickChartComponent,
  type ChartLabelOrientation,
  type ChartReferenceLine,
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
import { type KnobValue, buildKnobs, initialKnobState } from '../_playground/knob';
import { dataMember } from '../_playground/snippet';

interface CandlestickChartKnobState {
  // Index signature lets this typed state satisfy the playground's generic
  // KnobState input; the explicit fields below still drive the checked bindings.
  [key: string]: KnobValue;
  size: ChartSize;
  animation: CandlestickChartAnimation;
  animationDuration: number;
  height: number;
  hollow: boolean;
  showVolume: boolean;
  showGrid: boolean;
  xLabelOrientation: ChartLabelOrientation;
  visibleXSpan: number;
}

const SLUG = 'candlestick-chart';

// Two weeks of trading, as [open, high, low, close, volume]
const SEED_PRICES: [number, number, number, number, number][] = [
  [142.1, 144.8, 141.2, 144.2, 3_840_000],
  [144.2, 145.6, 142.9, 143.1, 2_910_000],
  [143.1, 143.9, 139.8, 140.4, 5_260_000],
  [140.4, 142.7, 140.1, 142.3, 3_120_000],
  [142.3, 146.2, 142.0, 145.9, 4_480_000],
  [145.9, 147.4, 144.6, 146.8, 3_370_000],
  [146.8, 148.1, 145.2, 145.5, 2_650_000],
  [145.5, 146.0, 142.4, 143.0, 4_090_000],
  [143.0, 145.1, 142.6, 144.7, 2_980_000],
  [144.7, 149.3, 144.5, 148.9, 6_120_000],
];
const SEED_BUY_PRICE = 143.5;

@Component({
  selector: 'web-candlestick-chart-demo-page',
  templateUrl: './candlestick-chart-demo-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CandlestickChartComponent,
    UiComponentDemoLayoutComponent,
    DemoChartSaveComponent,
    ComponentPlaygroundComponent,
    DemoGridEditorComponent,
  ],
})
export class CandlestickChartDemoPageComponent {
  private readonly i18n = inject(WebI18nService);
  protected readonly messages = this.i18n.messages;
  protected readonly slug = SLUG;
  protected readonly knobs = buildKnobs(PLAYGROUND_KNOBS[SLUG], UI_API[SLUG]);
  protected readonly state = signal<CandlestickChartKnobState>(
    initialKnobState(this.knobs, PLAYGROUND_KNOBS[SLUG]) as CandlestickChartKnobState,
  );

  protected readonly extraAttributes = [
    '[data]="data"',
    '[referenceLines]="referenceLines"',
  ];

  protected readonly candles = new DemoGrid({
    seed: () => {
      const m = this.messages().ui.component.demos.candlestickChart;
      return {
        columns: [m.open, m.high, m.low, m.close, m.volume].map(label => ({ label })),
        rows: SEED_PRICES.map((values, index) => ({
          label: this.dayLabel(index),
          cells: values.map(String),
        })),
      };
    },
    newColumn: () => ({ label: '' }),
    // A new candle opens where the last one closed
    newRow: rows => {
      const last = rows.at(-1);
      const open = cellNumber(last?.cells[3]) ?? 100;
      return {
        label: this.dayLabel(rows.length),
        cells: [open, open + 2, open - 1, open + 1]
          .map(String)
          .concat(last?.cells[4] ?? ''),
      };
    },
  });

  protected readonly lines = new DemoGrid({
    seed: () => {
      const m = this.messages().ui.component.demos.candlestickChart;
      return {
        columns: [{ label: m.price }],
        rows: [{ label: m.buyPrice, cells: [String(SEED_BUY_PRICE)] }],
      };
    },
    newColumn: () => ({ label: '' }),
    newRow: rows => ({
      label: '',
      cells: rows.at(-1)?.cells ?? [String(SEED_BUY_PRICE)],
    }),
  });

  // A blank price leaves a gap for its candle, and a blank volume leaves out its bar
  protected readonly data = computed<CandlestickChartCandle[]>(() =>
    this.candles.rows().map(({ label, cells }) => {
      const [open, high, low, close] = cells.map(cell => cellNumber(cell) ?? NaN);
      return { label, open, high, low, close, volume: cellNumber(cells[4]) };
    }),
  );

  protected readonly referenceLines = computed<ChartReferenceLine[]>(() =>
    this.lines.rows().flatMap(({ label, cells }) => {
      const value = cellNumber(cells[0]);
      return value === null ? [] : [{ label, value }];
    }),
  );

  protected readonly dataSnippet = computed(() =>
    [
      dataMember('data', this.data()),
      dataMember('referenceLines', this.referenceLines()),
    ].join('\n'),
  );

  protected onKnob({ name, value }: KnobChange): void {
    this.state.update(
      current => ({ ...current, [name]: value }) as CandlestickChartKnobState,
    );
  }

  protected reset(): void {
    this.state.set(
      initialKnobState(this.knobs, PLAYGROUND_KNOBS[SLUG]) as CandlestickChartKnobState,
    );
    this.candles.reset();
    this.lines.reset();
  }

  // Weekdays on from Monday 2 March 2026, skipping the weekends markets close for
  private dayLabel(index: number): string {
    const day = 2 + Math.floor(index / 5) * 7 + (index % 5);
    return new Date(2026, 2, day).toLocaleDateString(this.i18n.locale(), {
      month: 'short',
      day: 'numeric',
    });
  }
}
