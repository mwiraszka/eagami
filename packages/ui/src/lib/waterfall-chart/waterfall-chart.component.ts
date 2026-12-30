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
import { ChartExport, type ChartTable } from '../chart/chart-export.directive';
import { EagamiI18nService } from '../i18n/i18n.service';
import { TooltipDirective } from '../tooltip/tooltip.directive';

/** One step of an `<ea-waterfall-chart>`: a change to the running total, or a total. */
export interface WaterfallChartStep {
  /** Name of the step, shown on the axis, tooltip, and data table. */
  label: string;
  /**
   * How much the step raises (positive) or lowers (negative) the running total;
   * a change missing a finite value leaves a gap. On a total step, a value resets
   * the running total to it, such as an opening count, and no value shows the
   * running total so far.
   */
  value?: number | null;
  /** Draws the step from the baseline in the total tone, as a subtotal or total. */
  total?: boolean;
}

/** Payload describing a single step of a waterfall chart. */
export interface WaterfallChartStepEvent {
  index: number;
  label: string;
  /** How much the step changed the running total, or `null` for a total step. */
  change: number | null;
  /** The running total after the step. */
  runningTotal: number;
  /** Whether the step is a total drawn from the baseline. */
  total: boolean;
}

/**
 * Entrance animation, replayed whenever the data changes. `grow` draws every
 * bar out of the level it starts from together, `cascade` does so one step
 * after another, and `fade` fades the bars in.
 */
export type WaterfallChartAnimation = 'grow' | 'cascade' | 'fade' | 'none';

type StepTone = 'rise' | 'fall' | 'total';

interface ResolvedStep {
  tone: StepTone;
  change: number | null;
  /** Level the bar starts from: the running total before a change, or zero for a total. */
  start: number;
  /** The running total after the step, where the bar ends. */
  end: number;
}

interface PlotBar {
  index: number;
  tone: StepTone;
  x: number;
  y: number;
  width: number;
  height: number;
  /** Height of the level the bar starts from, which the entrance grows it out of. */
  origin: number;
  delay: number;
}

const MAX_BAR_RATIO = 0.6;

/**
 * Shows how a run of rises and falls builds a total, such as a newsletter's
 * subscribers over a year: each change floats from the running total before it, rises and
 * falls take the positive and negative tones, and total steps stand on the
 * baseline. Thin connectors carry the running total from each bar to the next.
 * Hovering or arrowing through the chart reveals each step in a tooltip, and a
 * visually hidden table carries the full data for screen readers.
 */
@Component({
  selector: 'ea-waterfall-chart',
  imports: [TooltipDirective],
  templateUrl: './waterfall-chart.component.html',
  styleUrl: './waterfall-chart.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[attr.aria-label]': 'null',
    '[attr.aria-labelledby]': 'null',
  },
  encapsulation: ViewEncapsulation.None,
})
export class WaterfallChartComponent extends ChartExport {
  protected readonly i18n = inject(EagamiI18nService);

  /** The steps to draw, in order. */
  readonly data = input<readonly WaterfallChartStep[]>([]);
  /** Any CSS color for rises; defaults to the success color. */
  readonly risingColor = input<string | undefined>(undefined);
  /** Any CSS color for falls; defaults to the error color. */
  readonly fallingColor = input<string | undefined>(undefined);
  /** Any CSS color for totals; defaults to the first chart palette color. */
  readonly totalColor = input<string | undefined>(undefined);
  /** Draws gridlines at each value-axis tick. */
  readonly showGrid = input<boolean>(true);
  /** Prints each change, signed, and each total beyond the end of its bar. */
  readonly showValues = input<boolean>(false);
  /** Joins each bar to the next at the running total between them. */
  readonly showConnectors = input<boolean>(true);
  /** How the step labels are set; `auto` turns them as they run out of room. */
  readonly xLabelOrientation = input<ChartLabelOrientation>('horizontal');
  /**
   * Dashed rules across the plot at set values, such as a goal.
   * The value axis widens to take them in.
   */
  readonly referenceLines = input<readonly ChartReferenceLine[]>([]);
  /** Height of the plot in pixels; the width fills the container. */
  readonly height = input<number>(240);
  /** Visual size; scales the axis, value, and tooltip text and the bar width cap. */
  readonly size = input<ChartSize>('md');
  /** Entrance animation, replayed whenever the data changes. */
  readonly animation = input<WaterfallChartAnimation>('grow');
  /** Length of the entrance animation in milliseconds. */
  readonly animationDuration = input<number>(600);
  /** Formats values on the axis, tooltip, and data table; locale-grouped by default. */
  readonly formatValue = input<((value: number) => string) | null>(null);
  /** Accessible name for the chart; defaults to a localized "Waterfall chart". */
  readonly ariaLabel = input<string | undefined>(undefined, { alias: 'aria-label' });
  /** Space-separated ids of the elements whose text names the chart, such as a heading; wins over `ariaLabel`. */
  readonly ariaLabelledby = input<string | undefined>(undefined, {
    alias: 'aria-labelledby',
  });

