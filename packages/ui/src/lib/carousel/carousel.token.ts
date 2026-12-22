import { InjectionToken, type Signal } from '@angular/core';

/** What an `ea-carousel-slide` reads from the carousel around it. */
export interface CarouselContext {
  readonly slides: Signal<readonly object[]>;
  readonly active: Signal<number>;
}

export const EA_CAROUSEL = new InjectionToken<CarouselContext>('EA_CAROUSEL');
