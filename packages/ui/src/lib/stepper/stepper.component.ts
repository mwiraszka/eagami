import {
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChildren,
  forwardRef,
  inject,
  input,
  linkedSignal,
  model,
  output,
  untracked,
} from '@angular/core';

import { isRtl } from '../direction';
import { EagamiI18nService } from '../i18n/i18n.service';
import { CheckIconComponent } from '../icons/check.component';
import { ExclamationMarkIconComponent } from '../icons/exclamation-mark.component';
import { type EaSize } from '../sizes';
import { uniqueId } from '../unique-id';
import { StepComponent } from './step.component';
import { EA_STEPPER } from './stepper.token';

/** Visual size of the stepper. */
export type StepperSize = EaSize;

/** Axis the steps are laid out along. */
export type StepperOrientation = 'horizontal' | 'vertical';

interface StepError {
  step: StepComponent;
  message: string;
}

/**
 * Multi-step navigation paired with content panels. Child `<ea-step>`
 * components are numbered in document order and the active panel is shown
 * based on the `activeStep` (zero-based index) two-way binding.
 *
 * In `linear` mode, steps cannot be navigated to until all earlier
 * non-optional steps are marked `completed`. Otherwise any step can be
 * clicked. ArrowLeft / ArrowRight walk through reachable steps; Home/End
 * jump to the extremes.
 *
 * A step given an `errorMsg` shows it under its label, with an error icon in
 * place of its number, and the message is announced to screen readers.
 */
@Component({
  selector: 'ea-stepper',
  templateUrl: './stepper.component.html',
  styleUrl: './stepper.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CheckIconComponent, ExclamationMarkIconComponent],
  providers: [{ provide: EA_STEPPER, useExisting: forwardRef(() => StepperComponent) }],
})
export class StepperComponent {
  protected readonly i18n = inject(EagamiI18nService);

  // Also matches a nested ea-stepper's steps, which belong to that one
  private readonly contentSteps = contentChildren(StepComponent, { descendants: true });
  protected readonly steps = computed(() =>
    this.contentSteps().filter(step => step.stepper === this),
  );

  readonly activeStep = model<number>(0);
  readonly linear = input<boolean>(false);
  readonly size = input<StepperSize>('md');
  readonly orientation = input<StepperOrientation>('horizontal');
  readonly disabled = input<boolean>(false);
  readonly id = input<string>(uniqueId('ea-stepper'));

  /** Fires with the new active step index when the user navigates. */
  readonly changed = output<number>();

  readonly hostClasses = computed(() => ({
    [`ea-stepper--${this.size()}`]: true,
    [`ea-stepper--${this.orientation()}`]: true,
    'ea-stepper--disabled': this.disabled(),
  }));

  private readonly errors = computed(() =>
    this.steps().flatMap((step): StepError[] => {
      const message = step.errorMsg();
      return message ? [{ step, message }] : [];
    }),
  );

  // Holds only the errors that just appeared, so fixing one step doesn't repeat the rest
  protected readonly announcement = linkedSignal<StepError[], string>({
    source: this.errors,
    computation: (errors, previous) =>
      errors
        .filter(
          ({ step, message }) =>
            !previous?.source.some(old => old.step === step && old.message === message),
        )
        .map(
          ({ step, message }) =>
            `${untracked(step.label)}, ${untracked(this.i18n.messages).stepper.stepError}: ${message}`,
        )
        .join('; '),
  });

  /** Returns the index of a given step, or `-1` if it isn't registered. */
  indexOf(step: StepComponent): number {
    return this.steps().indexOf(step);
  }

  /**
   * True when the user can navigate directly to the step at `index`. In
   * non-linear mode this is true for any non-disabled step; in linear mode,
   * every non-optional earlier step must also be marked `completed`.
   */
  canNavigateTo(index: number): boolean {
    if (this.disabled()) {
      return false;
    }
    const steps = this.steps();
    if (index < 0 || index >= steps.length) {
      return false;
    }
    if (steps[index].disabled()) {
      return false;
    }
    if (!this.linear()) {
      return true;
    }
    if (index <= this.activeStep()) {
      return true;
    }
    for (let i = 0; i < index; i++) {
      const step = steps[i];
      if (!step.completed() && !step.optional()) {
        return false;
      }
    }
    return true;
  }

  /** Activate the step at `index` if reachable. */
  selectStep(index: number): void {
    if (!this.canNavigateTo(index)) {
      return;
    }
    if (index === this.activeStep()) {
      return;
    }
    this.activeStep.set(index);
    this.changed.emit(index);
  }

  handleKeydown(event: KeyboardEvent): void {
    if (this.disabled()) {
      return;
    }
    const steps = this.steps();
    if (steps.length === 0) {
      return;
    }

    const vertical = this.orientation() === 'vertical';
    const rtl = isRtl(event.currentTarget as Element);
    const forwardKey = vertical ? 'ArrowDown' : rtl ? 'ArrowLeft' : 'ArrowRight';
    const backwardKey = vertical ? 'ArrowUp' : rtl ? 'ArrowRight' : 'ArrowLeft';

    let nextIndex = -1;
    if (event.key === forwardKey) {
      event.preventDefault();
      nextIndex = this.nextReachable(this.activeStep(), 1);
    } else if (event.key === backwardKey) {
      event.preventDefault();
      nextIndex = this.nextReachable(this.activeStep(), -1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      nextIndex = this.firstReachable();
    } else if (event.key === 'End') {
      event.preventDefault();
      nextIndex = this.lastReachable();
    }

    if (nextIndex >= 0 && nextIndex !== this.activeStep()) {
      this.selectStep(nextIndex);
      const buttons = (
        event.currentTarget as HTMLElement
      ).querySelectorAll<HTMLButtonElement>('.ea-stepper__button:not([disabled])');
      // Match the focused button to the new index (visit order matches DOM order)
      const reachableIndices = this.steps()
        .map((_, i) => i)
        .filter(i => this.canNavigateTo(i));
      const buttonIdx = reachableIndices.indexOf(nextIndex);
      buttons[buttonIdx]?.focus();
    }
  }

  private nextReachable(from: number, direction: 1 | -1): number {
    const steps = this.steps();
    for (let i = from + direction; i >= 0 && i < steps.length; i += direction) {
      if (this.canNavigateTo(i)) {
        return i;
      }
    }
    return -1;
  }

  private firstReachable(): number {
    const steps = this.steps();
    for (let i = 0; i < steps.length; i++) {
      if (this.canNavigateTo(i)) {
        return i;
      }
    }
    return -1;
  }

  private lastReachable(): number {
    const steps = this.steps();
    for (let i = steps.length - 1; i >= 0; i--) {
      if (this.canNavigateTo(i)) {
        return i;
      }
    }
    return -1;
  }
}
