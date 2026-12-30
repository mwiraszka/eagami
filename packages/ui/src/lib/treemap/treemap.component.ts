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
  type ChartSize,
  clamp,
  estimateTextWidth,
  injectChartFormatter,
  injectChartViewport,
} from '../chart/chart';
import { ChartExport, type ChartTable } from '../chart/chart-export.directive';
import { formatPercent } from '../i18n/format-number';
import { EagamiI18nService } from '../i18n/i18n.service';
import { TooltipDirective } from '../tooltip/tooltip.directive';

/** One item of an `<ea-treemap>`, drawn as a tile sized by its value. */
export interface TreemapItem {
  /** Name of the item, shown on its tile, tooltip, and data table. */
  label: string;
  /** Size of the tile; an item without a positive, finite value draws none. */
  value: number;
  /** A second value, such as growth or decline, that colors the tile when `colorByChange` is set. */
  change?: number | null;
  /** Any CSS color for the tile; defaults to the treemap's `color`. Unused when colored by change. */
  color?: string;
}

/** Payload describing a single tile of a treemap. */
export interface TreemapTileEvent {
  /** Position of the item within `data`. */
  index: number;
  label: string;
  value: number;
  /** The item's share of the total, as a percentage. */
  share: number;
  /** The item's change, or `null` when it has none. */
  change: number | null;
}

/**
 * Entrance animation, replayed whenever the data changes. `grow` scales every
 * tile out from its center, and `fade` fades them in.
 */
export type TreemapAnimation = 'grow' | 'fade' | 'none';

interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface PlotTile extends Box {
  index: number;
  color: string | null;
  /** How strongly the tile takes its rise or fall color, as a CSS percentage. */
  mix: string;
  falling: boolean;
  label: { x: number; y: number; text: string } | null;
  detail: { x: number; y: number; text: string } | null;
}

// Worst aspect ratio of a row of areas totalling `sum`, laid along `side`
function worstRatio(
  sum: number,
  largest: number,
  smallest: number,
  side: number,
): number {
  const sideSquared = side * side;
  const sumSquared = sum * sum;
  return Math.max(
    (sideSquared * largest) / sumSquared,
    sumSquared / (sideSquared * smallest),
  );
}

/**
 * Squarified layout (Bruls, Huizing, and van Wijk): fills `box` with one
 * rectangle per area, largest first, growing each row along the shorter side
 * only while that keeps its tiles closer to square.
 */
function squarify(areas: readonly number[], box: Box): Box[] {
  const boxes: Box[] = [];
  let { x, y, width, height } = box;
  let start = 0;
  while (start < areas.length) {
    const side = Math.min(width, height);
    let end = start + 1;
    let sum = areas[start];
    while (
      end < areas.length &&
      worstRatio(sum + areas[end], areas[start], areas[end], side) <=
        worstRatio(sum, areas[start], areas[end - 1], side)
    ) {
      sum += areas[end];
      end++;
    }
    if (width >= height) {
      const rowWidth = height > 0 ? sum / height : 0;
      let top = y;
      for (let i = start; i < end; i++) {
        const tileHeight = rowWidth > 0 ? areas[i] / rowWidth : 0;
        boxes.push({ x, y: top, width: rowWidth, height: tileHeight });
        top += tileHeight;
      }
      x += rowWidth;
      width = Math.max(0, width - rowWidth);
    } else {
      const rowHeight = width > 0 ? sum / width : 0;
      let left = x;
      for (let i = start; i < end; i++) {
        const tileWidth = rowHeight > 0 ? areas[i] / rowHeight : 0;
        boxes.push({ x: left, y, width: tileWidth, height: rowHeight });
        left += tileWidth;
      }
      y += rowHeight;
      height = Math.max(0, height - rowHeight);
    }
    start = end;
  }
  return boxes;
}

/**
 * Shows how a total divides into parts, such as a disk's space by folder,
 * as tiles sized by value in a squarified layout, largest first.
 * Each tile carries its label and value where they fit, and tiles can instead
 * be colored by a second value such as growth or decline. Hovering or arrowing
 * through the tiles reveals each one in a tooltip, and a visually hidden table
 * carries the full data for screen readers.
 */
@Component({
  selector: 'ea-treemap',
  imports: [TooltipDirective],
  templateUrl: './treemap.component.html',
  styleUrl: './treemap.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[attr.aria-label]': 'null',
    '[attr.aria-labelledby]': 'null',
  },
  encapsulation: ViewEncapsulation.None,
})
export class TreemapComponent extends ChartExport {
  protected readonly i18n = inject(EagamiI18nService);

