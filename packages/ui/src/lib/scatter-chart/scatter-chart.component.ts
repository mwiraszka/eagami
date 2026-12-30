import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';

import {
  type ChartReferenceLine,
  type ChartSize,
  chartColor,
  estimateTextWidth,
  injectChartFormatter,
  injectChartViewport,
  labelBand,
  labelLine,
  niceScale,
  plottableReferenceLines,
  tickLength,
} from '../chart/chart';
import { ChartExport, type ChartTable } from '../chart/chart-export.directive';
import { EagamiI18nService } from '../i18n/i18n.service';
import { TooltipDirective } from '../tooltip/tooltip.directive';

/** One point of a scatter chart series. */
export interface ScatterChartPoint {
  x: number;
  y: number;
  /**
   * A third value that sizes the point as a bubble, by area against the largest
   * one. A point without a positive size keeps the plain point size.
   */
  size?: number | null;
  /** Name of the point, such as a trail; titles its tooltip and data table row. */
  label?: string;
}

/** One named, colored set of points plotted by a scatter chart. */
export interface ScatterChartSeries {
  /** Name shown in the legend, tooltip, and data table. */
  name: string;
  /** The points; one missing a finite `x` or `y` is left out of the plot. */
  points: readonly ScatterChartPoint[];
  /** Any CSS color; defaults to the next slot of the `--color-chart-*` palette. */
  color?: string;
}

/** Payload describing a single point of a scatter chart. */
export interface ScatterChartPointEvent {
  seriesIndex: number;
  seriesName: string;
  /** Position of the point within its series' `points`. */
  index: number;
  label: string;
  x: number;
  y: number;
  /** The point's bubble size, or `null` for a plain point. */
  size: number | null;
}

/**
 * Entrance animation, replayed whenever the data changes. `pop` grows each point
 * out of its center in a sweep from left to right, and `fade` fades them in.
 */
export type ScatterChartAnimation = 'pop' | 'fade' | 'none';

interface ActivePoint {
  series: number;
  index: number;
}

interface DataPoint {
  series: number;
  index: number;
  x: number;
  y: number;
  /** Bubble size, or `null` for a plain point. */
  size: number | null;
}

interface PlotPoint extends DataPoint {
  key: string;
  cx: number;
  cy: number;
  r: number;
  delay: number;
}

interface AxisTick {
  value: number;
  text: string;
  pos: number;
}

/** Radius in px of a plain point. */
const POINT_RADIUS = 5;

/** Smallest radius in px a bubble shrinks to, so a tiny size stays visible. */
const MIN_BUBBLE_RADIUS = 3;

/** Distance in px beyond a point's edge that a pointer still picks it up. */
const HIT_SLOP = 8;

/**
 * Plots points on two numeric axes, such as the distance and climb of trails,
 * in one or more colored series. A third value can size each point as a
 * bubble. Hovering, tapping, or arrowing through the chart reveals each point
 * in a tooltip, and a visually hidden table carries the full data for screen
 * readers.
 */
@Component({
  selector: 'ea-scatter-chart',
  imports: [TooltipDirective],
  templateUrl: './scatter-chart.component.html',
  styleUrl: './scatter-chart.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[attr.aria-label]': 'null',
    '[attr.aria-labelledby]': 'null',
  },
  encapsulation: ViewEncapsulation.None,
})
export class ScatterChartComponent extends ChartExport {
  protected readonly i18n = inject(EagamiI18nService);

