import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  DestroyRef,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';

import { EagamiI18nService } from '../i18n/i18n.service';
import { CheckIconComponent } from '../icons/check.component';
import { CopyIconComponent } from '../icons/copy.component';
import type { EaSize } from '../sizes';

export type CopyButtonSize = EaSize;

const COPIED_DURATION_MS = 2000;

interface CopyAnnouncement {
  id: number;
  text: string;
}

/**
 * Icon button that copies `value` to the clipboard. A check icon replaces the
 * copy icon for a moment after a successful copy, and a polite live region
 * announces the outcome, so the confirmation reaches sighted and screen-reader
 * users alike. Projected content replaces the copy icon, for a button that
 * shows what it copies. The box is `--ea-icon-button-size` and its corners
 * follow the host's `border-radius`, so a consumer can give the host a border
 * or fill of its own.
 */
@Component({
  selector: 'ea-copy-button',
  imports: [CheckIconComponent, CopyIconComponent],
  templateUrl: './copy-button.component.html',
  styleUrl: './copy-button.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[attr.aria-label]': 'null',
  },
})
export class CopyButtonComponent {
  private readonly i18n = inject(EagamiI18nService);
  private readonly document = inject(DOCUMENT);

  /** Text written to the clipboard when the button is pressed. */
  readonly value = input.required<string>();
  readonly size = input<CopyButtonSize>('md');
  /** Accessible name of the button, falling back to the locale's "Copy". */
  readonly ariaLabel = input<string | undefined>(undefined, { alias: 'aria-label' });

  protected readonly copied = signal(false);
  protected readonly announcements = signal<readonly CopyAnnouncement[]>([]);

  protected readonly label = computed(
    () => this.ariaLabel() ?? this.i18n.messages().copyButton.copy,
  );

  private nextAnnouncementId = 0;
  private resetTimer: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    inject(DestroyRef).onDestroy(() => this.clearResetTimer());
  }

  protected copy(): void {
    const clipboard = this.document.defaultView?.navigator.clipboard;
    if (!clipboard) {
      this.fail();
      return;
    }
    clipboard.writeText(this.value()).then(
      () => this.succeed(),
      () => this.fail(),
    );
  }

  private succeed(): void {
    this.copied.set(true);
    this.announce(this.i18n.messages().copyButton.copied);
    this.clearResetTimer();
    this.resetTimer = setTimeout(() => {
      this.resetTimer = null;
      this.copied.set(false);
      this.announcements.set([]);
    }, COPIED_DURATION_MS);
  }

  private fail(): void {
    this.clearResetTimer();
    this.copied.set(false);
    this.announce(this.i18n.messages().copyButton.failed);
  }

  // A fresh node per announcement, so pressing again re-announces the same text
  private announce(text: string): void {
    this.announcements.set([{ id: this.nextAnnouncementId++, text }]);
  }

  private clearResetTimer(): void {
    if (this.resetTimer !== null) {
      clearTimeout(this.resetTimer);
      this.resetTimer = null;
    }
  }
}