  /** Fires when a bar is clicked, or chosen with Enter or Space. */
  readonly stepClick = output<WaterfallChartStepEvent>();
  /** Fires when the highlighted bar changes by pointer or keyboard, with `null` once cleared. */
  readonly activeStepChange = output<WaterfallChartStepEvent | null>();

  private readonly viewport = injectChartViewport(this.size);
  private readonly format = injectChartFormatter(this.formatValue);
  protected readonly active = signal<number | null>(null);

  protected readonly label = computed(
    () => this.ariaLabel() || this.i18n.messages().chart.waterfallChart,
  );

  protected exportTable(): ChartTable {
    const { category, change, runningTotal } = this.i18n.messages().chart;
    return [
      [category, change, runningTotal],
      ...this.data().map((step, i) => {
        const resolved = this.steps()[i];
        return [step.label, resolved?.change, resolved?.end];
      }),
    ];
  }

  // Each step's place in the running total, or `null` for a change with no value
  protected readonly steps = computed<(ResolvedStep | null)[]>(() => {
    let running = 0;
    return this.data().map(({ value, total }): ResolvedStep | null => {
      if (total) {
        if (value != null && isFinite(value)) {
          running = value;
        }
        return { tone: 'total', change: null, start: 0, end: running };
      }
      if (value == null || !isFinite(value)) {
        return null;
      }
      const start = running;
      running += value;
      return { tone: value >= 0 ? 'rise' : 'fall', change: value, start, end: running };
    });
  });

  protected readonly hasData = computed(() => this.steps().some(step => step !== null));

  protected readonly references = computed(() =>
    plottableReferenceLines(this.referenceLines()),
  );

  // A fresh object whenever the data or animation changes re-creates the plot,
  // which is what replays its entrance animation
  protected readonly renderPass = computed(() => {
    this.data();
    this.animation();
    this.animationDuration();
    return [{}];
  });

  protected readonly hostClasses = computed(() => ({
    [`ea-waterfall-chart--${this.size()}`]: true,
    [`ea-waterfall-chart--animate-${this.animation()}`]: true,
  }));

