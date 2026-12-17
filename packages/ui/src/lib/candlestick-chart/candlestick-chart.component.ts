import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  computed,
  inject,
  input,
  linkedSignal,
  output,
  signal,
} from '@angular/core';

import {
  CHART_LABEL_ANGLES,
  type ChartLabelOrientation,
  type ChartReferenceLine,
  type ChartSize,
  clamp,
  estimateTextWidth,
  injectChartFormatter,
  injectChartViewport,
  labelBand,
  labelLine,
  labelRoom,
  niceScale,
  plottableReferenceLines,
  tickLength,
} from '../chart/chart';
import { formatGroupedNumber } from '../i18n/format-number';
import { EagamiI18nService } from '../i18n/i18n.service';
import { TooltipDirective } from '../tooltip/tooltip.directive';

/** One period of an `<ea-candlestick-chart>`: its label, its four prices, and its volume. */
export interface CandlestickChartCandle {
  /** Name of the period, such as a date, shown on the axis, tooltip, and data table. */
  label: string;
  open: number;
  high: number;
  low: number;
  close: number;
  /**
   * Amount traded over the period, drawn as a bar in the volume pane beneath the
   * candles. A missing, negative, or non-finite volume draws no bar.
   */
  volume?: number | null;
}

/** Payload describing a single candle of a candlestick chart. */
export interface CandlestickChartCandleEvent {
  index: number;
  label: string;
  open: number;
  high: number;
  low: number;
  close: number;
  /** Amount traded over the period, or `null` for a candle without one. */
  volume: number | null;
}

/**
 * The stretch a windowed candlestick chart currently shows, measured in candles:
 * the candle at index `i` spans `i` to `i + 1`, so `{ start: 10, end: 40 }` shows
 * the 11th candle through the 40th. Either end falls part way across a candle
 * while the window pans.
 */
export interface CandlestickChartVisibleRange {
  start: number;
  end: number;
}

/**
 * Entrance animation, replayed whenever the data changes. `grow` draws every
 * candle out of its opening price together, `cascade` does so one candle after
 * another, and `fade` fades the candles in.
 */
export type CandlestickChartAnimation = 'grow' | 'cascade' | 'fade' | 'none';

interface Prices {
  open: number;
  high: number;
  low: number;
  close: number;
}

interface PriceRange {
  lo: number;
  hi: number;
}

interface CandleDomain {
  /** Number of candles, the full width of the scale. */
  count: number;
  /** Positions at the plot's left and right edges, in candles. */
  start: number;
  end: number;
  /** Width of the visible window, set only when the candles outgrow it. */
  span: number | null;
}

interface PlotCandle {
  index: number;
  rising: boolean;
  hollow: boolean;
  wick: string;
  body: { x: number; y: number; width: number; height: number };
  /** Height of the opening price, which the entrance grows the candle out of. */
  origin: number;
  delay: number;
}

type VolumeTone = 'rising' | 'falling' | 'neutral';

interface VolumeBar {
  index: number;
  /** The direction of the period's candle, or `neutral` where it has none. */
  tone: VolumeTone;
  x: number;
  y: number;
  width: number;
  height: number;
  delay: number;
}

const MAX_BODY_RATIO = 0.7;
const MIN_OUTLINED_PX = 3;

/** Share of the plot's height, below the gap between them, given to the volume pane. */
const VOLUME_SHARE = 0.25;

/** Widest share of the chart the reference labels may take beside the plot. */
const REFERENCE_LABEL_SHARE = 0.25;

/** Fewest candles a window narrows to. */
const MIN_SPAN = 2;

/** Pointer travel in px before a press becomes a pan rather than a tap. */
const DRAG_THRESHOLD = 4;

/** Height in px of one line of a wheel event measured in lines. */
const WHEEL_LINE_PX = 16;

// How strongly a pinch or Ctrl + wheel scales a window, per pixel of wheel delta
const ZOOM_RATE = 0.01;

// Lowest low and highest high of the candles `shown` keeps, or `null` when it keeps none
function priceRange(
  prices: (Prices | null)[],
  shown: (index: number) => boolean,
): PriceRange | null {
  let lo = Infinity;
  let hi = -Infinity;
  prices.forEach((candle, index) => {
    if (candle && shown(index)) {
      lo = Math.min(lo, candle.low);
      hi = Math.max(hi, candle.high);
    }
  });
  return isFinite(lo) ? { lo, hi } : null;
}

