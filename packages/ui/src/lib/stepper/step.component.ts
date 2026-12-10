import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
} from '@angular/core';

import { uniqueId } from '../unique-id';
import { StepperComponent } from './stepper.component';

/**
 * Single step within an `<ea-stepper>`. Exposes its `label` / `completed` /
 * `optional` flags to the parent's step list and shows its projected content
 * when active.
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
  readonly stepper = inject(StepperComponent);

  readonly label = input.required<string>();
  readonly completed = input<boolean>(false);
  readonly disabled = input<boolean>(false);
  readonly optional = input<boolean>(false);
  readonly id = input<string>(uniqueId('ea-step'));

  readonly isActive = computed(
    () => this.stepper.indexOf(this) === this.stepper.activeStep(),
  );
}
