import {
  ChangeDetectionStrategy,
  Component,
  type ElementRef,
  Injector,
  afterNextRender,
  computed,
  inject,
  input,
  linkedSignal,
  output,
  signal,
  viewChild,
  viewChildren,
} from '@angular/core';

import { CarouselSlideComponent } from '../carousel/carousel-slide.component';
import { CarouselComponent } from '../carousel/carousel.component';
import { DialogComponent } from '../dialog/dialog.component';
import { isRtl } from '../direction';
import { EagamiI18nService } from '../i18n/i18n.service';
import { ZoomInIconComponent } from '../icons/zoom-in.component';
import { ZoomOutIconComponent } from '../icons/zoom-out.component';
import type { EaSize } from '../sizes';

/** Visual size of the lightbox's controls and captions. */
export type LightboxSize = EaSize;

/** A photo in the gallery. */
export interface LightboxPhoto {
  /** Address of the full-size image. */
  src: string;
  /** What the photo shows, read out in its place. */
  alt: string;
  /** Address of a smaller image for the grid; the full-size one otherwise. */
  thumbnail?: string;
  /** Line shown under the photo when it is open. */
  caption?: string;
}

/** How many times its fitted size a photo grows to when zoomed in. */
const ZOOM = 2.5;

/**
 * Photo gallery: a grid of thumbnails that each open full size in a dialog. The
 * open photo moves by swipe, by the previous and next buttons, by the dots and by
 * the left and right arrow keys, zooms in with a click or the zoom button, and
 * hands focus back to its thumbnail on close. Only the photo on show and the ones
 * beside it are loaded at full size.
 */
@Component({
  selector: 'ea-lightbox',
  imports: [
    CarouselComponent,
    CarouselSlideComponent,
    DialogComponent,
    ZoomInIconComponent,
    ZoomOutIconComponent,
  ],
  templateUrl: './lightbox.component.html',
  styleUrl: './lightbox.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[attr.aria-label]': 'null',
    '[attr.aria-labelledby]': 'null',
  },
})
export class LightboxComponent {
  private readonly injector = inject(Injector);
  private readonly i18n = inject(EagamiI18nService);
  private readonly carousel = viewChild(CarouselComponent);
  private readonly thumbnails = viewChildren<ElementRef<HTMLButtonElement>>('thumbnail');
  private readonly frames = viewChildren<ElementRef<HTMLElement>>('frame');

  readonly photos = input<readonly LightboxPhoto[]>([]);
  /** Accessible name of the gallery, falling back to the active locale's translation. */
  readonly ariaLabel = input<string | undefined>(undefined, { alias: 'aria-label' });
  /** Space-separated ids of the elements whose text names the gallery, in place of `aria-label`. */
  readonly ariaLabelledby = input<string | undefined>(undefined, {
    alias: 'aria-labelledby',
  });
  readonly size = input<LightboxSize>('md');
  /** Leads the last photo on to the first and the first back to the last. */
  readonly loop = input<boolean>(true);

  /** Fires when a photo opens, with its position counted from 0. */
  readonly opened = output<number>();
  /** Fires when the open photo is closed. */
  readonly closed = output<void>();

  protected readonly messages = computed(() => this.i18n.messages().lightbox);
  protected readonly name = computed(() => this.ariaLabel() ?? this.messages().label);
  protected readonly isOpen = signal(false);
  protected readonly index = signal(0);
  // Width of the open photo while zoomed in, in px
  protected readonly zoomWidth = linkedSignal<number, number | null>({
    source: this.index,
    computation: () => null,
  });
  protected readonly zoomed = computed(() => this.zoomWidth() !== null);

  protected readonly position = computed(() =>
    this.i18n.messages().carousel.position(this.index() + 1, this.photos().length),
  );

  // Photos seen since opening stay loaded; the ones beside the photo on show load ahead
  protected readonly loaded = linkedSignal<number, ReadonlySet<number>>({
    source: () => (this.isOpen() ? this.index() : -1),
    computation: (index, previous) => {
      if (index < 0) {
        return new Set();
      }
      const count = this.photos().length;
      const near = [index - 1, index, index + 1].map(i => (i + count) % count);
      return new Set([...(previous?.value ?? []), ...near]);
    },
  });

  /** Opens the photo at `index`, counted from 0. */
  open(index: number): void {
    if (index < 0 || index >= this.photos().length) {
      return;
    }
    this.index.set(index);
    this.zoomWidth.set(null);
    this.isOpen.set(true);
    this.opened.emit(index);
  }

  /** Closes the open photo and moves focus to its thumbnail. */
  close(): void {
    if (this.isOpen()) {
      this.isOpen.set(false);
      this.onClosed();
    }
  }

  protected thumbnailLabel(photo: LightboxPhoto, index: number): string {
    return this.messages().open(photo.alt || this.messages().photo(index + 1));
  }

  // The dialog hands focus back to the thumbnail that opened it, which may not be the
  // one the visitor ended on
  protected onClosed(): void {
    this.closed.emit();
    afterNextRender(() => this.thumbnails()[this.index()]?.nativeElement.focus(), {
      injector: this.injector,
    });
  }

  // Zooms around the point clicked on the photo, or its middle from the button
  protected toggleZoom(event?: MouseEvent): void {
    const frame = this.frames()[this.index()]?.nativeElement;
    const image = frame?.querySelector('img');
    if (this.zoomed() || !frame || !image) {
      this.zoomWidth.set(null);
      return;
    }
    const box = image.getBoundingClientRect();
    const x = event && box.width ? (event.clientX - box.left) / box.width : 0.5;
    const y = event && box.height ? (event.clientY - box.top) / box.height : 0.5;
    this.zoomWidth.set(box.width * ZOOM);
    afterNextRender(
      () => {
        const zoomedBox = image.getBoundingClientRect();
        const frameBox = frame.getBoundingClientRect();
        frame.scrollBy({
          left: zoomedBox.left + zoomedBox.width * x - frameBox.left - frameBox.width / 2,
          top: zoomedBox.top + zoomedBox.height * y - frameBox.top - frameBox.height / 2,
          behavior: 'instant',
        });
      },
      { injector: this.injector },
    );
  }

  // The carousel takes the keys itself while its slides have focus, and a zoomed
  // photo scrolls with them
  protected onKeydown(event: KeyboardEvent): void {
    if (event.defaultPrevented || this.zoomed()) {
      return;
    }
    const forward = isRtl(event.currentTarget as Element) ? 'ArrowLeft' : 'ArrowRight';
    const back = forward === 'ArrowRight' ? 'ArrowLeft' : 'ArrowRight';
    if (event.key === forward) {
      this.carousel()?.next();
    } else if (event.key === back) {
      this.carousel()?.previous();
    } else {
      return;
    }
    event.preventDefault();
  }
}
