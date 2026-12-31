import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
} from '@angular/core';

import { EagamiI18nService } from '../i18n/i18n.service';
import { EA_CAROUSEL } from './carousel.token';

/**
 * One slide of an `ea-carousel`, holding any content: a photo, a testimonial, a
 * project card. Slides out of view are inert, so neither the keyboard nor a
 * screen reader lands on them.
 */
@Component({
  selector: 'ea-carousel-slide',
  template: `
    <div
      class="ea-carousel-slide"
      role="group"
      [attr.aria-roledescription]="i18n.messages().carousel.slide"
      [attr.aria-label]="name()">
      <ng-content />
    </div>
  `,
  styleUrl: './carousel-slide.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[attr.inert]': 'isInView() ? null : ""' },
})
export class CarouselSlideComponent {
  private readonly carousel = inject(EA_CAROUSEL);
  protected readonly i18n = inject(EagamiI18nService);

  /** Names the slide for screen readers, ahead of its position among the others. */
  readonly label = input<string>('');

  private readonly index = computed(() => this.carousel.slides().indexOf(this));

  protected readonly isInView = computed(() => {
    const place = this.index() - this.carousel.active();
    return place >= 0 && place < this.carousel.layout().count;
  });

  // The label, then "2 of 5"
  readonly name = computed(() => {
    const position = this.i18n
      .messages()
      .carousel.position(this.index() + 1, this.carousel.slides().length);
    return this.label() ? `${this.label()}, ${position}` : position;
  });
}