// The price axis, rounded out to whole steps, or on a window fitted to the candles in
// view with a floor that glides as it pans and a top rounded up to the next tick
function priceScale(
  lo: number,
  hi: number,
  height: number,
  axisPx: number,
  windowed: boolean,
): { min: number; max: number; ticks: number[] } {
  const maxTicks = Math.max(2, Math.floor(height / (axisPx * 3)));
  if (windowed && isFinite(lo) && isFinite(hi)) {
    const spread = hi - lo || Math.abs(hi) || 1;
    const pad = (axisPx * spread) / Math.max(1, height - 2 * axisPx);
    const min = lo >= 0 ? Math.max(0, lo - pad) : lo - pad;
    const { ticks } = niceScale(min, hi + pad, maxTicks);
    const max = ticks[ticks.length - 1];
    return { min, max, ticks: ticks.filter(t => t >= min && t <= max) };
  }
  const scale = niceScale(lo, hi, maxTicks);
  const step = scale.ticks[1] - scale.ticks[0];
  const ticks = [...scale.ticks];
  let { min, max } = scale;
  // A price on or just inside a bound extends the axis one step past it, so the
  // highest high and lowest low never touch the plot's edges
  const px = (value: number) => (value / (max - min || 1)) * height;
  if (isFinite(lo) && px(lo - min) < axisPx) {
    min = Number((min - step).toPrecision(12));
    ticks.unshift(min);
  }
  if (isFinite(hi) && px(max - hi) < axisPx) {
    max = Number((max + step).toPrecision(12));
    ticks.push(max);
  }
  return { min, max, ticks: ticks.filter(t => t >= min && t <= max) };
}

let nextId = 0;

/**
 * Shows how a price moved over a run of periods, one candle per period: a wick
 * from its low to its high, and a body from its open to its close. Rising
 * candles take the positive tone and falling ones the negative, and rising ones
 * are drawn hollow by default so the direction never rests on color alone.
 * Periods that carry a volume add a pane of volume bars beneath the candles,
 * with an axis of its own, and a title over each pane says what it measures. A `visibleXSpan` window makes a long run of candles
 * pannable. Hovering or arrowing through the chart reveals each period's prices
 * in a tooltip, and a visually hidden table carries the full data for screen
 * readers.
 */
@Component({
  selector: 'ea-candlestick-chart',
  imports: [TooltipDirective],
  templateUrl: './candlestick-chart.component.html',
  styleUrl: './candlestick-chart.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[attr.aria-label]': 'null',
    '[attr.aria-labelledby]': 'null',
  },
  encapsulation: ViewEncapsulation.None,
})
export class CandlestickChartComponent {
  protected readonly i18n = inject(EagamiI18nService);

  /**
   * The candles to draw, oldest first. A candle missing a finite price leaves a
   * gap, and a high or low that the open or close passes is widened to take it in.
   */
  readonly data = input<CandlestickChartCandle[]>([]);
  /**
   * Number of candles shown at once. When there are more, the chart opens on the
   * latest ones and pans by trackpad, Shift + wheel, drag, or the arrow keys, and a
   * trackpad pinch or Ctrl + wheel widens or narrows the window, fitting the price
   * and volume axes to the candles in view. `null` shows every candle.
   */
  readonly visibleXSpan = input<number | null>(null);
  /**
   * Draws rising candles as outlines and falling ones solid, so the direction
   * reads without color. A candle that closes at its open counts as rising.
   */
  readonly hollow = input<boolean>(true);
  /** Any CSS color for rising candles; defaults to the success color. */
  readonly risingColor = input<string | undefined>(undefined);
  /** Any CSS color for falling candles; defaults to the error color. */
  readonly fallingColor = input<string | undefined>(undefined);
  /** Draws gridlines at each price-axis and volume-axis tick. */
  readonly showGrid = input<boolean>(true);
  /**
   * Draws the volume pane beneath the candles whenever a candle carries a volume.
   * The volume stays in the tooltip and data table either way.
   */
  readonly showVolume = input<boolean>(true);
  /** How the period labels are set; `auto` turns them as they run out of room. */
  readonly xLabelOrientation = input<ChartLabelOrientation>('horizontal');
  /**
   * Dashed rules across the plot at set prices, such as a purchase price or a
   * moving average. The price axis widens to take them in.
   */
  readonly referenceLines = input<readonly ChartReferenceLine[]>([]);
  /** Height of the plot in pixels; the width fills the container. */
  readonly height = input<number>(240);
  /** Visual size; scales the axis and tooltip text and the candle width cap. */
  readonly size = input<ChartSize>('md');
  /** Entrance animation, replayed whenever the data changes. */
  readonly animation = input<CandlestickChartAnimation>('grow');
  /** Length of the entrance animation in milliseconds. */
  readonly animationDuration = input<number>(600);
  /** Formats prices on the axis, tooltip, and data table; locale-grouped by default. */
  readonly formatValue = input<((value: number) => string) | null>(null);
  /**
   * Formats volumes on the volume axis, tooltip, and data table; a short locale
   * form such as 1.2M by default.
   */
  readonly formatVolume = input<((value: number) => string) | null>(null);
  /** Accessible name for the chart; defaults to a localized "Candlestick chart". */
  readonly ariaLabel = input<string | undefined>(undefined, { alias: 'aria-label' });
  /** Space-separated ids of the elements whose text names the chart, such as a heading; wins over `ariaLabel`. */
  readonly ariaLabelledby = input<string | undefined>(undefined, {
    alias: 'aria-labelledby',
  });

