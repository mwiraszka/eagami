import { InjectionToken } from '@angular/core';

import type { StepperComponent } from './stepper.component';

/** The `ea-stepper` a step belongs to, injected without importing the stepper's class. */
export const EA_STEPPER = new InjectionToken<StepperComponent>('EA_STEPPER');
