import { InjectionToken } from '@angular/core';

import type { TabsComponent } from './tabs.component';

/** The `ea-tabs` group a tab belongs to, injected without importing the group's class. */
export const EA_TABS = new InjectionToken<TabsComponent>('EA_TABS');
