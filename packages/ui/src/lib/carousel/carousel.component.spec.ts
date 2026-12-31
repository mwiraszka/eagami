import { Component, signal } from '@angular/core';
import { type ComponentFixture, TestBed } from '@angular/core/testing';

import { CarouselSlideComponent } from './carousel-slide.component';
import { CarouselComponent } from './carousel.component';

const WIDTH = 300;

@Component({
  imports: [CarouselComponent, CarouselSlideComponent],
  template: `
    <button class="before">Before</button>
    <ea-carousel
      aria-label="Walks"
      [autoplay]="autoplay()"
      [interval]="1000"
      [loop]="loop()"
      [slidesPerView]="slidesPerView()"
      [minSlideWidth]="100"
      [peek]="peek()"
      [gap]="10"
      [(index)]="index">
      @for (name of names(); track name) {
        <ea-carousel-slide [label]="name">
          <a href="#">{{ name }}</a>
        </ea-carousel-slide>
      }
    </ea-carousel>
  `,
})
class HostComponent {
  readonly names = signal(['Coast', 'Forest', 'Lake']);
  readonly index = signal(0);
  readonly loop = signal(false);
  readonly slidesPerView = signal(1);
  readonly peek = signal(0);
  readonly autoplay = signal(false);
}

describe('CarouselComponent', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;
  let scrolledTo: ScrollToOptions[];
  let width: number;

  function query<T extends HTMLElement>(selector: string): T {
    return fixture.nativeElement.querySelector(selector);
  }

  function viewport(): HTMLElement {
    return query('.ea-carousel__viewport');
  }

  function button(name: string): HTMLButtonElement {
    return query(`button[aria-label="${name}"]`);
  }

  function dots(): HTMLButtonElement[] {
    return Array.from(fixture.nativeElement.querySelectorAll('.ea-carousel__dot'));
  }

  function shown(): string[] {
    const slides: HTMLElement[] = Array.from(
      fixture.nativeElement.querySelectorAll('ea-carousel-slide:not([inert])'),
    );
    return slides.map(slide => slide.textContent?.trim() ?? '');
  }

  function click(element: HTMLElement): void {
    element.click();
    TestBed.tick();
  }

  function press(key: string): void {
    viewport().dispatchEvent(
      new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }),
    );
    TestBed.tick();
  }

  function swipeTo(scrollLeft: number): void {
    viewport().dispatchEvent(new Event('touchstart'));
    viewport().scrollLeft = scrollLeft;
    viewport().dispatchEvent(new Event('scroll'));
    TestBed.tick();
  }

  function layOutRightToLeft(): void {
    viewport().style.direction = 'rtl';
  }

  function preferReducedMotion(): void {
    vi.spyOn(window, 'matchMedia').mockReturnValue({
      ...window.matchMedia('all'),
      matches: true,
    });
  }

  function render(): void {
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    document.body.appendChild(fixture.nativeElement);
    fixture.detectChanges();
    TestBed.tick();
  }

  beforeEach(() => {
    scrolledTo = [];
    width = WIDTH;
    vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockImplementation(() => width);
    vi.spyOn(HTMLElement.prototype, 'scrollTo').mockImplementation(options => {
      if (typeof options === 'object') {
        scrolledTo.push(options);
      }
    });
  });

  afterEach(() => {
    fixture.nativeElement.remove();
    fixture.destroy();
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  describe('Structure', () => {
    beforeEach(render);

    it('is a named region that says it is a carousel', () => {
      const root = query('section');

      expect(root.getAttribute('aria-label')).toBe('Walks');
      expect(root.getAttribute('aria-roledescription')).toBe('carousel');
    });

    it('names each slide by its label and position', () => {
      const names = Array.from<HTMLElement>(
        fixture.nativeElement.querySelectorAll('.ea-carousel-slide'),
      ).map(slide => slide.getAttribute('aria-label'));

      expect(names).toEqual(['Coast, 1 of 3', 'Forest, 2 of 3', 'Lake, 3 of 3']);
    });

    it('keeps the slides out of view inert', () => {
      expect(shown()).toEqual(['Coast']);
    });

    it('leaves out the controls when there is a single slide', () => {
      host.names.set(['Coast']);
      fixture.detectChanges();

      expect(query('.ea-carousel__controls')).toBeNull();
    });
  });

  describe('Moving between slides', () => {
    beforeEach(render);

    it('moves with the next and previous buttons, and announces the slide', () => {
      click(button('Next slide'));
      const afterNext = shown();
      const announced = query('[role="status"]').textContent?.trim();

      click(button('Previous slide'));

      expect(afterNext).toEqual(['Forest']);
      expect(announced).toBe('Forest, 2 of 3');
      expect(host.index()).toBe(0);
    });

    it('scrolls the chosen slide into view', () => {
      click(dots()[2]);

      expect(scrolledTo.at(-1)).toEqual({ left: 2 * WIDTH, behavior: 'smooth' });
    });

    it('scrolls the other way in a right-to-left layout', () => {
      layOutRightToLeft();

      click(dots()[1]);

      expect(scrolledTo.at(-1)?.left).toBe(-WIDTH);
    });

    it('marks the dot of the slide on show', () => {
      click(dots()[1]);

      expect(dots().map(dot => dot.getAttribute('aria-current'))).toEqual([
        null,
        'true',
        null,
      ]);
    });

    it('stops at the ends without loop', () => {
      click(button('Previous slide'));

      expect(host.index()).toBe(0);
      expect(button('Previous slide').getAttribute('aria-disabled')).toBe('true');
    });

    it('goes round with loop', () => {
      host.loop.set(true);
      fixture.detectChanges();

      click(button('Previous slide'));
      const wrappedBack = host.index();
      click(button('Next slide'));

      expect(wrappedBack).toBe(2);
      expect(host.index()).toBe(0);
    });

    it('moves with the arrow keys, Home and End on the slides', () => {
      press('ArrowRight');
      const afterRight = host.index();
      press('End');
      const afterEnd = host.index();
      press('ArrowLeft');
      const afterLeft = host.index();
      press('Home');

      expect([afterRight, afterEnd, afterLeft, host.index()]).toEqual([1, 2, 1, 0]);
    });

    it('mirrors the arrow keys in a right-to-left layout', () => {
      layOutRightToLeft();

      press('ArrowLeft');

      expect(host.index()).toBe(1);
    });

    it('leaves keys pressed on a slide’s own controls alone', () => {
      query('ea-carousel-slide a').dispatchEvent(
        new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }),
      );

      expect(host.index()).toBe(0);
    });

    it('follows a swipe', () => {
      swipeTo(0.6 * WIDTH);

      expect(host.index()).toBe(1);
    });

    it('ignores the slides passed on the way to a chosen one', () => {
      click(dots()[2]);
      viewport().scrollLeft = WIDTH;
      viewport().dispatchEvent(new Event('scroll'));

      expect(host.index()).toBe(2);
    });

    it('shows the last slide when the one on show is removed', () => {
      click(dots()[2]);

      host.names.set(['Coast', 'Forest']);
      fixture.detectChanges();

      expect(shown()).toEqual(['Forest']);
    });
  });

  describe('Several slides at once', () => {
    const observers = new Set<ResizeObserverStub>();

    class ResizeObserverStub implements ResizeObserver {
      constructor(private readonly callback: ResizeObserverCallback) {
        observers.add(this);
      }

      observe(): void {}

      unobserve(): void {}

      disconnect(): void {
        observers.delete(this);
      }

      report(): void {
        this.callback([], this);
      }
    }

    function resizeTo(next: number): void {
      width = next;
      observers.forEach(observer => observer.report());
      TestBed.tick();
    }

    beforeEach(() => {
      vi.stubGlobal('ResizeObserver', ResizeObserverStub);
      render();
      host.names.set(['Coast', 'Forest', 'Lake', 'Ridge', 'Canal']);
      host.slidesPerView.set(2);
      TestBed.tick();
    });

    afterEach(() => {
      vi.unstubAllGlobals();
      observers.clear();
    });

    it('leaves every slide in view open to the keyboard', () => {
      expect(shown()).toEqual(['Coast', 'Forest']);
    });

    it('moves by a viewful, and stops with the last slides in view', () => {
      click(button('Next slide'));
      const second = shown();
      click(button('Next slide'));

      expect(second).toEqual(['Lake', 'Ridge']);
      expect(shown()).toEqual(['Ridge', 'Canal']);
      expect(button('Next slide').getAttribute('aria-disabled')).toBe('true');
    });

    it('announces every slide it brings into view', () => {
      click(button('Next slide'));

      expect(query('[role="status"]').textContent?.trim()).toBe(
        'Lake, 3 of 5; Ridge, 4 of 5',
      );
    });

    it('goes round by viewfuls with loop', () => {
      host.loop.set(true);
      TestBed.tick();

      click(button('Previous slide'));
      const wrappedBack = host.index();
      click(button('Next slide'));

      expect(wrappedBack).toBe(3);
      expect(host.index()).toBe(0);
    });

    it('has a dot for each viewful', () => {
      click(dots()[1]);

      expect(dots().map(dot => dot.getAttribute('aria-label'))).toEqual([
        'Go to slide 1',
        'Go to slide 3',
        'Go to slide 4',
      ]);
      expect(dots()[1].getAttribute('aria-current')).toBe('true');
      expect(host.index()).toBe(2);
    });

    it('scrolls by the width of a slide and its gap', () => {
      click(button('Next slide'));

      expect(scrolledTo.at(-1)?.left).toBe(2 * 155);
    });

    it('follows a swipe to any slide', () => {
      swipeTo(155);

      expect(shown()).toEqual(['Forest', 'Lake']);
    });

    it('shows as many as fit at the minimum width', () => {
      host.slidesPerView.set(4);
      TestBed.tick();
      const narrow = shown().length;

      resizeTo(430);

      expect(narrow).toBe(2);
      expect(shown()).toHaveLength(4);
    });

    it('keeps the leading slide in place when the width changes', () => {
      click(button('Next slide'));

      resizeTo(150);

      expect(shown()).toEqual(['Lake']);
      expect(scrolledTo.at(-1)).toEqual({ left: 2 * 150, behavior: 'instant' });
    });

    it('drops the controls once every slide fits', () => {
      host.slidesPerView.set(5);
      host.peek.set(40);

      resizeTo(1000);

      expect(shown()).toHaveLength(5);
      expect(query('.ea-carousel__controls')).toBeNull();
    });

    it('makes room for the peek and stops at the end of the row', () => {
      host.peek.set(40);
      TestBed.tick();

      click(dots()[2]);

      // Two slides of 120 and their gaps of 10 leave 40 of the next
      expect(scrolledTo.at(-1)?.left).toBe(5 * 130 - 10 - WIDTH);
      expect(shown()).toEqual(['Ridge', 'Canal']);
    });

    it('takes the end of the row for its last slides', () => {
      host.peek.set(40);
      TestBed.tick();

      swipeTo(5 * 130 - 10 - WIDTH);

      expect(shown()).toEqual(['Ridge', 'Canal']);
    });
  });

  describe('Autoplay', () => {
    beforeEach(() => {
      vi.useFakeTimers();
    });

    function start(): void {
      render();
      host.autoplay.set(true);
      TestBed.tick();
    }

    function wait(ms: number): void {
      vi.advanceTimersByTime(ms);
      TestBed.tick();
    }

    it('advances after each interval and goes round', () => {
      start();

      wait(1000);
      const first = host.index();
      wait(1000);
      wait(1000);

      expect(first).toBe(1);
      expect(host.index()).toBe(0);
    });

    it('stops and starts with its button', () => {
      start();

      click(button('Pause slides'));
      wait(5000);
      const whilePaused = host.index();
      click(button('Play slides'));
      wait(1000);

      expect(whilePaused).toBe(0);
      expect(host.index()).toBe(1);
    });

    it('holds while the mouse is over it', () => {
      start();
      const section = query('section');

      section.dispatchEvent(new PointerEvent('pointerenter', { pointerType: 'mouse' }));
      wait(5000);
      const whileHovered = host.index();
      section.dispatchEvent(new PointerEvent('pointerleave'));
      TestBed.tick();
      wait(1000);

      expect(whileHovered).toBe(0);
      expect(host.index()).toBe(1);
    });

    it('holds while focus is inside it', () => {
      start();

      query('ea-carousel-slide a').focus();
      wait(5000);
      const whileFocused = host.index();
      query('.before').focus();
      TestBed.tick();
      wait(1000);

      expect(whileFocused).toBe(0);
      expect(host.index()).toBe(1);
    });

    it('waits for its button when the visitor prefers reduced motion', () => {
      preferReducedMotion();
      start();

      wait(5000);
      const unprompted = host.index();
      click(button('Play slides'));
      wait(1000);

      expect(unprompted).toBe(0);
      expect(host.index()).toBe(1);
      expect(scrolledTo.at(-1)?.behavior).toBe('instant');
    });
  });
});
