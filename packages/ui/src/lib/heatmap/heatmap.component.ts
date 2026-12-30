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
  type ChartSize,
  clamp,
  estimateTextWidth,
  injectChartFormatter,
  injectChartViewport,
  labelBand,
  labelLine,
  labelRoom,
} from '../chart/chart';
import { ChartExport, type ChartTable } from '../chart/chart-export.directive';
import { EagamiI18nService } from '../i18n/i18n.service';
import { TooltipDirective } from '../tooltip/tooltip.directive';

/**
 * How a heatmap turns values into colour: `sequential` runs one hue from faint
 * at the low end to strong at the high end, and `diverging` runs two hues out
 * from a neutral midpoint, so values below and above it read as opposites.
 */
export type HeatmapScale = 'sequential' | 'diverging';

/**
 * Entrance animation, replayed whenever the data changes. `fade` fades every
 * cell in together, and `cascade` sweeps them in from the top-left corner.
 */
export type HeatmapAnimation = 'fade' | 'cascade' | 'none';

/** Payload describing a single cell of a heatmap. */
export interface HeatmapCellEvent {
  row: number;
  column: number;
  rowLabel: string;
  columnLabel: string;
  /** The cell's value, or `null` for a cell without one. */
  value: number | null;
}

interface ScaleDomain {
  diverging: boolean;
  /** Value at the low end of the scale. */
  low: number;
  /** Value at the neutral middle of a diverging scale. */
  mid: number;
  /** Value at the high end of the scale. */
  high: number;
}

interface PlotCell {
  row: number;
  column: number;
  x: number;
  y: number;
  /** How far along its arm of the scale the value sits, as a CSS percentage. */
  mix: string;
  /** Whether the value falls below the midpoint of a diverging scale. */
  below: boolean;
  delay: number;
  /** The formatted value printed in the cell, or `null` where it does not fit. */
  text: string | null;
}

/**
 * Colours a grid of rows and columns by value, such as temperatures by
 * month and year, on a sequential or diverging scale with a legend beneath. Hovering or
 * arrowing through the grid reveals each cell in a tooltip, and a visually
 * hidden table carries the full data for screen readers.
 */
@Component({
  selector: 'ea-heatmap',
  imports: [TooltipDirective],
  templateUrl: './heatmap.component.html',
  styleUrl: './heatmap.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[attr.aria-label]': 'null',
    '[attr.aria-labelledby]': 'null',
  },
  encapsulation: ViewEncapsulation.None,
})
export class HeatmapComponent extends ChartExport {
  protected readonly i18n = inject(EagamiI18nService);

  /** Row labels, top to bottom; each names one array of `values`. */
  readonly rows = input<string[]>([]);
  /** Column labels, left to right; each names one value in every row. */
  readonly columns = input<string[]>([]);
  /**
   * One array per row, one value per column. A `null`, non-finite, or missing
   * value leaves its cell empty.
   */
  readonly values = input<(number | null)[][]>([]);
  /** How values map to colour: one hue from low to high, or two hues either side of `midpoint`. */
  readonly scale = input<HeatmapScale>('sequential');
  /** Value at the low end of the scale; the lowest value by default. Lower values take the end color. */
  readonly min = input<number | undefined>(undefined);
  /** Value at the high end of the scale; the highest value by default. Higher values take the end color. */
  readonly max = input<number | undefined>(undefined);
  /**
   * Value at the neutral middle of a diverging scale. The scale reaches as far
   * either side of it as the farther end, so equal distances take equal strength.
   */
  readonly midpoint = input<number>(0);
  /** Any CSS color for a sequential scale; defaults to the first chart palette color. */
  readonly color = input<string | undefined>(undefined);
  /** Any CSS color for values below the midpoint of a diverging scale; defaults to the error color. */
  readonly lowColor = input<string | undefined>(undefined);
  /** Any CSS color for values above the midpoint of a diverging scale; defaults to the success color. */
  readonly highColor = input<string | undefined>(undefined);
  /** Prints each value in its cell, wherever it fits. */
  readonly showValues = input<boolean>(false);
  /** Shows the color scale, with its end values, beneath the grid. */
  readonly showLegend = input<boolean>(true);
  /** How the column labels are set; `auto` turns them as they run out of room. */
  readonly xLabelOrientation = input<ChartLabelOrientation>('horizontal');
  /** Height of the grid and its labels in pixels; the width fills the container. */
  readonly height = input<number>(240);
  /** Visual size; scales the label, value, legend, and tooltip text. */
  readonly size = input<ChartSize>('md');
  /** Entrance animation, replayed whenever the data changes. */
  readonly animation = input<HeatmapAnimation>('fade');
  /** Length of the entrance animation in milliseconds. */
  readonly animationDuration = input<number>(600);
  /** Formats values in the cells, legend, tooltip, and data table; locale-grouped by default. */
  readonly formatValue = input<((value: number) => string) | null>(null);
  /** Accessible name for the heatmap; defaults to a localized "Heatmap". */
  readonly ariaLabel = input<string | undefined>(undefined, { alias: 'aria-label' });
  /** Space-separated ids of the elements whose text names the heatmap, such as a heading; wins over `ariaLabel`. */
  readonly ariaLabelledby = input<string | undefined>(undefined, {
    alias: 'aria-labelledby',
  });