  /** The series to plot, each with its own color. */
  readonly series = input<readonly ScatterChartSeries[]>([]);
  /** Name of the horizontal axis, such as "Distance"; printed beneath it and read out with each point. */
  readonly xTitle = input<string>('');
  /** Name of the vertical axis, such as "Climb"; printed beside it and read out with each point. */
  readonly yTitle = input<string>('');
  /** Name of the bubble size, such as "Duration"; shown in the tooltip and read out with each point. */
  readonly sizeTitle = input<string>('');
  /** Radius in pixels of the largest bubble; the others scale down by area. */
  readonly maxBubbleRadius = input<number>(24);
  /** Draws gridlines at each tick of both axes. */
  readonly showGrid = input<boolean>(true);
  /** Shows a legend beneath the plot when there is more than one series. */
  readonly showLegend = input<boolean>(true);
  /**
   * Dashed rules across the plot at set `y` values, such as a target climb.
   * The vertical axis widens to take them in.
   */
  readonly referenceLines = input<readonly ChartReferenceLine[]>([]);
  /**
   * Dashed rules up the plot at set `x` values, such as a distance limit. The
   * horizontal axis widens to take them in.
   */
  readonly xReferenceLines = input<readonly ChartReferenceLine[]>([]);
  /** Height of the plot in pixels; the width fills the container. */
  readonly height = input<number>(280);
  /** Visual size; scales the axis, legend, and tooltip text. */
  readonly size = input<ChartSize>('md');
  /** Entrance animation, replayed whenever the data changes. */
  readonly animation = input<ScatterChartAnimation>('pop');
  /** Length of the entrance animation in milliseconds. */
  readonly animationDuration = input<number>(600);
  /** Formats `x` values on the axis, tooltip, and data table; locale-grouped by default. */
  readonly formatX = input<((value: number) => string) | null>(null);
  /** Formats `y` values on the axis, tooltip, and data table; locale-grouped by default. */
  readonly formatY = input<((value: number) => string) | null>(null);
  /** Formats bubble sizes in the tooltip and data table; locale-grouped by default. */
  readonly formatSize = input<((value: number) => string) | null>(null);
  /** Accessible name for the chart; defaults to a localized "Scatter chart". */
  readonly ariaLabel = input<string | undefined>(undefined, { alias: 'aria-label' });
  /** Space-separated ids of the elements whose text names the chart, such as a heading; wins over `ariaLabel`. */
  readonly ariaLabelledby = input<string | undefined>(undefined, {
    alias: 'aria-labelledby',
  });

  /** Fires when a point is clicked, or chosen with Enter or Space. */
  readonly pointClick = output<ScatterChartPointEvent>();
  /** Fires when the highlighted point changes by pointer or keyboard, with `null` once cleared. */
  readonly activePointChange = output<ScatterChartPointEvent | null>();

  private readonly viewport = injectChartViewport(this.size);
  private readonly formatXValue = injectChartFormatter(this.formatX);
  private readonly formatYValue = injectChartFormatter(this.formatY);
  private readonly formatSizeValue = injectChartFormatter(this.formatSize);
  protected readonly active = signal<ActivePoint | null>(null);

  protected readonly label = computed(
    () => this.ariaLabel() || this.i18n.messages().chart.scatterChart,
  );

  protected exportTable(): ChartTable {
    const multiple = this.series().length > 1;
    const labelled = this.labelled();
    const bubbles = this.bubbles();
    return [
      this.tableColumns(),
      ...this.series().flatMap(s =>
        s.points.map(point => [
          ...(multiple ? [s.name] : []),
          ...(labelled ? [point.label] : []),
          point.x,
          point.y,
          ...(bubbles ? [point.size] : []),
        ]),
      ),
    ];
  }

  protected readonly xName = computed(
    () => this.xTitle() || this.i18n.messages().chart.xValue,
  );
  protected readonly yName = computed(
    () => this.yTitle() || this.i18n.messages().chart.yValue,
  );
  protected readonly sizeName = computed(
    () => this.sizeTitle() || this.i18n.messages().chart.bubbleSize,
  );

  // Every plottable point, in series order
  private readonly points = computed<DataPoint[]>(() =>
    this.series().flatMap((s, series) =>
      s.points.flatMap(({ x, y, size }, index) =>
        isFinite(x) && isFinite(y)
          ? [
              {
                series,
                index,
                x,
                y,
                size: size != null && isFinite(size) && size > 0 ? size : null,
              },
            ]
          : [],
      ),
    ),
  );

  protected readonly hasData = computed(() => this.points().length > 0);

  // Whether any point carries a size, which turns the chart into a bubble chart
  protected readonly bubbles = computed(() => this.points().some(p => p.size !== null));

  // Each series' plotted point indices from left to right, the order arrow keys walk
  private readonly order = computed(() => {
    const order: number[][] = this.series().map(() => []);
    const points = [...this.points()].sort((a, b) => a.x - b.x || b.y - a.y);
    for (const point of points) {
      order[point.series].push(point.index);
    }
    return order;
  });

  protected readonly references = computed(() =>
    plottableReferenceLines(this.referenceLines()),
  );

  protected readonly xReferences = computed(() =>
    plottableReferenceLines(this.xReferenceLines()),
  );

  // A fresh object whenever the data or animation changes re-creates the plot,
  // which is what replays its entrance animation
  protected readonly renderPass = computed(() => {
    this.series();
    this.animation();
    this.animationDuration();
    return [{}];
  });

  protected readonly hostClasses = computed(() => ({
    [`ea-scatter-chart--${this.size()}`]: true,
    [`ea-scatter-chart--animate-${this.animation()}`]: true,
  }));

