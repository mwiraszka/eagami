import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  computed,
  inject,
  input,
} from '@angular/core';

import {
  type ChartSize,
  chartColor,
  clamp,
  injectChartFormatter,
  injectChartViewport,
} from '../chart/chart';
import { ChartExport, type ChartTable } from '../chart/chart-export.directive';
import { EagamiI18nService } from '../i18n/i18n.service';
import { uniqueId } from '../unique-id';

/** One stretch of an `<ea-gauge>`'s scale, such as a quiet, moderate, or loud band. */
export interface GaugeBand {
  /** Where the band starts, on the gauge's scale. */
  from: number;
  /** Where the band ends, on the gauge's scale. */
  to: number;
  /** Name of the band, read out with the value and shown as the default caption. */
  label?: string;
  /** Any CSS color; defaults to the next slot of the `--color-chart-*` palette. */
  color?: string;
}

/**
 * Entrance animation, replayed whenever the animation settings change. `sweep`
 * fills the arc from the minimum up to the value, and `fade` fades the gauge in.
 * Either one also eases the arc to each new value.
 */
export type GaugeAnimation = 'sweep' | 'fade' | 'none';

interface PlotBand {
  index: number;
  path: string;
  color: string;
}

// In multiples of the gauge's width: the arc's thickness, and the band ring's
// thickness and its gap from the arc
const THICKNESS = 0.1;
const BAND_THICKNESS = 0.3;
const BAND_GAP = 0.2;

function polar(cx: number, cy: number, r: number, angle: number): [number, number] {
  return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
}

// The arc runs clockwise over the top, from the left end (`start` 0) to the right (`end` 1)
function arcPath(cx: number, cy: number, r: number, start: number, end: number): string {
  const [x0, y0] = polar(cx, cy, r, Math.PI * (1 + start));
  const [x1, y1] = polar(cx, cy, r, Math.PI * (1 + end));
  return `M${x0},${y0}A${r},${r} 0 0 1 ${x1},${y1}`;
}

/**
 * Shows one value between a minimum and a maximum as a filled semicircular arc,
 * with the formatted value and a caption in the middle. Optional bands mark
 * stretches of the scale, such as quiet, moderate, and loud, in a ring around
 * the arc, and the arc takes the color of the band the value falls in. It is a
 * meter to assistive technology, read out with its value and band.
 */
@Component({
  selector: 'ea-gauge',
  templateUrl: './gauge.component.html',
  styleUrl: './gauge.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[attr.aria-label]': 'null',
    '[attr.aria-labelledby]': 'null',
  },
  encapsulation: ViewEncapsulation.None,
})
export class GaugeComponent extends ChartExport {
  protected readonly i18n = inject(EagamiI18nService);

  /** The value to show; one outside the scale fills the arc to the nearer end. */
  readonly value = input<number>(0);
  /** Start of the scale, at the left end of the arc. */
  readonly min = input<number>(0);
  /** End of the scale, at the right end of the arc. */
  readonly max = input<number>(100);
  /**
   * Stretches of the scale drawn in a ring around the arc. A value on the
   * boundary of two bands falls in the later one.
   */
  readonly bands = input<readonly GaugeBand[]>([]);
  /** Text beneath the value; defaults to the label of the band the value falls in. */
  readonly caption = input<string | undefined>(undefined);
  /**
   * Any CSS color for the arc; defaults to the color of the band the value
   * falls in, or the first chart palette color.
   */
  readonly color = input<string | undefined>(undefined);
  /** Prints the minimum and maximum beneath the ends of the arc. */
  readonly showLimits = input<boolean>(true);
  /** Largest width of the gauge in pixels; it shrinks to fit a narrower container. */
  readonly width = input<number>(240);
  /** Visual size; scales the caption and limit text. */
  readonly size = input<ChartSize>('md');
  /** Entrance animation, replayed whenever the animation settings change. */
  readonly animation = input<GaugeAnimation>('sweep');
  /** Length of the entrance animation, and of the move to a new value, in milliseconds. */
  readonly animationDuration = input<number>(600);
  /** Formats the value and limits, and the values read out; locale-grouped by default. */
  readonly formatValue = input<((value: number) => string) | null>(null);
  /** Accessible name for the gauge; defaults to the caption, then a localized "Gauge". */
  readonly ariaLabel = input<string | undefined>(undefined, { alias: 'aria-label' });
  /** Space-separated ids of the elements whose text names the gauge, such as a heading; wins over `ariaLabel`. */
  readonly ariaLabelledby = input<string | undefined>(undefined, {
    alias: 'aria-labelledby',
  });

