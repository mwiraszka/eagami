import {
  ButtonComponent,
  type CandlestickChartAnimation,
  type CandlestickChartCandle,
  CandlestickChartComponent,
  type ChartLabelOrientation,
  type ChartReferenceLine,
  type ChartSize,
  InputComponent,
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
import { type KnobValue, buildKnobs, initialKnobState } from '../_playground/knob';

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

type Price = 'open' | 'high' | 'low' | 'close';

interface DemoCandle {
  id: number;
  label: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number | null;
}

interface DemoReferenceLine {
  id: number;
  label: string;
  value: number;
}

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
// The weekdays of two weeks from Monday 2 March 2026, labelled in the active locale
const SEED_DAYS = [2, 3, 4, 5, 6, 9, 10, 11, 12, 13];
const SEED_BUY_PRICE = 143.5;

@Component({
  selector: 'web-candlestick-chart-demo-page',
  templateUrl: './candlestick-chart-demo-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ButtonComponent,
    CandlestickChartComponent,
    InputComponent,
    PlusIconComponent,
    TooltipDirective,
    TrashIconComponent,
    UiComponentDemoLayoutComponent,
    ComponentPlaygroundComponent,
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

  protected readonly prices: readonly Price[] = ['open', 'high', 'low', 'close'];

  private nextId = 1;
  protected readonly candles = signal<DemoCandle[]>(this.seedCandles());
  protected readonly referenceRows = signal<DemoReferenceLine[]>(
    this.seedReferenceLines(),
  );

  protected readonly data = computed<CandlestickChartCandle[]>(() =>
    this.candles().map(({ label, open, high, low, close, volume }) => ({
      label,
      open,
      high,
      low,
      close,
      volume,
    })),
  );

  protected readonly referenceLines = computed<ChartReferenceLine[]>(() =>
    this.referenceRows().map(({ label, value }) => ({ label, value })),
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
    this.nextId = 1;
    this.candles.set(this.seedCandles());
    this.referenceRows.set(this.seedReferenceLines());
  }

  // Blank or partly typed numbers keep the last valid value until the input reads as one
  protected toNumber(text: string, fallback: number): number {
    const value = Number(text);
    return text.trim() !== '' && Number.isFinite(value) ? value : fallback;
  }

  protected priceName(price: Price): string {
    return this.messages().ui.component.demos.candlestickChart[price];
  }

  protected updateLabel(id: number, label: string): void {
    this.candles.update(candles => candles.map(c => (c.id === id ? { ...c, label } : c)));
  }

  protected updatePrice(id: number, price: Price, text: string): void {
    this.candles.update(candles =>
      candles.map(c =>
        c.id === id ? { ...c, [price]: this.toNumber(text, c[price]) } : c,
      ),
    );
  }

  // A blank volume leaves the period without a bar in the volume pane
  protected updateVolume(id: number, text: string): void {
    this.candles.update(candles =>
      candles.map(c =>
        c.id === id
          ? {
              ...c,
              volume: text.trim() === '' ? null : this.toNumber(text, c.volume ?? 0),
            }
          : c,
      ),
    );
  }

  // A new candle opens where the last one closed
  protected addCandle(): void {
    const last = this.candles().at(-1);
    const open = last?.close ?? 100;
    this.candles.update(candles => [
      ...candles,
      {
        id: this.nextId++,
        label: `${this.messages().ui.component.demos.candlestickChart.period} ${candles.length + 1}`,
        open,
        high: open + 2,
        low: open - 1,
        close: open + 1,
        volume: last?.volume ?? null,
      },
    ]);
  }

  protected removeCandle(id: number): void {
    this.candles.update(candles => candles.filter(c => c.id !== id));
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
      { id: this.nextId++, label: '', value: last?.value ?? SEED_BUY_PRICE },
    ]);
  }

  protected removeReferenceLine(id: number): void {
    this.referenceRows.update(lines => lines.filter(line => line.id !== id));
  }

  private seedReferenceLines(): DemoReferenceLine[] {
    return [
      {
        id: this.nextId++,
        label: this.messages().ui.component.demos.candlestickChart.buyPrice,
        value: SEED_BUY_PRICE,
      },
    ];
  }

  private seedCandles(): DemoCandle[] {
    const day = new Intl.DateTimeFormat(this.i18n.locale(), {
      month: 'short',
      day: 'numeric',
    });
    return SEED_PRICES.map(([open, high, low, close, volume], i) => ({
      id: this.nextId++,
      label: day.format(new Date(2026, 2, SEED_DAYS[i])),
      open,
      high,
      low,
      close,
      volume,
    }));
  }
}