  protected readonly showsLegend = computed(
    () => this.showLegend() && this.series().length > 1,
  );

  protected readonly layout = computed(() => {
    const width = this.viewport.width();
    const height = this.height();
    const axisPx = this.viewport.fontSize() * 0.75;
    const formatX = this.formatXValue();
    const formatY = this.formatYValue();
    const points = this.points();

    const largest = Math.max(0, ...points.map(p => p.size ?? 0));
    const maxRadius = Math.max(POINT_RADIUS, this.maxBubbleRadius());
    const radius = (size: number | null) =>
      size === null
        ? POINT_RADIUS
        : Math.max(MIN_BUBBLE_RADIUS, maxRadius * Math.sqrt(size / largest));
    const edge = Math.max(0, ...points.map(p => radius(p.size))) + 2;

    const titleBand = axisPx * 1.8;
    const yTitled = !!this.yTitle();
    const xTitled = !!this.xTitle();
    const top = axisPx;
    const bottom = labelBand(0, 0, axisPx, height) + (xTitled ? titleBand : 0);
    const plotHeight = Math.max(1, height - top - bottom);

    const yScale = this.axisScale(
      [...points.map(p => p.y), ...this.references().map(line => line.value)],
      plotHeight,
      Math.max(2, Math.floor(plotHeight / (axisPx * 3))),
      edge,
    );
    const yTicks = yScale.ticks.map(value => ({ value, text: formatY(value) }));
    const left =
      (yTitled ? titleBand : 0) +
      Math.max(0, ...yTicks.map(t => estimateTextWidth(t.text, axisPx))) +
      axisPx;

    const xValues = [
      ...points.map(p => p.x),
      ...this.xReferences().map(line => line.value),
    ];
    const roughWidth = Math.max(1, width - left - axisPx / 2);
    const widestX = Math.max(
      0,
      ...this.axisScale(xValues, roughWidth, 5, edge).ticks.map(t =>
        estimateTextWidth(formatX(t), axisPx),
      ),
    );
    // The axis ends on a tick whose label centers on the plot's right edge, so half
    // of it needs room beyond
    const right = Math.max(axisPx / 2, widestX / 2);
    const plotWidth = Math.max(1, width - left - right);
    const xScale = this.axisScale(
      xValues,
      plotWidth,
      Math.max(2, Math.floor(plotWidth / (widestX + axisPx * 2))),
      edge,
    );
    const xTickTexts = xScale.ticks.map(value => ({ value, text: formatX(value) }));
    const axisY = top + plotHeight;

    const xPos = (value: number) =>
      left + ((value - xScale.min) / (xScale.max - xScale.min || 1)) * plotWidth;
    const yPos = (value: number) =>
      top + (1 - (value - yScale.min) / (yScale.max - yScale.min || 1)) * plotHeight;

    const sweep = this.animationDuration() * 0.5;
    const plotted: PlotPoint[] = points.map(point => {
      const cx = xPos(point.x);
      return {
        ...point,
        key: `${point.series}-${point.index}`,
        cx,
        cy: yPos(point.y),
        r: radius(point.size),
        delay: ((cx - left) / plotWidth) * sweep,
      };
    });

    const series = this.series().map((s, index) => ({
      name: s.name,
      color: chartColor(index, s.color),
      // Larger bubbles first, so smaller ones sit on top and stay reachable
      points: plotted.filter(p => p.series === index).sort((a, b) => b.r - a.r),
    }));

    const referenceLines = this.references()
      .map((line, key) => ({ ...line, key, pos: yPos(line.value) }))
      .filter(line => line.value >= yScale.min && line.value <= yScale.max)
      .map(line => ({
        ...line,
        labelX: left + plotWidth,
        // Above the line, unless that would run it off the top of the plot
        labelY:
          line.pos - axisPx * 1.4 >= top
            ? line.pos - axisPx * 0.4 - 2
            : line.pos + axisPx * 1.2,
      }));

    const xReferenceLines = this.xReferences()
      .map((line, key) => ({ ...line, key, pos: xPos(line.value) }))
      .filter(line => line.value >= xScale.min && line.value <= xScale.max)
      .map(line => {
        // Right of the line, unless that would run it off the plot's right edge
        const after =
          line.pos + axisPx * 0.5 + estimateTextWidth(line.label ?? '', axisPx) <=
          left + plotWidth;
        return {
          ...line,
          labelX: after ? line.pos + axisPx * 0.5 : line.pos - axisPx * 0.5,
          labelY: top + axisPx * 0.9,
          anchor: after ? 'start' : 'end',
        };
      });

    const ticks = (scale: typeof xScale, texts: typeof xTickTexts, at: typeof xPos) =>
      texts
        .filter(t => t.value >= scale.min && t.value <= scale.max)
        .map((t): AxisTick => ({ ...t, pos: at(t.value) }));

    return {
      width,
      height,
      top,
      left,
      plotWidth,
      plotHeight,
      axisPx,
      axisY,
      tickEndY: axisY + tickLength(axisPx),
      labelY: labelLine(axisY, 0, axisPx),
      xTicks: ticks(xScale, xTickTexts, xPos),
      yTicks: ticks(yScale, yTicks, yPos),
      xTitle: { x: left + plotWidth / 2, y: height - axisPx * 0.5 },
      yTitle: { x: axisPx * 0.9, y: top + plotHeight / 2 },
      series,
      referenceLines,
      xReferenceLines,
    };
  });