  /** The items to draw, each sized by its value. */
  readonly data = input<readonly TreemapItem[]>([]);
  /** Any CSS color for every tile; defaults to the first chart palette color. */
  readonly color = input<string | undefined>(undefined);
  /**
   * Colors each tile by its change instead: rises and falls take the positive
   * and negative tones, stronger the larger the change, and a tile without one
   * stays neutral.
   */
  readonly colorByChange = input<boolean>(false);
  /** Size of a change at which a tile takes its full color; the largest change by default. */
  readonly changeRange = input<number | undefined>(undefined);
  /** Any CSS color for rises when colored by change; defaults to the success color. */
  readonly risingColor = input<string | undefined>(undefined);
  /** Any CSS color for falls when colored by change; defaults to the error color. */
  readonly fallingColor = input<string | undefined>(undefined);
  /** Prints each tile's value, or its change when colored by change, beneath its label where it fits. */
  readonly showValues = input<boolean>(true);
  /** Height of the treemap in pixels; the width fills the container. */
  readonly height = input<number>(240);
  /** Visual size; scales the label, value, and tooltip text. */
  readonly size = input<ChartSize>('md');
  /** Entrance animation, replayed whenever the data changes. */
  readonly animation = input<TreemapAnimation>('grow');
  /** Length of the entrance animation in milliseconds. */
  readonly animationDuration = input<number>(600);
  /** Formats values on the tiles, tooltip, and data table; locale-grouped by default. */
  readonly formatValue = input<((value: number) => string) | null>(null);
  /** Formats changes, which then take a plus sign when positive; `formatValue` by default. */
  readonly formatChange = input<((change: number) => string) | null>(null);
  /** Accessible name for the treemap; defaults to a localized "Treemap". */
  readonly ariaLabel = input<string | undefined>(undefined, { alias: 'aria-label' });
  /** Space-separated ids of the elements whose text names the treemap, such as a heading; wins over `ariaLabel`. */
  readonly ariaLabelledby = input<string | undefined>(undefined, {
    alias: 'aria-labelledby',
  });

  /** Fires when a tile is clicked, or chosen with Enter or Space. */
  readonly tileClick = output<TreemapTileEvent>();
  /** Fires when the highlighted tile changes by pointer or keyboard, with `null` once cleared. */
  readonly activeTileChange = output<TreemapTileEvent | null>();

  private readonly viewport = injectChartViewport(this.size);
  private readonly format = injectChartFormatter(this.formatValue);
  protected readonly active = signal<number | null>(null);

  protected readonly label = computed(
    () => this.ariaLabel() || this.i18n.messages().chart.treemap,
  );

  protected exportTable(): ChartTable {
    const { category, value, change } = this.i18n.messages().chart;
    const changes = this.hasChanges();
    return [
      [category, value, ...(changes ? [change] : [])],
      ...this.data().map(item => [
        item.label,
        item.value,
        ...(changes ? [item.change] : []),
      ]),
    ];
  }

  // Indices of the items that draw a tile, largest first, which is also the
  // order the keyboard steps through them
  protected readonly order = computed(() =>
    this.data()
      .map((item, index) => ({ index, value: item.value }))
      .filter(({ value }) => isFinite(value) && value > 0)
      .sort((a, b) => b.value - a.value || a.index - b.index)
      .map(({ index }) => index),
  );

  protected readonly hasData = computed(() => this.order().length > 0);

  protected readonly total = computed(() =>
    this.order().reduce((sum, index) => sum + this.data()[index].value, 0),
  );