  protected readonly layout = computed(() => {
    const steps = this.steps();
    const count = Math.max(1, steps.length);
    const width = this.viewport.width();
    const height = this.height();
    const fontPx = this.viewport.fontSize();
    const axisPx = fontPx * 0.75;
    const format = this.format();
    const showValues = this.showValues();

    let lo = 0;
    let hi = 0;
    for (const step of steps) {
      if (step) {
        lo = Math.min(lo, step.start, step.end);
        hi = Math.max(hi, step.start, step.end);
      }
    }
    const references = this.references();
    for (const { value } of references) {
      lo = Math.min(lo, value);
      hi = Math.max(hi, value);
    }

    const labelTexts = Array.from(
      { length: count },
      (_, i) => this.data()[i]?.label ?? '',
    );
    const widestTick = Math.max(
      0,
      ...niceScale(lo, hi)
        .ticks.map(format)
        .map(t => estimateTextWidth(t, axisPx)),
    );
    const left = widestTick + axisPx;
    const right = axisPx / 2;
    const top = axisPx + (showValues ? axisPx * 1.5 : 0);
    const plotWidth = Math.max(1, width - left - right);
    const band = plotWidth / count;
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

    const { min, max, ticks } = niceScale(
      lo,
      hi,
      Math.max(2, Math.floor(plotHeight / (axisPx * 3))),
    );
    const valuePos = (value: number) =>
      top + (1 - (clamp(value, min, max) - min) / (max - min || 1)) * plotHeight;
    const center = (index: number) => left + (index + 0.5) * band;

    const barWidth = Math.max(1, Math.min(band * MAX_BAR_RATIO, fontPx * 2.5));
    const duration = this.animationDuration();
    const cascadeStep = count > 1 ? (duration * 0.5) / (count - 1) : 0;
    const bars: PlotBar[] = [];
    const valueLabels: { index: number; x: number; y: number; text: string }[] = [];
    const connectors: { index: number; x1: number; x2: number; y: number }[] = [];
    let previous: { index: number; level: number } | null = null;
    for (let index = 0; index < steps.length; index++) {
      const step = steps[index];
      if (!step) {
        continue;
      }
      const startY = valuePos(step.start);
      const endY = valuePos(step.end);
      const y = Math.min(startY, endY);
      // A step that changes nothing still shows a hairline
      const barHeight = Math.max(1, Math.abs(startY - endY));
      bars.push({
        index,
        tone: step.tone,
        x: center(index) - barWidth / 2,
        y,
        width: barWidth,
        height: barHeight,
        origin: startY,
        delay: index * cascadeStep,
      });

      if (showValues) {
        const offset = axisPx * 0.5;
        const below = y + barHeight + offset + axisPx;
        // Past the end the bar grows toward, unless a downward one would run into the axis
        const down = step.tone === 'fall' || (step.tone === 'total' && step.end < 0);
        valueLabels.push({
          index,
          x: center(index),
          y: down && below <= axisY ? below : y - offset,
          text: step.change === null ? format(step.end) : this.signed(step.change),
        });
      }

      // A connector meets the next bar only where that bar spans the running total
      if (
        previous &&
        previous.level >= Math.min(step.start, step.end) &&
        previous.level <= Math.max(step.start, step.end)
      ) {
        connectors.push({
          index,
          x1: center(previous.index) + barWidth / 2,
          x2: center(index) - barWidth / 2,
          y: valuePos(previous.level),
        });
      }
      previous = { index, level: step.end };
    }

    const referenceLines = references
      .map((line, key) => ({ ...line, key, pos: valuePos(line.value) }))
      .filter(line => line.value >= min && line.value <= max)
      .map(line => {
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
    const categories = labelTexts
      .map((text, index) => ({ text, index, pos: center(index) }))
      .filter(category => category.index % labelStep === 0);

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
      baseline: valuePos(0),
      ticks: ticks
        .filter(value => value >= min && value <= max)
        .map(value => ({ value, text: format(value), pos: valuePos(value) })),
      categories,
      bars,
      valueLabels,
      connectors,
      referenceLines,
      valuePos,
      tickEndY: axisY + tickLength(axisPx),
      labelAngle: angle,
      labelY: labelLine(axisY, angle, axisPx),
    };
  });

  protected readonly tooltip = computed(() => {
    const index = this.active();
    const step = index === null ? null : this.steps()[index];
    if (index === null || !step) {
      return null;
    }
    const layout = this.layout();
    const messages = this.i18n.messages().chart;
    const format = this.format();
    return {
      x: layout.left + (index + 0.5) * layout.band,
      y: layout.valuePos(Math.max(step.start, step.end)),
      title: this.data()[index]?.label ?? '',
      rows:
        step.change === null
          ? [{ name: messages.total, value: format(step.end) }]
          : [
              { name: messages.change, value: this.signed(step.change) },
              { name: messages.runningTotal, value: format(step.end) },
            ],
      key: index,
    };
  });

  // One anchor per highlighted bar, so each new bar opens a fresh bubble beside it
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
    const runningTotal = this.format()(event.runningTotal);
    return event.change === null
      ? messages.stepTotal(event.label, runningTotal)
      : messages.step(event.label, this.signed(event.change), runningTotal);
  });

  protected isDimmed(bar: PlotBar): boolean {
    const active = this.active();
    return active !== null && active !== bar.index;
  }

  protected referenceText(line: ChartReferenceLine): string {
    return this.i18n
      .messages()
      .chart.referenceLine(line.label ?? '', this.tableValue(line.value));
  }

  // Data table cells for a step: its signed change and the running total after it
  protected tableCells(index: number): [string, string] {
    const step = this.steps()[index];
    if (!step) {
      return ['–', '–'];
    }
    return [
      step.change === null ? '–' : this.signed(step.change),
      this.format()(step.end),
    ];
  }

  protected tableValue(value: number | null | undefined): string {
    return value == null || !isFinite(value) ? '–' : this.format()(value);
  }

  protected onPointerMove(event: PointerEvent): void {
    const target = event.currentTarget as SVGSVGElement;
    const rect = target.getBoundingClientRect();
    const layout = this.layout();
    const index = Math.floor((event.clientX - rect.left - layout.left) / layout.band);
    this.setActive(
      index >= 0 && index < this.steps().length && this.steps()[index] ? index : null,
    );
  }

  protected onPointerLeave(): void {
    this.setActive(null);
  }

  protected onClick(): void {
    const event = this.eventFor(this.active());
    if (event) {
      this.stepClick.emit(event);
    }
  }

  protected onFocus(): void {
    if (this.active() === null) {
      this.setActive(this.firstFrom(0, 1));
    }
  }

  protected onBlur(): void {
    this.setActive(null);
  }

  protected onKeydown(event: KeyboardEvent): void {
    const active = this.active();
    // The first arrow press lands on the first bar rather than stepping past it
    if (active === null && event.key.startsWith('Arrow')) {
      event.preventDefault();
      this.setActive(this.firstFrom(0, 1));
      return;
    }
    if (active === null && event.key !== 'Home' && event.key !== 'End') {
      return;
    }
    const last = this.steps().length - 1;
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
    this.setActive(next);
  }

  private signed(value: number): string {
    const text = this.format()(value);
    return value > 0 ? `+${text}` : text;
  }

  // First step from `index` in `step` direction that draws a bar
  private firstFrom(index: number, step: 1 | -1): number | null {
    const steps = this.steps();
    for (let i = index; i >= 0 && i < steps.length; i += step) {
      if (steps[i]) {
        return i;
      }
    }
    return null;
  }

  private eventFor(index: number | null): WaterfallChartStepEvent | null {
    const step = index === null ? null : this.steps()[index];
    if (index === null || !step) {
      return null;
    }
    return {
      index,
      label: this.data()[index]?.label ?? '',
      change: step.change,
      runningTotal: step.end,
      total: step.tone === 'total',
    };
  }

  private setActive(next: number | null): void {
    if (this.active() === next) {
      return;
    }
    this.active.set(next);
    this.activeStepChange.emit(this.eventFor(next));
  }
}