  private readonly activePoint = computed(() => {
    const active = this.active();
    if (!active) {
      return null;
    }
    return (
      this.layout().series[active.series]?.points.find(p => p.index === active.index) ??
      null
    );
  });

  protected readonly tooltip = computed(() => {
    const point = this.activePoint();
    if (!point) {
      return null;
    }
    const series = this.series()[point.series];
    const label = series.points[point.index]?.label ?? '';
    const rows: { name: string; value: string; color?: string }[] = [
      { name: this.xName(), value: this.formatXValue()(point.x) },
      { name: this.yName(), value: this.formatYValue()(point.y) },
    ];
    if (point.size !== null) {
      rows.push({ name: this.sizeName(), value: this.formatSizeValue()(point.size) });
    }
    // A labelled point names its series beneath the title once there is more than one
    if (label && this.series().length > 1) {
      rows.unshift({
        name: series.name,
        value: '',
        color: chartColor(point.series, series.color),
      });
    }
    return {
      x: point.cx,
      y: point.cy,
      r: point.r,
      title: label || series.name,
      color: label ? null : chartColor(point.series, series.color),
      rows,
      key: point.key,
    };
  });

  // One anchor per highlighted point, so each new point opens a fresh bubble beside it
  protected readonly tooltips = computed(() => {
    const tip = this.tooltip();
    return tip ? [tip] : [];
  });

  protected readonly announcement = computed(() => {
    const event = this.eventFor(this.active());
    if (!event) {
      return '';
    }
    const messages = this.i18n.messages().chart;
    return messages.scatterPoint(
      event.seriesName,
      event.label,
      messages.axisValue(this.xName(), this.formatXValue()(event.x)),
      messages.axisValue(this.yName(), this.formatYValue()(event.y)),
      event.size === null
        ? ''
        : messages.axisValue(this.sizeName(), this.formatSizeValue()(event.size)),
    );
  });

  // Data table columns: the series once there is more than one, the label once any
  // point has one, then both values and any bubble size
  protected readonly tableColumns = computed(() => {
    const messages = this.i18n.messages().chart;
    return [
      ...(this.series().length > 1 ? [messages.series] : []),
      ...(this.labelled() ? [messages.category] : []),
      this.xName(),
      this.yName(),
      ...(this.bubbles() ? [this.sizeName()] : []),
    ];
  });

  protected readonly tableRows = computed(() => {
    const multiple = this.series().length > 1;
    const labelled = this.labelled();
    const bubbles = this.bubbles();
    const formatX = this.formatXValue();
    const formatY = this.formatYValue();
    const formatSize = this.formatSizeValue();
    return this.series().flatMap(s =>
      s.points.map(point => [
        ...(multiple ? [s.name] : []),
        ...(labelled ? [point.label ?? ''] : []),
        this.cell(point.x, formatX),
        this.cell(point.y, formatY),
        ...(bubbles ? [this.cell(point.size, formatSize)] : []),
      ]),
    );
  });

  private readonly labelled = computed(() =>
    this.series().some(s => s.points.some(point => !!point.label)),
  );

  protected seriesColor(index: number): string {
    return chartColor(index, this.series()[index]?.color);
  }

  protected isDimmed(index: number): boolean {
    const active = this.active();
    return !!active && active.series !== index && this.series().length > 1;
  }

  protected isActive(point: PlotPoint): boolean {
    const active = this.active();
    return !!active && active.series === point.series && active.index === point.index;
  }

  protected referenceText(line: ChartReferenceLine, format: 'x' | 'y'): string {
    const value = (format === 'x' ? this.formatXValue() : this.formatYValue())(
      line.value,
    );
    return this.i18n.messages().chart.referenceLine(line.label ?? '', value);
  }