  /** Fires when a cell is clicked, or chosen with Enter or Space. */
  readonly cellClick = output<HeatmapCellEvent>();
  /** Fires when the highlighted cell changes by pointer or keyboard, with `null` once cleared. */
  readonly activeCellChange = output<HeatmapCellEvent | null>();

  private readonly viewport = injectChartViewport(this.size);
  private readonly format = injectChartFormatter(this.formatValue);
  protected readonly active = signal<{ row: number; column: number } | null>(null);

  protected readonly label = computed(
    () => this.ariaLabel() || this.i18n.messages().chart.heatmap,
  );

  protected exportTable(): ChartTable {
    return [
      ['', ...this.columns()],
      ...this.rows().map((row, i) => [
        row,
        ...this.columns().map((_, j) => this.values()[i]?.[j]),
      ]),
    ];
  }

  // The grid is as large as its labels; values outside it are ignored
  protected readonly grid = computed<(number | null)[][]>(() => {
    const values = this.values();
    const columnCount = this.columns().length;
    return this.rows().map((_, row) =>
      Array.from({ length: columnCount }, (_, column) => {
        const value = values[row]?.[column];
        return value != null && isFinite(value) ? value : null;
      }),
    );
  });

  protected readonly hasData = computed(() =>
    this.grid().some(row => row.some(value => value !== null)),
  );

  protected readonly domain = computed<ScaleDomain>(() => {
    let lo = Infinity;
    let hi = -Infinity;
    for (const row of this.grid()) {
      for (const value of row) {
        if (value !== null) {
          lo = Math.min(lo, value);
          hi = Math.max(hi, value);
        }
      }
    }
    const min = this.min();
    const max = this.max();
    if (min != null && isFinite(min)) {
      lo = min;
    }
    if (max != null && isFinite(max)) {
      hi = max;
    }
    if (!isFinite(lo) || !isFinite(hi)) {
      lo = 0;
      hi = 1;
    }
    if (this.scale() === 'diverging') {
      const mid = isFinite(this.midpoint()) ? this.midpoint() : 0;
      const reach = Math.max(Math.abs(lo - mid), Math.abs(hi - mid));
      return { diverging: true, low: mid - reach, mid, high: mid + reach };
    }
    return { diverging: false, low: lo, mid: (lo + hi) / 2, high: hi };
  });

  protected readonly legendStops = computed(() => {
    const { diverging, low, mid, high } = this.domain();
    const format = this.format();
    return (diverging ? [low, mid, high] : [low, high]).map(format);
  });

  // A fresh object whenever the data or animation changes re-creates the plot,
  // which is what replays its entrance animation
  protected readonly renderPass = computed(() => {
    this.values();
    this.animation();
    this.animationDuration();
    return [{}];
  });

  protected readonly hostClasses = computed(() => ({
    [`ea-heatmap--${this.size()}`]: true,
    [`ea-heatmap--animate-${this.animation()}`]: true,
    'ea-heatmap--diverging': this.scale() === 'diverging',
  }));

