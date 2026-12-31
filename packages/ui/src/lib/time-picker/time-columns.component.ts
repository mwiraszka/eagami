import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  type ElementRef,
  computed,
  inject,
  input,
  output,
  viewChild,
} from '@angular/core';

import { EagamiI18nService } from '../i18n/i18n.service';
import { ChevronDownIconComponent } from '../icons/chevron-down.component';
import { ChevronUpIconComponent } from '../icons/chevron-up.component';
import type { TimeUnit } from './time';
import type { TimeState } from './time-state';

/** Delay before a held chevron button starts repeating, in ms. */
const HOLD_INITIAL_DELAY = 400;
/** Repeat interval while a chevron button is held, in ms. */
const HOLD_INTERVAL_MS = 90;
/** After this many ms of continuous hold, the repeat accelerates. */
const HOLD_ACCELERATE_AFTER_MS = 1500;
/** Repeat interval once the long-press has accelerated, in ms. */
const HOLD_FAST_INTERVAL_MS = 35;

/** Steps that PageUp and PageDown take at once. */
const COARSE_STEPS: Record<TimeUnit, number> = { hours: 10, minutes: 5, seconds: 5 };

/** The hour, minute and second columns shared by the time picker and the date and time picker. */
@Component({
  selector: 'ea-time-columns',
  imports: [ChevronDownIconComponent, ChevronUpIconComponent],
  templateUrl: './time-columns.component.html',
  styleUrl: './time-columns.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TimeColumnsComponent {
  private readonly hoursEl = viewChild<ElementRef<HTMLInputElement>>('hoursEl');
  private readonly minutesEl = viewChild<ElementRef<HTMLInputElement>>('minutesEl');
  private readonly secondsEl = viewChild<ElementRef<HTMLInputElement>>('secondsEl');
  private readonly i18n = inject(EagamiI18nService);

  readonly state = input.required<TimeState>();
  /** Fires when Enter settles on the time showing. */
  readonly accepted = output<void>();

  protected readonly labels = computed(() => this.i18n.messages().timePicker);

  // Long-press timers for the chevron buttons
  private holdDelayTimer: ReturnType<typeof setTimeout> | null = null;
  private holdIntervalTimer: ReturnType<typeof setInterval> | null = null;
  private holdStartedAt = 0;

  constructor() {
    inject(DestroyRef).onDestroy(() => this.stopHold());
  }

  focusHours(): void {
    const el = this.hoursEl()?.nativeElement;
    el?.focus();
    el?.select();
  }

  /**
   * Keyboard activation of a stepper button dispatches only a click, never the
   * pointer events that drive the hold repeat. `detail` is 0 for those
   * synthetic clicks, so pointer presses (already handled by startHold) are
   * ignored here.
   */
  protected onStepClick(unit: TimeUnit, direction: 1 | -1, event: MouseEvent): void {
    if (event.detail === 0) {
      this.state().step(unit, direction);
    }
  }

  /**
   * Begin a long-press repeat on a chevron button. Fires once immediately,
   * then after a `HOLD_INITIAL_DELAY` pause repeats at `HOLD_INTERVAL_MS`,
   * accelerating to `HOLD_FAST_INTERVAL_MS` after `HOLD_ACCELERATE_AFTER_MS`
   * of continuous holding. Pointer up / leave / cancel stops the repeat.
   */
  protected startHold(unit: TimeUnit, direction: 1 | -1, event: Event): void {
    const state = this.state();
    if (state.locked()) {
      return;
    }
    event.preventDefault();
    this.stopHold();
    state.step(unit, direction);
    this.holdStartedAt = performance.now();
    this.holdDelayTimer = setTimeout(() => {
      this.holdIntervalTimer = setInterval(() => {
        state.step(unit, direction);
        const elapsed = performance.now() - this.holdStartedAt;
        if (elapsed > HOLD_ACCELERATE_AFTER_MS && this.holdIntervalTimer !== null) {
          clearInterval(this.holdIntervalTimer);
          this.holdIntervalTimer = setInterval(
            () => state.step(unit, direction),
            HOLD_FAST_INTERVAL_MS,
          );
        }
      }, HOLD_INTERVAL_MS);
    }, HOLD_INITIAL_DELAY);
  }

  protected stopHold(): void {
    if (this.holdDelayTimer !== null) {
      clearTimeout(this.holdDelayTimer);
      this.holdDelayTimer = null;
    }
    if (this.holdIntervalTimer !== null) {
      clearInterval(this.holdIntervalTimer);
      this.holdIntervalTimer = null;
    }
  }

  // Digits, Backspace and Delete are left to the native input, whose `(input)`
  // event picks them up, and Tab to the browser, whose `(blur)` commits them
  protected onSpinnerKeydown(event: KeyboardEvent, unit: TimeUnit): void {
    const state = this.state();
    if (state.locked()) {
      return;
    }
    const steps: Record<string, number> = {
      ArrowUp: 1,
      ArrowDown: -1,
      PageUp: COARSE_STEPS[unit],
      PageDown: -COARSE_STEPS[unit],
    };
    const count = steps[event.key];
    if (count !== undefined) {
      event.preventDefault();
      state.commitDigits();
      for (let i = 0; i < Math.abs(count); i++) {
        state.step(unit, count > 0 ? 1 : -1);
      }
    } else if (event.key === 'Enter') {
      event.preventDefault();
      state.accept();
      this.accepted.emit();
    }
  }

  // Selects the column's digits so the first keystroke replaces them
  protected onSpinnerFocus(event: FocusEvent): void {
    const el = event.currentTarget as HTMLInputElement;
    // iOS and Safari only accept the selection once the focus has settled
    queueMicrotask(() => el.select());
  }

  protected onSpinnerInput(unit: TimeUnit, event: Event): void {
    if (this.state().locked()) {
      return;
    }
    const el = event.currentTarget as HTMLInputElement;
    const digits = el.value.replace(/\D/g, '').slice(0, 2);
    if (digits !== el.value) {
      el.value = digits;
    }
    if (this.state().typeDigits(unit, digits)) {
      this.focusNext(unit);
    }
  }

  private focusNext(unit: TimeUnit): void {
    const order = [this.hoursEl(), this.minutesEl(), this.secondsEl()];
    const units: readonly TimeUnit[] = ['hours', 'minutes', 'seconds'];
    const next = order[units.indexOf(unit) + 1] ?? this.hoursEl();
    next?.nativeElement.focus();
  }
}
