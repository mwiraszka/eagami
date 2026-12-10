import { InjectionToken } from '@angular/core';

import type { AccordionComponent } from './accordion.component';

/** The `ea-accordion` an item belongs to, injected without importing the accordion's class. */
export const EA_ACCORDION = new InjectionToken<AccordionComponent>('EA_ACCORDION');