  /** Fires when a candle is clicked, or chosen with Enter or Space. */
  readonly candleClick = output<CandlestickChartCandleEvent>();
  /** Fires when the highlighted candle changes by pointer or keyboard, with `null` once cleared. */
  readonly activeCandleChange = output<CandlestickChartCandleEvent | null>();
  /** Fires with the newly visible range of candles whenever a windowed chart pans or zooms. */
  readonly visibleRangeChange = output<CandlestickChartVisibleRange>();

  private readonly viewport = injectChartViewport(this.size);
  private readonly format = injectChartFormatter(this.formatValue);
  protected readonly active = signal<number | null>(null);
  protected readonly clipId = `ea-candlestick-chart-clip-${nextId++}`;

  // The right edge of a panned window; `null` pins it to the latest candle, and new data re-pins it
  private readonly panEnd = linkedSignal<number | null>(() => {
    this.data();
    this.visibleXSpan();
    return null;
  });
  // Width of a windowed view, which a pinch widens or narrows from `visibleXSpan`
  private readonly zoomSpan = linkedSignal<number | null>(() => this.visibleXSpan());
  private gestureSpan: number | null = null;
  protected readonly panning = signal(false);
  private drag: { pointerId: number; x: number; end: number; moved: boolean } | null =
    null;
  private suppressClick = false;

  private readonly formatVolumeValue = computed(() => {
    const custom = this.formatVolume();
    if (custom) {
      return custom;
    }
    const locale = this.i18n.locale();
    const format = this.i18n.messages().numberFormat;
    return (value: number) =>
      formatGroupedNumber(value, locale, format, {
        notation: 'compact',
        maximumFractionDigits: 1,
      });
  });

  protected readonly label = computed(
    () => this.ariaLabel() || this.i18n.messages().chart.candlestickChart,
  );

  // Each candle's prices, with its high and low widened past any open or close
  // beyond them, or `null` where a price is missing
  protected readonly prices = computed<(Prices | null)[]>(() =>
    this.data().map(({ open, high, low, close }) =>
      [open, high, low, close].every(value => value != null && isFinite(value))
        ? {
            open,
            close,
            high: Math.max(high, open, close),
            low: Math.min(low, open, close),
          }
        : null,
    ),
  );

  protected readonly hasData = computed(() => this.prices().some(p => p !== null));

  // Each period's volume, or `null` where it has none that can be drawn
  protected readonly volumes = computed<(number | null)[]>(() =>
    this.data().map(({ volume }) =>
      volume != null && isFinite(volume) && volume >= 0 ? volume : null,
    ),
  );

  protected readonly hasVolume = computed(() => this.volumes().some(v => v !== null));

  protected readonly references = computed(() =>
    plottableReferenceLines(this.referenceLines()),
  );

