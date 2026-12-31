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

interface Layout {
  /** Slides in full view. */
  readonly count: number;
  readonly gap: number;
  /** Width kept from the slides in view, for the gaps and the peek. */
  readonly reserved: number;
  /** From the start of one slide to the start of the next, 0 until measured. */
  readonly stride: number;
  /** Farthest the slides scroll. */
  readonly end: number;
}

/**
 * Shows one `ea-carousel-slide` at a time, such as a photo, a testimonial or a
 * featured project, or a row of several with `slidesPerView`. Slides move by
 * swipe, by the previous and next buttons, by the dots, and by the arrow keys,
 * Home and End while the slides have focus.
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
  /** Most slides shown at once; fewer show where they would get narrower than `minSlideWidth`. */
  readonly slidesPerView = input<number>(1);
  /** Narrowest a slide gets, in pixels, before fewer of them show at once. */
  readonly minSlideWidth = input<number>(240);
  /** Pixels of the next slide left in sight at the edge, up to a quarter of the carousel. */
  readonly peek = input<number>(0);
  /** Pixels between slides, where more than one is in sight. */
  readonly gap = input<number>(16);
  /** Position of the slide on show, or of the first of several, counted from 0, two-way bindable via `[(index)]`. */
  readonly index = model<number>(0);
  /** Leads the last slide on to the first and the first back to the last; `autoplay` always goes round. */
  readonly loop = input<boolean>(false);
  /** Advances the slides by themselves, with a button to pause them. */
  readonly autoplay = input<boolean>(false);
  /** Milliseconds each slide stays up under `autoplay`. */
  readonly interval = input<number>(5000);

  readonly slides = contentChildren(CarouselSlideComponent);

  protected readonly messages = computed(() => this.i18n.messages().carousel);

  private readonly width = signal(0);

  readonly layout = computed<Layout>(() => {
    const width = this.width();
    const total = this.slides().length;
    const most = Math.max(1, Math.floor(this.slidesPerView()));
    const fits = (peek: number): number =>
      width > 0 && most > 1
        ? Math.max(
            1,
            Math.min(
              most,
              // With a peek there is a gap after the last slide in view too
              Math.floor(
                (width - peek + (peek > 0 ? 0 : this.gap())) /
                  (this.minSlideWidth() + this.gap()),
              ),
            ),
          )
        : most;

    // A peek has nothing to show once every slide fits
    const wanted = Math.max(0, Math.min(this.peek(), width > 0 ? width / 4 : Infinity));
    const peek = total > fits(0) ? wanted : 0;
    const count = fits(peek);
    const gap = count > 1 || peek > 0 ? this.gap() : 0;
    const reserved = peek > 0 ? peek + count * gap : (count - 1) * gap;
    const stride = width > 0 ? (width - reserved) / count + gap : 0;
    return {
      count,
      gap,
      reserved,
      stride,
      end: Math.max(0, total * stride - gap - width),
    };
  });

  // The slide that leads when the end of the row is in view
  protected readonly last = computed(() =>
    Math.max(0, this.slides().length - this.layout().count),
  );
  readonly active = computed(() => Math.max(0, Math.min(this.index(), this.last())));

  // The slides the dots lead to, a viewful apart
  protected readonly stops = computed(() => {
    const { count } = this.layout();
    const pages = Math.ceil(this.last() / count) + 1;
    return Array.from({ length: pages }, (_, page) =>
      Math.min(page * count, this.last()),
    );
  });
  protected readonly activeStop = computed(
    () => this.stops().filter(stop => stop <= this.active()).length - 1,
  );
  protected readonly atStart = computed(() => !this.loop() && this.active() === 0);
  protected readonly atEnd = computed(
    () => !this.loop() && this.active() === this.last(),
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
  private placedLayout: Layout | null = null;

  constructor() {
    afterRenderEffect(() => {
      this.slides();
      this.scrollTo(this.active());
    });

    // Measured after the scroll above, which then waits for slides of the new width
    afterRenderEffect(() => {
      this.width.set(this.viewport().nativeElement.clientWidth);
    });

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(() => {
        this.width.set(this.viewport().nativeElement.clientWidth);
      });
      afterRenderEffect(onCleanup => {
        observer.observe(this.viewport().nativeElement);
        onCleanup(() => observer.disconnect());
      });
    }

    afterRenderEffect(onCleanup => {
      this.reducedMotion.set(this.prefersReducedMotion());
      if (!this.rotating() || this.held() || this.last() === 0) {
        return;
      }
      const next = this.neighbour(1);
      const timer = this.zone.runOutsideAngular(() =>
        setTimeout(() => this.index.set(next), this.interval()),
      );
      onCleanup(() => clearTimeout(timer));
    });
  }

  /** Shows the next slide, or the next several with `slidesPerView`, or stays on the last one without `loop`. */
  next(): void {
    this.step(1);
  }

  /** Shows the previous slide, or the previous several with `slidesPerView`, or stays on the first one without `loop`. */
  previous(): void {
    this.step(-1);
  }

  protected goTo(index: number): void {
    this.index.set(index);
    this.announcement.set(
      this.slides()
        .slice(this.active(), this.active() + this.layout().count)
        .map(slide => slide.name())
        .join('; '),
    );
  }

  protected step(by: 1 | -1): void {
    if (by === 1 ? this.atEnd() : this.atStart()) {
      return;
    }
    this.goTo(this.neighbour(by));
  }

  // The slide a viewful away, going round from either end
  private neighbour(by: 1 | -1): number {
    const { count } = this.layout();
    if (by === 1) {
      return this.active() === this.last()
        ? 0
        : Math.min(this.active() + count, this.last());
    }
    return this.active() === 0 ? this.last() : Math.max(this.active() - count, 0);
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
        this.goTo(this.last());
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
    const { stride, end } = this.layout();
    if (stride === 0) {
      return null;
    }
    // Right-to-left scrolls count down from 0
    const scrolled = Math.abs(this.viewport().nativeElement.scrollLeft);
    // A peek stops the row before its last viewful reaches the start edge
    return end > 0 && scrolled >= end - 1
      ? this.last()
      : Math.min(Math.round(scrolled / stride), this.last());
  }

  private scrollTo(index: number): void {
    const element = this.viewport().nativeElement;
    const layout = this.layout();
    if (layout.stride === 0) {
      return;
    }
    // A resize, or a hidden carousel being shown, leaves the scroll position on another slide
    const moved = layout !== this.placedLayout;
    this.placedLayout = layout;
    if (moved) {
      this.target = null;
    }
    // A swipe that brought this slide nearest is still settling on it
    if (this.target === null && this.nearestSlide() === index) {
      return;
    }
    this.target = index;
    element.scrollTo({
      left: Math.min(index * layout.stride, layout.end) * (isRtl(element) ? -1 : 1),
      behavior: moved || this.prefersReducedMotion() ? 'instant' : 'smooth',
    });
  }

  private prefersReducedMotion(): boolean {
    return (
      typeof this.view?.matchMedia === 'function' &&
      this.view.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }
}