  protected readonly hasChanges = computed(() =>
    this.data().some(item => this.changeOf(item) !== null),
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
    [`ea-treemap--${this.size()}`]: true,
    [`ea-treemap--animate-${this.animation()}`]: true,
    'ea-treemap--by-change': this.colorByChange(),
  }));

  protected readonly layout = computed(() => {
    const data = this.data();
    const order = this.order();
    const width = this.viewport.width();
    const height = this.height();
    const fontPx = this.viewport.fontSize();
    const labelPx = fontPx * 0.875;
    const detailPx = fontPx * 0.75;
    const pad = fontPx * 0.5;
    const total = this.total();
    const byChange = this.colorByChange();
    const showValues = this.showValues();
    const reach = this.changeReach();

    const scale = total > 0 ? (width * height) / total : 0;
    const boxes = squarify(
      order.map(index => data[index].value * scale),
      { x: 0, y: 0, width, height },
    );

    const tiles = boxes.map((box, i): PlotTile => {
      const index = order[i];
      const item = data[index];
      const change = this.changeOf(item);
      const labelFits =
        estimateTextWidth(item.label, labelPx) + pad * 2 <= box.width &&
        labelPx * 1.2 + pad * 2 <= box.height;
      const detailText = byChange
        ? change === null
          ? null
          : this.signedChange(change)
        : this.format()(item.value);
      const detailFits =
        labelFits &&
        showValues &&
        detailText !== null &&
        estimateTextWidth(detailText, detailPx) + pad * 2 <= box.width &&
        labelPx * 1.2 + detailPx * 1.3 + pad * 2 <= box.height;
      return {
        ...box,
        index,
        color: byChange ? null : item.color || null,
        mix:
          byChange && change !== null && reach > 0
            ? `${Math.round(clamp(Math.abs(change) / reach, 0, 1) * 1000) / 10}%`
            : '0%',
        falling: change !== null && change < 0,
        label: labelFits
          ? { x: box.x + pad, y: box.y + pad + labelPx * 0.6, text: item.label }
          : null,
        detail:
          detailFits && detailText !== null
            ? {
                x: box.x + pad,
                y: box.y + pad + labelPx * 1.2 + detailPx * 0.65,
                text: detailText,
              }
            : null,
      };
    });

    return { width, height, tiles };
  });

  protected readonly tooltip = computed(() => {
    const event = this.eventFor(this.active());
    const tile = this.layout().tiles.find(t => t.index === event?.index);
    if (!event || !tile) {
      return null;
    }
    const messages = this.i18n.messages().chart;
    const rows = [
      { name: messages.value, value: this.format()(event.value) },
      { name: messages.share, value: this.formatShare(event.share) },
    ];
    if (event.change !== null) {
      rows.push({ name: messages.change, value: this.signedChange(event.change) });
    }
    return {
      x: tile.x + tile.width / 2,
      y: tile.y,
      title: event.label,
      rows,
      key: event.index,
    };
  });

  // One anchor per highlighted tile, so each new tile opens a fresh bubble above it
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
    const value = this.format()(event.value);
    const share = this.formatShare(event.share);
    return event.change === null
      ? messages.slice(event.label, value, share)
      : messages.tileChange(event.label, value, share, this.signedChange(event.change));
  });

  protected isDimmed(tile: PlotTile): boolean {
    const active = this.active();
    return active !== null && active !== tile.index;
  }

  // Data table cells for an item: its value, its share, and its change when any item has one
  protected tableCells(index: number): string[] {
    const item = this.data()[index];
    const drawn = isFinite(item.value) && item.value > 0;
    const cells = [
      isFinite(item.value) ? this.format()(item.value) : '–',
      drawn ? this.formatShare(this.shareOf(item)) : '–',
    ];
    if (this.hasChanges()) {
      const change = this.changeOf(item);
      cells.push(change === null ? '–' : this.signedChange(change));
    }
    return cells;
  }

  protected onPointerMove(event: PointerEvent): void {
    const target = event.currentTarget as SVGSVGElement;
    const rect = target.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const tile = this.layout().tiles.find(
      t => x >= t.x && x < t.x + t.width && y >= t.y && y < t.y + t.height,
    );
    this.setActive(tile ? tile.index : null);
  }

  protected onPointerLeave(): void {
    this.setActive(null);
  }

  protected onClick(): void {
    const event = this.eventFor(this.active());
    if (event) {
      this.tileClick.emit(event);
    }
  }

  protected onFocus(): void {
    if (this.active() === null) {
      this.setActive(this.order()[0] ?? null);
    }
  }

  protected onBlur(): void {
    this.setActive(null);
  }

  protected onKeydown(event: KeyboardEvent): void {
    const order = this.order();
    const active = this.active();
    // The first arrow press lands on the largest tile rather than stepping past it
    if (active === null && event.key.startsWith('Arrow')) {
      event.preventDefault();
      this.setActive(order[0] ?? null);
      return;
    }
    if (active === null && event.key !== 'Home' && event.key !== 'End') {
      return;
    }
    const position = active === null ? -1 : order.indexOf(active);
    let next: number | null = active;
    switch (event.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        next = order[Math.min(order.length - 1, position + 1)] ?? null;
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
        next = order[Math.max(0, position - 1)] ?? null;
        break;
      case 'Home':
        next = order[0] ?? null;
        break;
      case 'End':
        next = order[order.length - 1] ?? null;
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

  private changeOf(item: TreemapItem): number | null {
    return item.change != null && isFinite(item.change) ? item.change : null;
  }

  // The change at which a tile takes its full color
  private changeReach(): number {
    const range = this.changeRange();
    if (range != null && isFinite(range) && range > 0) {
      return range;
    }
    return Math.max(
      0,
      ...this.order().map(index => Math.abs(this.changeOf(this.data()[index]) ?? 0)),
    );
  }

  private shareOf(item: TreemapItem): number {
    const total = this.total();
    return total > 0 ? (item.value / total) * 100 : 0;
  }

  private formatShare(share: number): string {
    return formatPercent(share, this.i18n.locale(), this.i18n.messages().numberFormat, {
      maximumFractionDigits: 1,
    });
  }

  private signedChange(change: number): string {
    const text = (this.formatChange() ?? this.format())(change);
    return change > 0 ? `+${text}` : text;
  }

  private eventFor(index: number | null): TreemapTileEvent | null {
    const item = index === null ? undefined : this.data()[index];
    if (index === null || !item || !this.order().includes(index)) {
      return null;
    }
    return {
      index,
      label: item.label,
      value: item.value,
      share: this.shareOf(item),
      change: this.changeOf(item),
    };
  }

  private setActive(next: number | null): void {
    if (this.active() === next) {
      return;
    }
    this.active.set(next);
    this.activeTileChange.emit(this.eventFor(next));
  }
}