  // The candles in view, where the candle at index `i` spans `i` to `i + 1`
  private readonly domain = computed<CandleDomain>(() => {
    const count = Math.max(1, this.data().length);
    const span = this.zoomSpan();
    if (span == null || !(span > 0) || count <= span) {
      return { count, start: 0, end: count, span: null };
    }
    const end = clamp(this.panEnd() ?? count, span, count);
    return { count, start: end - span, end, span };
  });

  // A fresh object whenever the data or animation changes re-creates the plot,
  // which is what replays its entrance animation
  protected readonly renderPass = computed(() => {
    this.data();
    this.hollow();
    this.showVolume();
    this.animation();
    this.animationDuration();
    return [{}];
  });

  protected readonly hostClasses = computed(() => ({
    [`ea-candlestick-chart--${this.size()}`]: true,
    [`ea-candlestick-chart--animate-${this.animation()}`]: true,
    'ea-candlestick-chart--pannable': this.domain().span != null,
    'ea-candlestick-chart--panning': this.panning(),
  }));

  protected readonly layout = computed(() => {
    const prices = this.prices();
    const domain = this.domain();
    const { count } = domain;
    const windowed = domain.span != null;
    const width = this.viewport.width();
    const height = this.height();
    const fontPx = this.viewport.fontSize();
    const axisPx = fontPx * 0.75;
    const format = this.format();
    const formatVolume = this.formatVolumeValue();
    const hollow = this.hollow();
    const volumes = this.volumes();
    const showsVolume = this.showVolume() && this.hasVolume();

    // Every candle with any part in view
    const first = Math.floor(domain.start);
    const last = Math.ceil(domain.end) - 1;
    const inView = (index: number) => index >= first && index <= last;

    // The axes fit the candles in view, and a window with none in view keeps the
    // scale of every candle
    const references = this.references();
    const withReferences = (range: PriceRange | null): PriceRange => ({
      lo: Math.min(range?.lo ?? Infinity, ...references.map(line => line.value)),
      hi: Math.max(range?.hi ?? -Infinity, ...references.map(line => line.value)),
    });
    const wholePrices = priceRange(prices, () => true);
    const whole = withReferences(wholePrices);
    const { lo, hi } = windowed
      ? withReferences(priceRange(prices, inView) ?? wholePrices)
      : whole;
    const peakVolume = (shown: (index: number) => boolean) =>
      volumes.reduce<number | null>(
        (peak, volume, index) =>
          volume === null || !shown(index) ? peak : Math.max(peak ?? 0, volume),
        null,
      );
    const wholeVolume = peakVolume(() => true) ?? 0;
    const topVolume = (windowed ? peakVolume(inView) : null) ?? wholeVolume;

    const labelTexts = Array.from(
      { length: count },
      (_, i) => this.data()[i]?.label ?? '',
    );
    const tickWidths = (texts: string[]) => texts.map(t => estimateTextWidth(t, axisPx));
    // A window sizes its gutter for the whole range's ticks too, so the plot holds
    // still as it pans
    const widestTick = Math.max(
      0,
      ...tickWidths(niceScale(whole.lo, whole.hi).ticks.map(format)),
      ...(windowed ? tickWidths(niceScale(lo, hi).ticks.map(format)) : []),
      ...(showsVolume
        ? tickWidths(niceScale(0, wholeVolume).ticks.map(formatVolume))
        : []),
      ...(showsVolume && windowed
        ? tickWidths(niceScale(0, topVolume).ticks.map(formatVolume))
        : []),
    );
    const left = widestTick + axisPx;
    // Reference labels sit beside the plot, clear of the candles, unless one is so long
    // that it would squeeze them
    const widestReference = Math.max(
      0,
      ...references.map(line => estimateTextWidth(line.label ?? '', axisPx)),
    );
    const labelsBeside =
      widestReference > 0 && widestReference <= width * REFERENCE_LABEL_SHARE;
    const right = labelsBeside ? widestReference + axisPx : axisPx / 2;
    // With two panes to tell apart, each is headed by a row holding its title
    const titleRow = showsVolume ? axisPx * 1.5 : 0;
    const top = axisPx + titleRow;
    const plotWidth = Math.max(1, width - left - right);
    const band = plotWidth / (domain.end - domain.start);
    const at = (index: number) => left + (index + 0.5 - domain.start) * band;
    const orientation = this.xLabelOrientation();
    // Auto turns the labels only once level ones would no longer fit their bands
    const angle =
      orientation === 'auto'
        ? ([0, 45, 90].find(a =>
            labelTexts.every(t => labelRoom(t, a, axisPx) <= band),
          ) ?? 90)
        : CHART_LABEL_ANGLES[orientation];
    const bottom = labelBand(
      Math.max(0, ...labelTexts.map(t => estimateTextWidth(t, axisPx))),
      angle,
      axisPx,
      height,
    );
    const plotHeight = Math.max(1, height - top - bottom);
    const axisY = top + plotHeight;

    // The volume pane takes the foot of the plot, below a gap that holds its title
    const gap = showsVolume ? axisPx * 1.5 + titleRow : 0;
    const volumeHeight = showsVolume
      ? Math.max(1, Math.round((plotHeight - gap) * VOLUME_SHARE))
      : 0;
    const priceHeight = Math.max(1, plotHeight - gap - volumeHeight);
    const volumeScale = niceScale(
      0,
      topVolume,
      Math.max(1, Math.floor(volumeHeight / (axisPx * 2.5))),
    );
    const volumePos = (value: number) =>
      axisY - (clamp(value, 0, volumeScale.max) / (volumeScale.max || 1)) * volumeHeight;
    const volumeTicks = showsVolume
      ? volumeScale.ticks
          .filter(value => value <= volumeScale.max)
          .map(value => ({
            value,
            text: formatVolume(value),
            pos: volumePos(value),
          }))
      : [];

    const { min, max, ticks } = priceScale(lo, hi, priceHeight, axisPx, windowed);
    const valuePos = (value: number) =>
      top + (1 - (clamp(value, min, max) - min) / (max - min || 1)) * priceHeight;

    const bodyWidth = Math.max(1, Math.min(band * MAX_BODY_RATIO, fontPx * 1.25));
    const duration = this.animationDuration();
    // The cascade runs across the candles in view, from the first of them
    const inViewCount = last - first + 1;
    const cascadeStep = inViewCount > 1 ? (duration * 0.5) / (inViewCount - 1) : 0;
    const delay = (index: number) => Math.max(0, index - first) * cascadeStep;
    const candles: PlotCandle[] = [];
    prices.forEach((candle, index) => {
      if (!candle) {
        return;
      }
      const center = at(index);
      const rising = candle.close >= candle.open;
      const openY = valuePos(candle.open);
      const closeY = valuePos(candle.close);
      // A candle that closes at its open still shows a hairline body
      const bodyTop = Math.min(openY, closeY);
      const bodyHeight = Math.max(1, Math.abs(openY - closeY));
      const highY = valuePos(candle.high);
      const lowY = valuePos(candle.low);
      // A body too thin or too short to leave room inside its outline is drawn solid,
      // since an outline would leave nothing of it to see
      const outlined =
        hollow && rising && bodyWidth >= MIN_OUTLINED_PX && bodyHeight >= MIN_OUTLINED_PX;
      // An outlined body is inset by half its stroke, which then lines up with a
      // solid body's edges, and the wick stops at it rather than crossing it
      const inset = outlined ? 0.5 : 0;
      candles.push({
        index,
        rising,
        hollow: outlined,
        wick: outlined
          ? `M${center},${highY}V${bodyTop}M${center},${bodyTop + bodyHeight}V${lowY}`
          : `M${center},${highY}V${lowY}`,
        body: {
          x: center - bodyWidth / 2 + inset,
          y: bodyTop + inset,
          width: Math.max(0, bodyWidth - 2 * inset),
          height: Math.max(0, bodyHeight - 2 * inset),
        },
        origin: openY,
        delay: delay(index),
      });
    });

    const volumeBars: VolumeBar[] = [];
    if (showsVolume) {
      volumes.forEach((volume, index) => {
        if (volume === null) {
          return;
        }
        const candle = prices[index];
        const y = volumePos(volume);
        volumeBars.push({
          index,
          tone: !candle ? 'neutral' : candle.close >= candle.open ? 'rising' : 'falling',
          x: at(index) - bodyWidth / 2,
          y,
          width: bodyWidth,
          height: axisY - y,
          delay: delay(index),
        });
      });
    }

    // The lowest a label beside the plot may start without touching the one above it
    let clearY = -Infinity;
    const referenceLines = references
      .map((line, key) => ({ ...line, key, pos: valuePos(line.value) }))
      .filter(line => line.value >= min && line.value <= max)
      .sort((a, b) => a.pos - b.pos)
      .map(line => {
        if (labelsBeside) {
          const labelY = Math.max(line.pos, clearY);
          clearY = line.label ? labelY + axisPx * 1.2 : clearY;
          return { ...line, labelX: left + plotWidth + axisPx / 2, labelY };
        }
        // Above the line, unless that would run it off the top of the plot
        const above = line.pos - axisPx * 1.4 >= top;
        return {
          ...line,
          labelX: left + plotWidth,
          labelY: above ? line.pos - axisPx * 0.4 - 2 : line.pos + axisPx * 1.2,
        };
      });

    const widestRoom = Math.max(0, ...labelTexts.map(t => labelRoom(t, angle, axisPx)));
    const labelStep = Math.max(1, Math.ceil(widestRoom / band));
    const periods = labelTexts
      .map((text, index) => ({ text, index, pos: at(index) }))
      .filter(
        period =>
          period.index % labelStep === 0 &&
          period.index + 0.5 >= domain.start &&
          period.index + 0.5 <= domain.end,
      )
      .map(period => {
        // A level label at a window's edge is nudged inward rather than cut off
        const half = estimateTextWidth(period.text, axisPx) / 2;
        return {
          ...period,
          textX: windowed && !angle ? clamp(period.pos, half, width - half) : period.pos,
        };
      });

    return {
      width,
      height,
      top,
      left,
      plotWidth,
      plotHeight,
      band,
      axisPx,
      axisY,
      windowed,
      ticks: ticks.map(value => ({ value, text: format(value), pos: valuePos(value) })),
      showsVolume,
      priceBottom: top + priceHeight,
      priceTitleY: top - axisPx * 0.75,
      volumeTitleY: axisY - volumeHeight - axisPx * 0.75,
      labelsBeside,
      volumeTicks,
      volumeBars,
      periods,
      candles,
      referenceLines,
      at,
      valuePos,
      tickEndY: axisY + tickLength(axisPx),
      labelAngle: angle,
      labelY: labelLine(axisY, angle, axisPx),
    };
  });

