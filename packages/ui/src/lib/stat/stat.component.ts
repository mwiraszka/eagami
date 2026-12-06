import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  computed,
  inject,
  input,
} from '@angular/core';

import { injectChartFormatter } from '../chart/chart';
import { formatGroupedNumber } from '../i18n/format-number';
import { EagamiI18nService } from '../i18n/i18n.service';
import { ArrowDownIconComponent } from '../icons/arrow-down.component';
import { ArrowUpIconComponent } from '../icons/arrow-up.component';
import { type EaSize } from '../sizes';
import {
  SparklineComponent,
  type SparklineVariant,
} from '../sparkline/sparkline.component';

/** Visual size of a stat tile; scales its text, spacing, and sparkline. */
export type StatSize = EaSize;

/** Surface of a stat tile: a bordered tile, a subtle fill, or none, to sit inside a card. */
export type StatVariant = 'outlined' | 'filled' | 'plain';

/**
 * How a stat tile prints its change: as a share of the previous value, or as
 * the difference between the two values.
 */
export type StatChangeFormat = 'percent' | 'absolute';

type ChangeDirection = 'up' | 'down' | 'flat';
type ChangeTone = 'positive' | 'negative' | 'neutral';

// The sparkline takes its height in pixels, so it is sized from each tier's
// --font-size-* token at the default root size
const SPARKLINE_EM = 2;
const SIZE_PX: Record<StatSize, number> = {
  '2xs': 10,
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 20,
};

/**
 * A dashboard figure: a label over a formatted value, the change against a
 * previous period with an up or down arrow in the positive or negative tone,
 * an optional caption, and an optional sparkline of recent values. The arrow
 * and sign carry the direction, so it never rests on colour alone.
 */
@Component({
  selector: 'ea-stat',
  imports: [ArrowDownIconComponent, ArrowUpIconComponent, SparklineComponent],
  templateUrl: './stat.component.html',
  styleUrl: './stat.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class StatComponent {
  protected readonly i18n = inject(EagamiI18nService);

  /** Name of the figure, shown above it. */
  readonly label = input<string>('');
  /** The figure for the current period. */
  readonly value = input<number>(0);
  /** The figure for the previous period; the change against it shows beneath the value. */
  readonly previousValue = input<number | null>(null);
  /**
   * Prints the change as a share of the previous value, or as the difference.
   * A share of zero has no size, so a change from zero prints the difference.
   */
  readonly changeFormat = input<StatChangeFormat>('percent');
  /** Treats a rise as bad and a fall as good, as for costs, swapping the positive and negative tones. */
  readonly invertTone = input<boolean>(false);
  /** Text after the change, such as "vs last month". */
  readonly caption = input<string | undefined>(undefined);
  /** Values for a sparkline under the figure, oldest first; `null` leaves a gap. */
  readonly sparkline = input<(number | null)[]>([]);
  /** Draws the sparkline as a line, a line over a filled area, or bars. */
  readonly sparklineVariant = input<SparklineVariant>('area');
  /** A bordered tile, a subtle fill, or no surface at all, to sit inside a card. */
  readonly variant = input<StatVariant>('outlined');
  /** Visual size; scales the text, spacing, and sparkline. */
  readonly size = input<StatSize>('md');
  /** Formats the value, an absolute change, and the sparkline's values; locale-grouped by default. */
  readonly formatValue = input<((value: number) => string) | null>(null);

  private readonly format = injectChartFormatter(this.formatValue);

  protected readonly hostClasses = computed(() => ({
    [`ea-stat--${this.size()}`]: true,
    [`ea-stat--${this.variant()}`]: true,
  }));

  protected readonly formattedValue = computed(() => this.format()(this.value()));

  protected readonly sparklineHeight = computed(
    () => SIZE_PX[this.size()] * SPARKLINE_EM,
  );

  protected readonly hasSparkline = computed(() =>
    this.sparkline().some(value => value != null && isFinite(value)),
  );

  protected readonly change = computed(() => {
    const previous = this.previousValue();
    const value = this.value();
    if (previous == null || !isFinite(previous) || !isFinite(value)) {
      return null;
    }
    const difference = value - previous;
    const direction: ChangeDirection =
      difference > 0 ? 'up' : difference < 0 ? 'down' : 'flat';
    const rising = direction === 'up' ? !this.invertTone() : this.invertTone();
    const tone: ChangeTone =
      direction === 'flat' ? 'neutral' : rising ? 'positive' : 'negative';
    const percent = this.changeFormat() === 'percent' && previous !== 0;
    const relative = (difference / Math.abs(previous)) * 100;
    const text = percent
      ? this.signed(this.percent(relative), relative)
      : this.signed(this.format()(difference), difference);
    // Read out as a word and a magnitude, since a spoken sign would repeat the direction
    const magnitude = percent
      ? this.percent(Math.abs(relative))
      : this.format()(Math.abs(difference));
    const messages = this.i18n.messages().stat;
    const spoken =
      direction === 'up'
        ? messages.up(magnitude)
        : direction === 'down'
          ? messages.down(magnitude)
          : messages.unchanged;
    return { direction, tone, text, spoken };
  });

  private percent(percent: number): string {
    const number = formatGroupedNumber(
      percent,
      this.i18n.locale(),
      this.i18n.messages().numberFormat,
      { maximumFractionDigits: 1 },
    );
    return `${number}%`;
  }

  private signed(text: string, value: number): string {
    return value > 0 ? `+${text}` : text;
  }
}
