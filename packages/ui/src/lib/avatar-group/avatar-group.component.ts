import {
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChildren,
  forwardRef,
  inject,
  input,
} from '@angular/core';

import {
  AvatarComponent,
  type AvatarShape,
  type AvatarSize,
} from '../avatar/avatar.component';
import { EagamiI18nService } from '../i18n/i18n.service';
import { type AvatarGroupContext, EA_AVATAR_GROUP } from './avatar-group.token';

/**
 * Row of overlapping `ea-avatar` children, each ringed in the surface colour
 * (`--ea-avatar-group-ring-color`). Set `max` to show that many avatars and a
 * "+N" avatar for the rest, whose accessible name gives the hidden count. The
 * group's `size` and `shape` apply to every avatar in it.
 */
@Component({
  selector: 'ea-avatar-group',
  imports: [AvatarComponent],
  templateUrl: './avatar-group.component.html',
  styleUrl: './avatar-group.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // The name belongs on the inner element that forwards it, not on the host element
  host: {
    '[attr.aria-label]': 'null',
    '[attr.aria-labelledby]': 'null',
  },
  providers: [
    { provide: EA_AVATAR_GROUP, useExisting: forwardRef(() => AvatarGroupComponent) },
  ],
})
export class AvatarGroupComponent implements AvatarGroupContext {
  private readonly i18n = inject(EagamiI18nService);

  /** Diameter preset applied to every avatar in the group. */
  readonly size = input<AvatarSize>('md');
  /** Outline applied to every avatar in the group. */
  readonly shape = input<AvatarShape>('circle');
  /** Most avatars shown before the rest collapse into a "+N" avatar, never fewer than 1; unset shows them all. */
  readonly max = input<number | undefined>(undefined);
  /** Accessible name for the group, such as the team it shows. */
  readonly ariaLabel = input<string | undefined>(undefined, { alias: 'aria-label' });
  /** Space-separated ids of the elements whose text names the group, such as a heading; wins over `ariaLabel`. */
  readonly ariaLabelledby = input<string | undefined>(undefined, {
    alias: 'aria-labelledby',
  });

  // Descendants, so an avatar wrapped in a link to a profile still counts
  private readonly avatars = contentChildren(AvatarComponent, { descendants: true });

  // A count with no face beside it says nothing, so one avatar always shows
  private readonly limit = computed(() => Math.max(1, this.max() ?? Infinity));

  protected readonly hiddenCount = computed(() =>
    Math.max(0, this.avatars().length - this.limit()),
  );
  protected readonly moreText = computed(() => `+${this.hiddenCount()}`);
  protected readonly moreLabel = computed(() =>
    this.i18n.messages().avatarGroup.more(this.hiddenCount()),
  );

  isHidden(avatar: AvatarComponent): boolean {
    return this.avatars().indexOf(avatar) >= this.limit();
  }

  // The "+N" avatar sits outside the projected list, after every other one
  isOverlapped(avatar: AvatarComponent): boolean {
    return this.avatars().indexOf(avatar) !== 0;
  }
}