  protected readonly crosshair = computed(() => {
    const index = this.active();
    if (index === null) {
      return null;
    }
    return this.layout().at(index);
  });

  protected readonly tooltip = computed(() => {
    const index = this.active();
    const candle = index === null ? null : this.prices()[index];
    if (index === null || !candle) {
      return null;
    }
    const layout = this.layout();
    const messages = this.i18n.messages().chart;
    const format = this.format();
    const volume = this.volumes()[index];
    return {
      x: layout.at(index),
      y: layout.valuePos(candle.high),
      title: this.data()[index]?.label ?? '',
      rows: [
        { name: messages.open, value: format(candle.open) },
        { name: messages.high, value: format(candle.high) },
        { name: messages.low, value: format(candle.low) },
        { name: messages.close, value: format(candle.close) },
        ...(volume === null
          ? []
          : [{ name: messages.volume, value: this.formatVolumeValue()(volume) }]),
      ],
      key: index,
    };
  });

  // One anchor per highlighted candle, so each new candle opens a fresh bubble beside it
  protected readonly tooltips = computed(() => {
    const tip = this.tooltip();
    return tip ? [tip] : [];
  });

  protected readonly announcement = computed(() => {
    const event = this.eventFor(this.active());
    if (!event) {
      return '';
    }
    const format = this.format();
    const messages = this.i18n.messages().chart;
    const candle = messages.candle(
      event.label,
      format(event.open),
      format(event.high),
      format(event.low),
      format(event.close),
    );
    return event.volume === null
      ? candle
      : messages.candleVolume(candle, this.formatVolumeValue()(event.volume));
  });

