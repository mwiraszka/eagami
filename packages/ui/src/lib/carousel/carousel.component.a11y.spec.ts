import { axe } from 'vitest-axe';

import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { CarouselSlideComponent } from './carousel-slide.component';
import { CarouselComponent } from './carousel.component';

@Component({
  imports: [CarouselComponent, CarouselSlideComponent],
  template: `
    <ea-carousel
      aria-label="Walks"
      [autoplay]="autoplay"
      [index]="index"
      [slidesPerView]="slidesPerView">
      <ea-carousel-slide label="Coast"><a href="#coast">Coast path</a></ea-carousel-slide>
      <ea-carousel-slide><p>Forest loop</p></ea-carousel-slide>
      <ea-carousel-slide><p>Lake circuit</p></ea-carousel-slide>
    </ea-carousel>
  `,
})
class HostComponent {
  autoplay = false;
  index = 0;
  slidesPerView = 1;
}

describe('CarouselComponent a11y', () => {
  it.each([
    { autoplay: false, index: 0 },
    { autoplay: true, index: 0 },
    { autoplay: false, index: 1 },
    { autoplay: false, index: 0, slidesPerView: 2 },
  ])('has no detectable violations with %o', async inputs => {
    const fixture = TestBed.createComponent(HostComponent);
    Object.assign(fixture.componentInstance, inputs);
    fixture.detectChanges();

    const results = await axe(fixture.nativeElement as HTMLElement);

    expect(results).toHaveNoViolations();
  });
});
