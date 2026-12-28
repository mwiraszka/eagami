import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  type ElementRef,
  NgZone,
  afterRenderEffect,
  computed,
  contentChildren,
  forwardRef,
  inject,
  input,
  linkedSignal,
  model,
  signal,
  viewChild,
} from '@angular/core';

import { isRtl } from '../direction';
import { EagamiI18nService } from '../i18n/i18n.service';
import { ChevronLeftIconComponent } from '../icons/chevron-left.component';
import { ChevronRightIconComponent } from '../icons/chevron-right.component';
import { PauseIconComponent } from '../icons/pause.component';
import { PlayIconComponent } from '../icons/play.component';
import type { EaSize } from '../sizes';
import { CarouselSlideComponent } from './carousel-slide.component';
import { EA_CAROUSEL } from './carousel.token';

/** Visual size of the carousel's controls. */
export type CarouselSize = EaSize;

/** `auto` follows `autoplay`; the pause button turns rotation `on` or `off` for good. */
type Rotation = 'auto' | 'on' | 'off';

/**
 * Shows one `ea-carousel-slide` at a time, such as a photo, a testimonial or a
 * featured project. Slides move by swipe, by the previous and next buttons, by
 * the dots, and by the arrow keys, Home and End while the slides have focus.
 * With `autoplay` they advance by themselves, behind a pause button, and hold
 * while the pointer or keyboard focus is on the carousel; they do not start for
 * a visitor who prefers reduced motion. Give it a name with `aria-label`.
 */
@Component({
  selector: 'ea-carousel',
  imports: [
    ChevronLeftIconComponent,
    ChevronRightIconComponent,
    PauseIconComponent,
    PlayIconComponent,
  ],
  templateUrl: './carousel.component.html',
  styleUrl: './carousel.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[attr.aria-label]': 'null',
    '[attr.aria-labelledby]': 'null',
  },
  providers: [{ provide: EA_CAROUSEL, useExisting: forwardRef(() => CarouselComponent) }],
})
export class CarouselComponent {
  private readonly view = inject(DOCUMENT).defaultView;
  private readonly zone = inject(NgZone);
  private readonly i18n = inject(EagamiI18nService);
  private readonly viewport = viewChild.required<ElementRef<HTMLElement>>('viewport');

  /** Accessible name of the carousel, such as "Featured projects". */
  readonly ariaLabel = input<string | undefined>(undefined, { alias: 'aria-label' });
  /** Space-separated ids of the elements whose text names the carousel, in place of `aria-label`. */
  readonly ariaLabelledby = input<string | undefined>(undefined, {
    alias: 'aria-labelledby',
  });
  readonly size = input<CarouselSize>('md');
  /** Position of the slide on show, counted from 0, two-way bindable via `[(index)]`. */
  readonly index = model<number>(0);
  /** Leads the last slide on to the first and the first back to the last; `autoplay` always goes round. */
  readonly loop = input<boolean>(false);
  /** Advances the slides by themselves, with a button to pause them. */
  readonly autoplay = input<boolean>(false);
  /** Milliseconds each slide stays up under `autoplay`. */
  readonly interval = input<number>(5000);

  readonly slides = contentChildren(CarouselSlideComponent);

  protected readonly messages = computed(() => this.i18n.messages().carousel);

  readonly active = computed(() =>
    Math.max(0, Math.min(this.index(), this.slides().length - 1)),
  );
  protected readonly atStart = computed(() => !this.loop() && this.active() === 0);
  protected readonly atEnd = computed(
    () => !this.loop() && this.active() === this.slides().length - 1,
  );
  protected readonly announcement = signal('');

  protected readonly hovered = signal(false);
  private readonly focusWithin = signal(false);
  private readonly focusOnSlides = signal(false);
  private readonly reducedMotion = signal(false);
  private readonly rotation = linkedSignal<boolean, Rotation>({
    source: this.autoplay,
    computation: () => 'auto',
  });

  protected readonly rotating = computed(() => {
    const rotation = this.rotation();
    return (
      this.autoplay() &&
      (rotation === 'on' || (rotation === 'auto' && !this.reducedMotion()))
    );
  });

  // Pressing play starts the slides from a button that has focus, so only focus
  // on a slide holds them after that
  private readonly held = computed(
    () =>
      this.focusOnSlides() ||
      (this.rotation() === 'auto' && (this.hovered() || this.focusWithin())),
  );