  protected referenceText(line: ChartReferenceLine): string {
    return this.i18n
      .messages()
      .chart.referenceLine(line.label ?? '', this.tableValue(line.value));
  }

  protected tableValue(value: number | null | undefined): string {
    return value == null || !isFinite(value) ? '–' : this.format()(value);
  }

  protected tableVolume(index: number): string {
    const volume = this.volumes()[index];
    return volume === null ? '–' : this.formatVolumeValue()(volume);
  }

  protected onPointerDown(event: PointerEvent): void {
    this.suppressClick = false;
    const domain = this.domain();
    if (domain.span != null && event.button === 0) {
      this.drag = {
        pointerId: event.pointerId,
        x: event.clientX,
        end: domain.end,
        moved: false,
      };
    }
    this.onPointerMove(event);
  }

  protected onPointerMove(event: PointerEvent): void {
    // A press released outside the chart never reported its pointerup
    if (this.drag && event.buttons === 0) {
      this.endDrag();
    }
    const drag = this.drag;
    if (drag && drag.pointerId === event.pointerId) {
      const dx = event.clientX - drag.x;
      if (drag.moved || Math.abs(dx) >= DRAG_THRESHOLD) {
        if (!drag.moved) {
          drag.moved = true;
          this.panning.set(true);
          this.setActive(null);
          (event.currentTarget as Element).setPointerCapture?.(event.pointerId);
        }
        this.panTo(drag.end - dx * this.unitsPerPx());
        return;
      }
    }
    const target = event.currentTarget as SVGSVGElement;
    this.setActive(this.indexAt(event.clientX - target.getBoundingClientRect().left));
  }

