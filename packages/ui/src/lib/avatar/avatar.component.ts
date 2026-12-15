import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  computed,
  inject,
  input,
  linkedSignal,
} from '@angular/core';

import { EA_AVATAR_GROUP } from '../avatar-group/avatar-group.token';
import { UserIconComponent } from '../icons/user.component';
import { type EaSize } from '../sizes';

/** Diameter (or side length) preset for an avatar. */
export type AvatarSize = EaSize;
/** Outline of the avatar: round or rounded-square. */
export type AvatarShape = 'circle' | 'square';

/**
 * Compact image used to represent a user or entity. Falls back to initials
 * when no `src` is provided or its image fails to load, then to a generic user
 * icon when neither image nor initials are available. Inside an
 * `ea-avatar-group` it takes the group's size and shape.
 */
@Component({
  selector: 'ea-avatar',
  imports: [UserIconComponent],
  templateUrl: './avatar.component.html',
  styleUrl: './avatar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    style: 'line-height: 0;',
    '[style.display]': 'isHidden() ? "none" : "inline-block"',
  },
})
export class AvatarComponent {
  readonly src = input<string | undefined>(undefined);
  readonly alt = input<string>('');
  readonly initials = input<string | undefined>(undefined);
  readonly size = input<AvatarSize>('md');
  readonly shape = input<AvatarShape>('circle');

  private readonly group = inject(EA_AVATAR_GROUP, { optional: true });

  readonly isHidden = computed(() => !!this.group?.isHidden(this));

  readonly hostClasses = computed(() => ({
    [`ea-avatar--${this.group?.size() ?? this.size()}`]: true,
    [`ea-avatar--${this.group?.shape() ?? this.shape()}`]: true,
    'ea-avatar--grouped': !!this.group,
    'ea-avatar--overlapped': !!this.group?.isOverlapped(this),
  }));

  readonly accessibleName = computed(() => this.alt() || this.initials() || null);

  // Every new image gets its own chance to load
  private readonly imageFailed = linkedSignal({
    source: this.src,
    computation: () => false,
  });

  readonly showImage = computed(() => !!this.src() && !this.imageFailed());
  readonly showInitials = computed(() => !this.showImage() && !!this.initials());
  readonly showFallback = computed(() => !this.showImage() && !this.initials());

  handleImageError(): void {
    this.imageFailed.set(true);
  }
}