  protected onPointerMove(event: PointerEvent): void {
    const target = event.currentTarget as SVGSVGElement;
    const rect = target.getBoundingClientRect();
    const px = event.clientX - rect.left;
    const py = event.clientY - rect.top;
    let best: PlotPoint | null = null;
    let nearest = Infinity;
    for (const s of this.layout().series) {
      for (const point of s.points) {
        const gap = Math.hypot(point.cx - px, point.cy - py) - point.r;
        if (gap <= HIT_SLOP && gap < nearest) {
          nearest = gap;
          best = point;
        }
      }
    }
    this.setActive(best ? { series: best.series, index: best.index } : null);
  }

  protected onPointerLeave(): void {
    this.setActive(null);
  }

  protected onClick(): void {
    const event = this.eventFor(this.active());
    if (event) {
      this.pointClick.emit(event);
    }
  }

  protected onFocus(): void {
    if (!this.active()) {
      this.setActive(this.firstPoint());
    }
  }

  protected onBlur(): void {
    this.setActive(null);
  }

  protected onKeydown(event: KeyboardEvent): void {
    const active = this.active();
    // The first arrow press lands on the first point rather than stepping past it
    if (!active && event.key.startsWith('Arrow')) {
      event.preventDefault();
      this.setActive(this.firstPoint());
      return;
    }
    if (!active) {
      return;
    }
    const order = this.order()[active.series];
    const at = order.indexOf(active.index);
    let next: ActivePoint | null = active;
    switch (event.key) {
      case 'ArrowRight':
        next = {
          series: active.series,
          index: order[Math.min(at + 1, order.length - 1)],
        };
        break;
      case 'ArrowLeft':
        next = { series: active.series, index: order[Math.max(at - 1, 0)] };
        break;
      case 'Home':
        next = { series: active.series, index: order[0] };
        break;
      case 'End':
        next = { series: active.series, index: order[order.length - 1] };
        break;
      case 'ArrowUp':
      case 'ArrowDown':
        next = this.nextSeries(active, event.key === 'ArrowDown' ? 1 : -1) ?? active;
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
    this.setActive(next);
  }

  // A scale reaching `edge` px past the outermost values, so no point's circle crosses
  // the plot's edge, extended to round ticks
  private axisScale(values: number[], length: number, maxTicks: number, edge: number) {
    if (!values.length) {
      return niceScale(0, 1, maxTicks);
    }
    let lo = Math.min(...values);
    let hi = Math.max(...values);
    if (lo === hi) {
      const spread = lo === 0 ? 1 : Math.abs(lo) * 0.5;
      lo -= spread;
      hi += spread;
    }
    const pad = (edge * (hi - lo)) / Math.max(1, length - 2 * edge);
    return niceScale(lo - pad, hi + pad, maxTicks);
  }

  private cell(
    value: number | null | undefined,
    format: (value: number) => string,
  ): string {
    return value == null || !isFinite(value) ? '–' : format(value);
  }

  // The leftmost point of the first series that has any
  private firstPoint(): ActivePoint | null {
    const order = this.order();
    const series = order.findIndex(indices => indices.length > 0);
    return series === -1 ? null : { series, index: order[series][0] };
  }

  // The point nearest along `x` to the active one, in the next series over that has any
  private nextSeries(active: ActivePoint, step: 1 | -1): ActivePoint | null {
    const order = this.order();
    const count = order.length;
    const x = this.series()[active.series].points[active.index].x;
    for (let hop = 1; hop < count; hop++) {
      const series = (active.series + step * hop + count) % count;
      const points = this.series()[series].points;
      let best: number | null = null;
      for (const index of order[series]) {
        if (
          best === null ||
          Math.abs(points[index].x - x) < Math.abs(points[best].x - x)
        ) {
          best = index;
        }
      }
      if (best !== null) {
        return { series, index: best };
      }
    }
    return null;
  }

  private eventFor(active: ActivePoint | null): ScatterChartPointEvent | null {
    if (!active) {
      return null;
    }
    const point = this.points().find(
      p => p.series === active.series && p.index === active.index,
    );
    if (!point) {
      return null;
    }
    const series = this.series()[active.series];
    return {
      seriesIndex: active.series,
      seriesName: series.name,
      index: active.index,
      label: series.points[active.index]?.label ?? '',
      x: point.x,
      y: point.y,
      size: point.size,
    };
  }

  private setActive(next: ActivePoint | null): void {
    const current = this.active();
    if (current?.series === next?.series && current?.index === next?.index) {
      return;
    }
    this.active.set(next);
    this.activePointChange.emit(this.eventFor(next));
  }
}