  private readonly viewport = injectChartViewport(this.size);
  private readonly format = injectChartFormatter(this.formatValue);
  protected readonly bandsId = uniqueId('ea-gauge-bands');

  protected readonly label = computed(
    () => this.ariaLabel() || this.caption() || this.i18n.messages().chart.gauge,
  );

  protected exportTable(): ChartTable {
    return [[this.i18n.messages().chart.value], [this.value()]];
  }

  // A fresh object whenever the animation changes re-creates the arc, which is
  // what replays its entrance; a new value eases the arc instead
  protected readonly renderPass = computed(() => {
    this.animation();
    this.animationDuration();
    return [{}];
  });

  protected readonly hostClasses = computed(() => ({
    [`ea-gauge--${this.size()}`]: true,
    [`ea-gauge--animate-${this.animation()}`]: true,
  }));

  protected readonly current = computed(() => {
    const value = this.value();
    return isFinite(value) ? clamp(value, this.min(), this.max()) : this.min();
  });

  protected readonly fraction = computed(() => {
    const span = this.max() - this.min();
    return span > 0 ? (this.current() - this.min()) / span : 0;
  });

  private readonly scaledBands = computed(() =>
    this.bands()
      .map((band, index) => ({
        band,
        index,
        from: clamp(band.from, this.min(), this.max()),
        to: clamp(band.to, this.min(), this.max()),
      }))
      .filter(({ from, to }) => isFinite(from) && isFinite(to) && to > from),
  );

  protected readonly activeBand = computed(() => {
    const value = this.current();
    return (
      [...this.scaledBands()]
        .reverse()
        .find(({ from, to }) => value >= from && value <= to) ?? null
    );
  });

  protected readonly fill = computed(() => {
    const active = this.activeBand();
    return (
      this.color() ||
      (active ? chartColor(active.index, active.band.color) : chartColor(0))
    );
  });

  protected readonly captionText = computed(
    () => this.caption() || this.activeBand()?.band.label || '',
  );

  protected readonly layout = computed(() => {
    const width = Math.max(1, Math.min(this.viewport.width(), this.width()));
    const axisPx = this.viewport.fontSize() * 0.75;
    const span = this.max() - this.min();
    const thickness = width * THICKNESS;
    const hasBands = this.scaledBands().length > 0;
    const bandThickness = hasBands ? thickness * BAND_THICKNESS : 0;
    const bandGap = hasBands ? thickness * BAND_GAP : 0;
    const cx = width / 2;
    const cy = width / 2;
    const radius = Math.max(1, cx - bandThickness - bandGap - thickness / 2);
    const bandRadius = cx - bandThickness / 2;
    const at = (value: number) => (span > 0 ? (value - this.min()) / span : 0);
    const bands: PlotBand[] = this.scaledBands().map(({ band, index, from, to }) => ({
      index,
      path: arcPath(cx, cy, bandRadius, at(from), at(to)),
      color: chartColor(index, band.color),
    }));
    const inner = Math.max(1, radius - thickness / 2);
    const room = inner * 1.5;
    const value = this.format()(isFinite(this.value()) ? this.value() : this.min());
    return {
      width,
      height: cy + (this.showLimits() ? axisPx * 1.75 : 0),
      thickness,
      bandThickness,
      track: arcPath(cx, cy, radius, 0, 1),
      bands,
      limits: {
        y: cy + axisPx * 1.25,
        minX: cx - radius,
        maxX: cx + radius,
      },
      center: {
        left: cx - inner,
        width: inner * 2,
        height: cy,
        room,
        value,
        valuePx: Math.min(inner * 0.45, room / Math.max(1, value.length * 0.6)),
      },
    };
  });

  protected readonly minText = computed(() => this.format()(this.min()));
  protected readonly maxText = computed(() => this.format()(this.max()));

  protected readonly valueText = computed(() => {
    const band = this.activeBand()?.band.label ?? '';
    return this.i18n.messages().chart.gaugeValue(this.layout().center.value, band);
  });

  protected readonly bandsSummary = computed(() => {
    const format = this.format();
    const describe = this.i18n.messages().chart.gaugeBand;
    return this.scaledBands()
      .map(({ band, from, to }) => describe(band.label ?? '', format(from), format(to)))
      .join(' ');
  });
}