  protected onPointerUp(event: PointerEvent): void {
    if (this.drag?.pointerId === event.pointerId) {
      this.suppressClick = this.drag.moved;
      this.endDrag();
    }
  }

  // The browser took the press over, most often to scroll the page
  protected onPointerCancel(event: PointerEvent): void {
    if (this.drag?.pointerId === event.pointerId) {
      this.endDrag();
    }
    this.setActive(null);
  }

  protected onPointerLeave(): void {
    if (!this.drag?.moved) {
      this.setActive(null);
    }
  }

  // Trackpads report horizontal swipes as deltaX; a mouse wheel pans only with Shift
  protected onWheel(event: WheelEvent): void {
    // Chromium and Firefox report a trackpad pinch as a wheel with Ctrl held
    if (event.ctrlKey && event.deltaY && this.visibleXSpan() != null) {
      event.preventDefault();
      const { start, end } = this.domain();
      this.zoomTo((end - start) * Math.exp(event.deltaY * ZOOM_RATE), {
        clientX: event.clientX,
        currentTarget: event.currentTarget,
      });
      return;
    }
    const domain = this.domain();
    if (domain.span == null) {
      return;
    }
    const horizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY);
    const delta = horizontal ? event.deltaX : event.shiftKey ? event.deltaY : 0;
    if (!delta) {
      return;
    }
    event.preventDefault();
    const unit =
      event.deltaMode === WheelEvent.DOM_DELTA_LINE
        ? WHEEL_LINE_PX
        : event.deltaMode === WheelEvent.DOM_DELTA_PAGE
          ? this.layout().plotWidth
          : 1;
    this.setActive(null);
    this.panTo(domain.end + delta * unit * this.unitsPerPx());
  }

  // Safari reports a trackpad pinch as gesture events, scaled from where the pinch began
  protected onGestureStart(event: Event): void {
    if (this.visibleXSpan() == null) {
      return;
    }
    event.preventDefault();
    const { start, end } = this.domain();
    this.gestureSpan = end - start;
  }

  protected onGestureChange(event: Event): void {
    if (this.gestureSpan == null || !('scale' in event) || !('clientX' in event)) {
      return;
    }
    const { scale, clientX } = event;
    if (typeof scale !== 'number' || typeof clientX !== 'number' || !(scale > 0)) {
      return;
    }
    event.preventDefault();
    this.zoomTo(this.gestureSpan / scale, {
      clientX,
      currentTarget: event.currentTarget,
    });
  }

  protected onGestureEnd(): void {
    this.gestureSpan = null;
  }

  protected onClick(): void {
    if (this.suppressClick) {
      this.suppressClick = false;
      return;
    }
    const event = this.eventFor(this.active());
    if (event) {
      this.candleClick.emit(event);
    }
  }

  protected onFocus(): void {
    if (this.active() === null) {
      this.highlight(this.firstShown());
    }
  }

  protected onBlur(): void {
    this.setActive(null);
  }

  protected onKeydown(event: KeyboardEvent): void {
    const active = this.active();
    // The first arrow press lands on the first candle in view rather than stepping past it
    if (active === null && event.key.startsWith('Arrow')) {
      event.preventDefault();
      this.highlight(this.firstShown());
      return;
    }
    if (active === null && event.key !== 'Home' && event.key !== 'End') {
      return;
    }
    const last = this.prices().length - 1;
    let next: number | null = active;
    switch (event.key) {
      case 'ArrowRight':
        next = this.firstFrom((active ?? -1) + 1, 1) ?? active;
        break;
      case 'ArrowLeft':
        next = this.firstFrom((active ?? last + 1) - 1, -1) ?? active;
        break;
      case 'Home':
        next = this.firstFrom(0, 1);
        break;
      case 'End':
        next = this.firstFrom(last, -1);
        break;
      case 'Enter':
      case ' ':
        this.onClick();
        break;
      case 'Escape':
        next = null;
        break;
      default:
        return;
    }
    event.preventDefault();
    this.highlight(next);
  }

  // Rescales the window to `span` candles, keeping the spot under the pointer in place
  private zoomTo(
    span: number,
    { clientX, currentTarget }: { clientX: number; currentTarget: EventTarget | null },
  ): void {
    const domain = this.domain();
    if (domain.count < MIN_SPAN || !(currentTarget instanceof Element)) {
      return;
    }
    const next = clamp(span, MIN_SPAN, domain.count);
    const { left, plotWidth } = this.layout();
    const offset = clientX - currentTarget.getBoundingClientRect().left - left;
    const ratio = clamp(offset / plotWidth, 0, 1);
    const anchor = domain.start + ratio * (domain.end - domain.start);
    const end = clamp(anchor + (1 - ratio) * next, next, domain.count);
    this.setActive(null);
    this.zoomSpan.set(next);
    this.panEnd.set(end);
    this.visibleRangeChange.emit({ start: end - next, end });
  }

  private unitsPerPx(): number {
    return (this.domain().span ?? 0) / Math.max(1, this.layout().plotWidth);
  }

  private panTo(end: number): void {
    const domain = this.domain();
    if (domain.span == null) {
      return;
    }
    const next = clamp(end, domain.span, domain.count);
    if (next === domain.end) {
      return;
    }
    this.panEnd.set(next);
    this.visibleRangeChange.emit({ start: next - domain.span, end: next });
  }

  private endDrag(): void {
    this.drag = null;
    this.panning.set(false);
  }

  // Pans a window just far enough to bring the whole candle at `index` into view
  private reveal(index: number): void {
    const domain = this.domain();
    if (domain.span == null) {
      return;
    }
    if (index < domain.start) {
      this.panTo(index + domain.span);
    } else if (index + 1 > domain.end) {
      this.panTo(index + 1);
    }
  }

  private highlight(index: number | null): void {
    if (index !== null) {
      this.reveal(index);
    }
    this.setActive(index);
  }

  // Candle under a pointer at `px`, among those centered in view, or `null` off the
  // plot or over a gap
  private indexAt(px: number): number | null {
    const { left, plotWidth, band } = this.layout();
    const domain = this.domain();
    if (px < left || px > left + plotWidth) {
      return null;
    }
    const index = clamp(
      Math.floor(domain.start + (px - left) / band),
      Math.ceil(domain.start - 0.5),
      Math.floor(domain.end - 0.5),
    );
    return this.prices()[index] ? index : null;
  }

  // First candle with all four prices from the left edge of the view onward
  private firstShown(): number | null {
    return this.firstFrom(Math.max(0, Math.ceil(this.domain().start - 0.5)), 1);
  }

  // First candle from `index` in `step` direction with all four prices
  private firstFrom(index: number, step: 1 | -1): number | null {
    const prices = this.prices();
    for (let i = index; i >= 0 && i < prices.length; i += step) {
      if (prices[i]) {
        return i;
      }
    }
    return null;
  }

  private eventFor(index: number | null): CandlestickChartCandleEvent | null {
    const candle = index === null ? null : this.prices()[index];
    if (index === null || !candle) {
      return null;
    }
    return {
      index,
      label: this.data()[index]?.label ?? '',
      ...candle,
      volume: this.volumes()[index],
    };
  }

  private setActive(next: number | null): void {
    if (this.active() === next) {
      return;
    }
    this.active.set(next);
    this.activeCandleChange.emit(this.eventFor(next));
  }
}
