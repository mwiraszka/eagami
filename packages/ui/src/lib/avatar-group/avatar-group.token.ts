import { InjectionToken, type Signal } from '@angular/core';

import type {
  AvatarComponent,
  AvatarShape,
  AvatarSize,
} from '../avatar/avatar.component';

/** What an `ea-avatar` reads from the `ea-avatar-group` it sits in. */
export interface AvatarGroupContext {
  readonly size: Signal<AvatarSize>;
  readonly shape: Signal<AvatarShape>;
  isHidden(avatar: AvatarComponent): boolean;
  isOverlapped(avatar: AvatarComponent): boolean;
}

/** The `ea-avatar-group` an avatar belongs to, injected without importing the group's class. */
export const EA_AVATAR_GROUP = new InjectionToken<AvatarGroupContext>('EA_AVATAR_GROUP');