  // Where a scroll the component started is heading, until it arrives or the user takes over
  private target: number | null = null;
  private placed = false;

  constructor() {
    afterRenderEffect(() => {
      this.slides();
      this.scrollTo(this.active());
    });

    // A resize, or a hidden carousel being shown, leaves the scroll position on another slide
    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(() => {
        this.target = null;
        this.scrollTo(this.active(), 'instant');
      });
      afterRenderEffect(onCleanup => {
        observer.observe(this.viewport().nativeElement);
        onCleanup(() => observer.disconnect());
      });
    }

    afterRenderEffect(onCleanup => {
      this.reducedMotion.set(this.prefersReducedMotion());
      const count = this.slides().length;
      if (!this.rotating() || this.held() || count < 2) {
        return;
      }
      const next = (this.active() + 1) % count;
      const timer = this.zone.runOutsideAngular(() =>
        setTimeout(() => this.index.set(next), this.interval()),
      );
      onCleanup(() => clearTimeout(timer));
    });
  }

  /** Shows the next slide, or stays on the last one without `loop`. */
  next(): void {
    this.step(1);
  }

  /** Shows the previous slide, or stays on the first one without `loop`. */
  previous(): void {
    this.step(-1);
  }

  protected goTo(index: number): void {
    this.index.set(index);
    this.announcement.set(this.slides()[index]?.name() ?? '');
  }

  protected step(by: 1 | -1): void {
    if (by === 1 ? this.atEnd() : this.atStart()) {
      return;
    }
    const count = this.slides().length;
    this.goTo((this.active() + by + count) % count);
  }

  protected toggleRotation(): void {
    this.rotation.set(this.rotating() ? 'off' : 'on');
  }

  protected onViewportKeydown(event: KeyboardEvent): void {
    // Keys pressed on a slide's own controls are theirs
    if (event.target !== event.currentTarget) {
      return;
    }
    const forward = isRtl(this.viewport().nativeElement) ? 'ArrowLeft' : 'ArrowRight';
    const back = forward === 'ArrowRight' ? 'ArrowLeft' : 'ArrowRight';
    switch (event.key) {
      case forward:
        this.step(1);
        break;
      case back:
        this.step(-1);
        break;
      case 'Home':
        this.goTo(0);
        break;
      case 'End':
        this.goTo(this.slides().length - 1);
        break;
      default:
        return;
    }
    event.preventDefault();
  }

  protected onScroll(): void {
    const nearest = this.nearestSlide();
    if (nearest === null) {
      return;
    }
    if (this.target !== null) {
      return;
    }
    if (nearest !== this.active()) {
      this.index.set(nearest);
    }
  }

  protected onScrollEnd(): void {
    this.target = null;
    this.onScroll();
  }

  protected releaseTarget(): void {
    this.target = null;
  }

  // A tap leaves a touch pointer hovering with nothing to end it
  protected onPointerEnter(event: PointerEvent): void {
    this.hovered.set(event.pointerType === 'mouse');
  }

  protected onFocusIn(event: FocusEvent): void {
    this.focusWithin.set(true);
    this.focusOnSlides.set(
      event.target instanceof Node &&
        this.viewport().nativeElement.contains(event.target),
    );
  }

  protected onFocusOut(event: FocusEvent): void {
    const root = event.currentTarget as HTMLElement;
    if (!(event.relatedTarget instanceof Node) || !root.contains(event.relatedTarget)) {
      this.focusWithin.set(false);
      this.focusOnSlides.set(false);
    }
  }

  private nearestSlide(): number | null {
    const { scrollLeft, clientWidth } = this.viewport().nativeElement;
    // Right-to-left scrolls count down from 0
    return clientWidth > 0 ? Math.round(Math.abs(scrollLeft) / clientWidth) : null;
  }

  private scrollTo(index: number, behavior?: ScrollBehavior): void {
    const element = this.viewport().nativeElement;
    const smooth = this.placed && !this.prefersReducedMotion();
    this.placed = true;
    // A swipe that brought this slide nearest is still settling on it
    if (this.target === null && this.nearestSlide() === index) {
      return;
    }
    this.target = index;
    element.scrollTo({
      left: index * element.clientWidth * (isRtl(element) ? -1 : 1),
      behavior: behavior ?? (smooth ? 'smooth' : 'instant'),
    });
  }

  private prefersReducedMotion(): boolean {
    return (
      typeof this.view?.matchMedia === 'function' &&
      this.view.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }
}