  protected readonly layout = computed(() => {
    const rows = this.rows();
    const columns = this.columns();
    const grid = this.grid();
    const rowCount = Math.max(1, rows.length);
    const columnCount = Math.max(1, columns.length);
    const width = this.viewport.width();
    const height = this.height();
    const axisPx = this.viewport.fontSize() * 0.75;
    const format = this.format();

    const left = Math.max(0, ...rows.map(r => estimateTextWidth(r, axisPx))) + axisPx;
    const right = axisPx / 2;
    const top = axisPx / 2;
    const plotWidth = Math.max(1, width - left - right);
    const cellWidth = plotWidth / columnCount;
    const orientation = this.xLabelOrientation();
    // Auto turns the labels only once level ones would no longer fit their columns
    const angle =
      orientation === 'auto'
        ? ([0, 45, 90].find(a =>
            columns.every(t => labelRoom(t, a, axisPx) <= cellWidth),
          ) ?? 90)
        : CHART_LABEL_ANGLES[orientation];
    const bottom = labelBand(
      Math.max(0, ...columns.map(t => estimateTextWidth(t, axisPx))),
      angle,
      axisPx,
      height,
    );
    const plotHeight = Math.max(1, height - top - bottom);
    const cellHeight = plotHeight / rowCount;
    const axisY = top + plotHeight;

    const showValues = this.showValues();
    const duration = this.animationDuration();
    const diagonals = rowCount + columnCount - 2;
    const cascadeStep = diagonals > 0 ? (duration * 0.5) / diagonals : 0;
    const cells: PlotCell[] = [];
    grid.forEach((values, row) =>
      values.forEach((value, column) => {
        if (value === null) {
          return;
        }
        const { mix, below } = this.position(value);
        const text = format(value);
        const fits =
          estimateTextWidth(text, axisPx) + axisPx <= cellWidth &&
          axisPx * 1.4 <= cellHeight;
        cells.push({
          row,
          column,
          x: left + column * cellWidth,
          y: top + row * cellHeight,
          mix: `${Math.round(mix * 1000) / 10}%`,
          below,
          delay: (row + column) * cascadeStep,
          text: showValues && fits ? text : null,
        });
      }),
    );

    const rowStep = Math.max(1, Math.ceil((axisPx * 1.2) / cellHeight));
    const rowLabels = rows
      .map((text, index) => ({ text, index, pos: top + (index + 0.5) * cellHeight }))
      .filter(label => label.index % rowStep === 0);
    const widestRoom = Math.max(0, ...columns.map(t => labelRoom(t, angle, axisPx)));
    const columnStep = Math.max(1, Math.ceil(widestRoom / cellWidth));
    const columnLabels = columns
      .map((text, index) => ({ text, index, pos: left + (index + 0.5) * cellWidth }))
      .filter(label => label.index % columnStep === 0);

    return {
      width,
      height,
      top,
      left,
      plotWidth,
      plotHeight,
      cellWidth,
      cellHeight,
      axisPx,
      cells,
      rowLabels,
      columnLabels,
      labelAngle: angle,
      labelY: labelLine(axisY, angle, axisPx),
    };
  });

  protected readonly marker = computed(() => {
    const active = this.active();
    if (!active) {
      return null;
    }
    const layout = this.layout();
    return {
      x: layout.left + active.column * layout.cellWidth + 1,
      y: layout.top + active.row * layout.cellHeight + 1,
      width: Math.max(0, layout.cellWidth - 2),
      height: Math.max(0, layout.cellHeight - 2),
    };
  });

  protected readonly tooltip = computed(() => {
    const event = this.eventFor(this.active());
    if (!event) {
      return null;
    }
    const layout = this.layout();
    return {
      x: layout.left + (event.column + 0.5) * layout.cellWidth,
      y: layout.top + event.row * layout.cellHeight,
      title: event.rowLabel,
      name: event.columnLabel,
      value: this.cellText(event.value),
      key: `${event.row}:${event.column}`,
    };
  });

