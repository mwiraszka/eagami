import { axe } from 'vitest-axe';

import { Component, signal } from '@angular/core';
import { type ComponentFixture, TestBed } from '@angular/core/testing';

import { TableOfContentsComponent } from './table-of-contents.component';

interface Section {
  level: 2 | 3 | 4;
  title: string;
  id?: string;
}

const SECTION_HEIGHT = 300;
const VIEW_HEIGHT = 400;

@Component({
  imports: [TableOfContentsComponent],
  template: `
    <article #article>
      @for (section of sections(); track $index) {
        @switch (section.level) {
          @case (2) {
            <h2 [attr.id]="section.id">{{ section.title }}</h2>
          }
          @case (3) {
            <h3 [attr.id]="section.id">{{ section.title }}</h3>
          }
          @case (4) {
            <h4>{{ section.title }}</h4>
          }
        }
      }
    </article>
    <ea-table-of-contents
      [target]="article"
      [maxLevel]="maxLevel()"
      [offset]="offset()"
      (activeChange)="actives.push($event)" />
  `,
})
class HostComponent {
  readonly sections = signal<Section[]>([
    { level: 2, title: 'Getting there', id: 'travel' },
    { level: 3, title: 'By ferry' },
    { level: 4, title: 'Timetable' },
    { level: 3, title: 'By bicycle & on foot' },
    { level: 2, title: 'Où manger ?' },
  ]);
  readonly maxLevel = signal(3);
  readonly offset = signal(0);
  readonly actives: (string | null)[] = [];
}

describe('TableOfContentsComponent', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;

  function article(): HTMLElement {
    return fixture.nativeElement.querySelector('article');
  }

  function links(): HTMLAnchorElement[] {
    return Array.from(fixture.nativeElement.querySelectorAll('ea-table-of-contents a'));
  }

  function current(): string | undefined {
    return links()
      .find(link => link.getAttribute('aria-current') === 'location')
      ?.textContent?.trim();
  }

  // What follows a scroll or a change to the article waits for the next frame
  async function settle(): Promise<void> {
    fixture.detectChanges();
    await new Promise<void>(resolve => requestAnimationFrame(() => resolve()));
    await new Promise<void>(resolve => requestAnimationFrame(() => resolve()));
    fixture.detectChanges();
  }

  async function scrollTo(top: number, byUser = true): Promise<void> {
    if (byUser) {
      article().dispatchEvent(new WheelEvent('wheel', { bubbles: true }));
    }
    article().scrollTop = top;
    article().dispatchEvent(new Event('scroll'));
    await settle();
  }

  // The article scrolls, with its headings evenly spaced
  beforeEach(async () => {
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (
      this: HTMLElement,
    ) {
      if (!/^H\d$/.test(this.tagName)) {
        return new DOMRect(0, 0, 100, VIEW_HEIGHT);
      }
      const index = Array.from(article().children).indexOf(this);
      return new DOMRect(0, index * SECTION_HEIGHT - article().scrollTop, 100, 30);
    });
    vi.spyOn(HTMLElement.prototype, 'getClientRects').mockImplementation(function (
      this: HTMLElement,
    ) {
      const rects = [this.getBoundingClientRect()];
      return Object.assign(rects, { item: (index: number) => rects[index] ?? null });
    });
    vi.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockReturnValue(VIEW_HEIGHT);
    vi.spyOn(HTMLElement.prototype, 'scrollHeight', 'get').mockImplementation(function (
      this: HTMLElement,
    ) {
      return this.tagName === 'ARTICLE' ? 5 * SECTION_HEIGHT : VIEW_HEIGHT;
    });
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    document.body.appendChild(fixture.nativeElement);
    article().style.overflowY = 'auto';
    article().scrollTo = (options?: ScrollToOptions | number) => {
      article().scrollTop = typeof options === 'object' ? (options.top ?? 0) : 0;
    };
    await settle();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    fixture.nativeElement.remove();
    fixture.destroy();
    history.replaceState(null, '', location.pathname);
  });

  it('lists the headings nested by level, in a named navigation', async () => {
    const nav = fixture.nativeElement.querySelector('nav');
    const nested = nav.querySelectorAll(':scope > ul > li:first-child > ul a');

    const results = await axe(fixture.nativeElement as HTMLElement);

    expect(links().map(link => link.textContent?.trim())).toEqual([
      'Getting there',
      'By ferry',
      'By bicycle & on foot',
      'Où manger ?',
    ]);
    expect(nested).toHaveLength(2);
    expect(
      document.getElementById(nav.getAttribute('aria-labelledby'))?.textContent?.trim(),
    ).toBe('On this page');
    expect(results).toHaveNoViolations();
  });

  it('links to the ids headings have, and gives one to those without', () => {
    const ids = Array.from(article().querySelectorAll('h2, h3')).map(({ id }) => id);

    expect(ids).toEqual(['travel', 'by-ferry', 'by-bicycle-on-foot', 'où-manger']);
    expect(links()[1].getAttribute('href')).toBe(
      `${location.pathname}${location.search}#by-ferry`,
    );
  });

  it('lists the levels asked for', async () => {
    host.maxLevel.set(4);
    await settle();

    expect(links()).toHaveLength(5);
  });

  it('marks the section in view as the page scrolls', async () => {
    const atTop = current();
    await scrollTo(SECTION_HEIGHT - 5);
    const second = current();
    await scrollTo(SECTION_HEIGHT * 3 - 100);

    expect(atTop).toBe('Getting there');
    expect(second).toBe('By ferry');
    expect(current()).toBe('By ferry');
    expect(host.actives).toEqual(['travel', 'by-ferry']);
  });

  it('marks the last section at the end of the page', async () => {
    await scrollTo(5 * SECTION_HEIGHT - VIEW_HEIGHT);

    expect(current()).toBe('Où manger ?');
  });

  it('counts a heading as reached once it is below a sticky header', async () => {
    host.offset.set(60);
    await settle();

    await scrollTo(SECTION_HEIGHT - 70);

    expect(current()).toBe('By ferry');
  });

  it('goes to a heading on click, with focus and the address following', async () => {
    host.offset.set(60);
    await settle();

    links()[1].click();
    await settle();

    expect(article().scrollTop).toBe(SECTION_HEIGHT - 60);
    expect(document.activeElement?.id).toBe('by-ferry');
    expect(location.hash).toBe('#by-ferry');
    expect(current()).toBe('By ferry');
  });

  it('keeps the heading clicked marked until the user scrolls', async () => {
    links()[1].click();
    await scrollTo(0, false);
    const held = current();
    await scrollTo(10);

    expect(held).toBe('By ferry');
    expect(current()).toBe('Getting there');
  });

  it('leaves a modified click to the browser', () => {
    const event = new MouseEvent('click', {
      bubbles: true,
      cancelable: true,
      ctrlKey: true,
    });
    // Stops the test page from navigating, after the component has had its say
    let prevented = true;
    fixture.nativeElement.addEventListener('click', (e: Event) => {
      prevented = e.defaultPrevented;
      e.preventDefault();
    });

    links()[1].dispatchEvent(event);

    expect(prevented).toBe(false);
  });

  it('keeps up with headings as they change', async () => {
    host.sections.update(sections => [...sections, { level: 2, title: 'Packing' }]);
    await settle();
    const added = links().at(-1)?.textContent?.trim();
    host.sections.set([]);
    await settle();

    expect(added).toBe('Packing');
    expect(fixture.nativeElement.querySelector('nav')).toBeNull();
  });
});
