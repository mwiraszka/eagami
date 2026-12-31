import { type Signal, computed, signal } from '@angular/core';

import {
  type ParsedTime,
  type TimeFormat,
  type TimeUnit,
  formatTime,
  nextTime,
  pad2,
  parseTime,
  toTwelveHour,
} from './time';

const MIDNIGHT: ParsedTime = { hours: 0, minutes: 0, seconds: 0 };

/** What the time columns take from the component they belong to. */
export interface TimeConfig {
  /** `"HH:MM"` or `"HH:MM:SS"` on the 24-hour clock, or `null` when unset. */
  value: Signal<string | null>;
  format: Signal<TimeFormat>;
  includeSeconds: Signal<boolean>;
  minuteStep: Signal<number>;
  secondStep: Signal<number>;
  /** Leaves the time on show but keeps it from being changed. */
  locked: Signal<boolean>;
  /** Called with each new time, which `value` must report before this returns. */
  onTimePicked: (time: string) => void;
}

/**
 * The time on show and the digits being typed into it, behind the popovers of the
 * time picker and the date and time picker. `ea-time-columns` renders it.
 */
export class TimeState {
  /** Typed digits of the focused column, or `null` when none are pending. */
  readonly editBuffer = signal<{ unit: TimeUnit; digits: string } | null>(null);

  constructor(private readonly config: TimeConfig) {}

  readonly format = computed(() => this.config.format());
  readonly includeSeconds = computed(() => this.config.includeSeconds());
  readonly locked = computed(() => this.config.locked());

  readonly parsed = computed<ParsedTime>(
    () => parseTime(this.config.value()) ?? MIDNIGHT,
  );

  readonly displayHours = computed(() => {
    const { hours } = this.parsed();
    return this.format() === '24h' ? hours : toTwelveHour(hours);
  });

  // Hours pad to two digits in 24h mode only, so 9 AM still reads as "9"
  readonly hoursText = computed(
    () =>
      this.typedDigits('hours') ??
      (this.format() === '24h' ? pad2(this.displayHours()) : String(this.displayHours())),
  );
  readonly minutesText = computed(
    () => this.typedDigits('minutes') ?? pad2(this.parsed().minutes),
  );
  readonly secondsText = computed(
    () => this.typedDigits('seconds') ?? pad2(this.parsed().seconds),
  );

  readonly period = computed<'AM' | 'PM' | null>(() => {
    if (this.format() === '24h') {
      return null;
    }
    return this.parsed().hours < 12 ? 'AM' : 'PM';
  });

  step(unit: TimeUnit, direction: 1 | -1): void {
    if (this.locked()) {
      return;
    }
    this.commit(
      nextTime(
        this.parsed(),
        unit,
        direction,
        this.config.minuteStep(),
        this.config.secondStep(),
      ),
    );
  }

  togglePeriod(): void {
    if (this.locked() || this.format() === '24h') {
      return;
    }
    const { hours, minutes, seconds } = this.parsed();
    this.commit({ hours: (hours + 12) % 24, minutes, seconds });
  }

  /** Takes a column's digits as typed so far, and returns whether they fill it. */
  typeDigits(unit: TimeUnit, digits: string): boolean {
    this.editBuffer.set({ unit, digits });
    const isFull =
      digits.length === 2 || (digits.length === 1 && this.cannotExtend(unit, digits));
    if (isFull) {
      this.commitDigits();
    }
    return isFull;
  }

  /** Writes any pending digits into the time. */
  commitDigits(): void {
    const buffer = this.editBuffer();
    this.editBuffer.set(null);
    if (!buffer?.digits) {
      return;
    }
    const { unit, digits } = buffer;
    const typed = Math.min(
      this.maxFor(unit),
      Math.max(this.minFor(unit), parseInt(digits, 10)),
    );
    this.commit({
      ...this.parsed(),
      [unit]: unit === 'hours' ? this.hoursFromTyped(typed) : typed,
    });
  }

  discardDigits(): void {
    this.editBuffer.set(null);
  }

  /** Adopts the time on show, even where no value was set yet. */
  accept(): void {
    this.commitDigits();
    this.commit(this.parsed());
  }

  commit(time: ParsedTime): void {
    const text = formatTime(time, this.includeSeconds());
    if (text !== this.config.value()) {
      this.config.onTimePicked(text);
    }
  }

  private typedDigits(unit: TimeUnit): string | null {
    const buffer = this.editBuffer();
    return buffer?.unit === unit ? buffer.digits : null;
  }

  // A 9 in the minutes, say, as no minute runs from 90 up
  private cannotExtend(unit: TimeUnit, digits: string): boolean {
    return parseInt(`${digits}0`, 10) > this.maxFor(unit);
  }

  // On the 12-hour clock a typed hour falls in the half of the day on show
  private hoursFromTyped(typed: number): number {
    if (this.format() === '24h') {
      return typed;
    }
    return (typed % 12) + (this.period() === 'PM' ? 12 : 0);
  }

  private minFor(unit: TimeUnit): number {
    return unit === 'hours' && this.format() === '12h' ? 1 : 0;
  }

  private maxFor(unit: TimeUnit): number {
    if (unit === 'hours') {
      return this.format() === '24h' ? 23 : 12;
    }
    return 59;
  }
}
