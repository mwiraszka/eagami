import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
} from '@angular/core';

import { uniqueId } from '../unique-id';
import { EA_STEPPER } from './stepper.token';

/**
 * Single step within an `<ea-stepper>`. Exposes its `label` / `completed` /
 * `optional` / `errorMsg` state to the parent's step list and shows its
 * projected content when active.
 */
@Component({
  selector: 'ea-step',
  host: { '[style.display]': 'isActive() ? null : "none"' },
  template: `
    @if (isActive()) {
      <div
        class="ea-step__panel"
        role="tabpanel"
        [id]="id() + '-panel'"
        [attr.aria-labelledby]="id() + '-tab'"
        tabindex="0">
        <ng-content />
      </div>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StepComponent {
  readonly stepper = inject(EA_STEPPER);

  readonly label = input.required<string>();
  readonly completed = input<boolean>(false);
  readonly disabled = input<boolean>(false);
  readonly optional = input<boolean>(false);
  /** What needs fixing in the step. While set, the step is marked as having an error. */
  readonly errorMsg = input<string | null | undefined>(undefined);
  readonly id = input<string>(uniqueId('ea-step'));

  readonly isActive = computed(
    () => this.stepper.indexOf(this) === this.stepper.activeStep(),
  );
}