  // One anchor per highlighted cell, so each new cell opens a fresh bubble above it
  protected readonly tooltips = computed(() => {
    const tip = this.tooltip();
    return tip ? [tip] : [];
  });

  protected readonly announcement = computed(() => {
    const event = this.eventFor(this.active());
    if (!event) {
      return '';
    }
    return this.i18n
      .messages()
      .chart.point(event.rowLabel, event.columnLabel, this.cellText(event.value));
  });

  protected tableValue(value: number | null): string {
    return value === null ? '–' : this.format()(value);
  }

  protected onPointerMove(event: PointerEvent): void {
    const target = event.currentTarget as SVGSVGElement;
    const rect = target.getBoundingClientRect();
    const layout = this.layout();
    const column = Math.floor(
      (event.clientX - rect.left - layout.left) / layout.cellWidth,
    );
    const row = Math.floor((event.clientY - rect.top - layout.top) / layout.cellHeight);
    const inside =
      row >= 0 &&
      row < this.rows().length &&
      column >= 0 &&
      column < this.columns().length;
    this.setActive(inside ? { row, column } : null);
  }

  protected onPointerLeave(): void {
    this.setActive(null);
  }

  protected onClick(): void {
    const event = this.eventFor(this.active());
    if (event) {
      this.cellClick.emit(event);
    }
  }

  protected onFocus(): void {
    if (this.active() === null) {
      this.setActive({ row: 0, column: 0 });
    }
  }

  protected onBlur(): void {
    this.setActive(null);
  }

  protected onKeydown(event: KeyboardEvent): void {
    const active = this.active();
    const navigates =
      event.key.startsWith('Arrow') || ['Home', 'End'].includes(event.key);
    // The first navigation key lands on the top-left cell rather than stepping past it
    if (active === null) {
      if (navigates) {
        event.preventDefault();
        this.setActive({ row: 0, column: 0 });
      }
      return;
    }
    const lastRow = this.rows().length - 1;
    const lastColumn = this.columns().length - 1;
    const corner = event.ctrlKey || event.metaKey;
    let { row, column } = active;
    switch (event.key) {
      case 'ArrowRight':
        column = Math.min(lastColumn, column + 1);
        break;
      case 'ArrowLeft':
        column = Math.max(0, column - 1);
        break;
      case 'ArrowDown':
        row = Math.min(lastRow, row + 1);
        break;
      case 'ArrowUp':
        row = Math.max(0, row - 1);
        break;
      case 'Home':
        column = 0;
        row = corner ? 0 : row;
        break;
      case 'End':
        column = lastColumn;
        row = corner ? lastRow : row;
        break;
      case 'Enter':
      case ' ':
        this.onClick();
        break;
      case 'Escape':
        event.preventDefault();
        this.setActive(null);
        return;
      default:
        return;
    }
    event.preventDefault();
    this.setActive({ row, column });
  }

  private cellText(value: number | null): string {
    return value === null ? this.i18n.messages().chart.noData : this.format()(value);
  }

  // How far along its arm of the scale a value sits, from 0 at the low end or
  // midpoint to 1 at the far end
  private position(value: number): { mix: number; below: boolean } {
    const { diverging, low, mid, high } = this.domain();
    if (diverging) {
      const reach = high - mid;
      return {
        mix: reach > 0 ? clamp(Math.abs(value - mid) / reach, 0, 1) : 0,
        below: value < mid,
      };
    }
    const span = high - low;
    return { mix: span > 0 ? clamp((value - low) / span, 0, 1) : 1, below: false };
  }

  private eventFor(
    cell: { row: number; column: number } | null,
  ): HeatmapCellEvent | null {
    if (!cell) {
      return null;
    }
    return {
      row: cell.row,
      column: cell.column,
      rowLabel: this.rows()[cell.row] ?? '',
      columnLabel: this.columns()[cell.column] ?? '',
      value: this.grid()[cell.row]?.[cell.column] ?? null,
    };
  }

  private setActive(next: { row: number; column: number } | null): void {
    const current = this.active();
    if (current?.row === next?.row && current?.column === next?.column) {
      return;
    }
    this.active.set(next);
    this.activeCellChange.emit(this.eventFor(next));
  }
}
