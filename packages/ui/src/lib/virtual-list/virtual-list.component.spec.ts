import { Component, signal, viewChild } from '@angular/core';
import { type ComponentFixture, TestBed } from '@angular/core/testing';

import { VirtualListComponent } from './virtual-list.component';

interface Row {
  id: number;
  label: string;
}

const ROWS: Row[] = Array.from({ length: 1000 }, (_, i) => ({
  id: i,
  label: `Row ${i}`,
}));

@Component({
  imports: [VirtualListComponent],
  template: `
    <ea-virtual-list
      [items]="items()"
      [itemHeight]="40"
      [viewportHeight]="200"
      [overscan]="2"
      [aria-label]="ariaLabel()"
      [ariaLabel]="legacyAriaLabel()">
      <ng-template
        #item
        let-row
        let-i="index">
        <div
          class="row"
          [attr.data-row-index]="i">
          {{ row.label }}
        </div>
      </ng-template>
    </ea-virtual-list>
  `,
})
class HostComponent {
  readonly list = viewChild.required(VirtualListComponent);
  items = signal<readonly Row[]>(ROWS);
  ariaLabel = signal<string | undefined>(undefined);
  legacyAriaLabel = signal<string | undefined>(undefined);
}

@Component({
  imports: [VirtualListComponent],
  template: `
    <ea-virtual-list
      role="listbox"
      [aria-label]="ariaLabel()"
      [items]="[]"
      [itemHeight]="40"
      [viewportHeight]="200">
      <ng-template #item />
    </ea-virtual-list>
    <ea-virtual-list
      role="listbox"
      [attr.aria-label]="'Bound name'"
      [items]="[]"
      [itemHeight]="40"
      [viewportHeight]="200">
      <ng-template #item />
    </ea-virtual-list>
  `,
})
class ListboxHostComponent {
  ariaLabel = signal<string | undefined>('Search results');
}

describe('VirtualListComponent', () => {
  let fixture: ComponentFixture<HostComponent>;

  function getViewport(): HTMLElement {
    return fixture.nativeElement.querySelector('.ea-virtual-list__viewport');
  }

  function getRenderedRowIndexes(): number[] {
    return Array.from(fixture.nativeElement.querySelectorAll('.row')).map(el =>
      Number((el as HTMLElement).dataset['rowIndex']),
    );
  }

  function scrollTo(top: number): void {
    const vp = getViewport();
    vp.scrollTop = top;
    vp.dispatchEvent(new Event('scroll'));
    fixture.detectChanges();
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HostComponent],
    }).compileComponents();
    fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
  });

  it('mounts only the visible window plus overscan', () => {
    const rendered = getRenderedRowIndexes();

    // viewport 200 / itemHeight 40 is 5 visible rows; at the top, start=0 and end=5+overscan 2
    expect(rendered).toEqual([0, 1, 2, 3, 4, 5, 6]);
  });

  it('reserves the full scroll extent via the spacer', () => {
    const spacer = fixture.nativeElement.querySelector(
      '.ea-virtual-list__spacer',
    ) as HTMLElement;

    expect(spacer.style.height).toBe('40000px'); // 1000 rows * 40px
  });

  it('updates the rendered window when scrolled', () => {
    scrollTo(400); // 10 rows down

    const rendered = getRenderedRowIndexes();
    // firstVisible 10, lastVisible 15; with overscan 2, start=8 and end=17
    expect(rendered).toEqual([8, 9, 10, 11, 12, 13, 14, 15, 16]);
  });

  it('clamps the window to the list bounds at the very end', () => {
    scrollTo(40_000 - 200); // last 200px of scroll

    const rendered = getRenderedRowIndexes();
    // firstVisible 995, lastVisible 1000; end clamps to the 1000-row bound
    expect(rendered[rendered.length - 1]).toBe(999);
    expect(rendered).toContain(995);
  });

  it('positions each rendered row at index * itemHeight', () => {
    scrollTo(400);

    const row10 = fixture.nativeElement.querySelector(
      '[data-row-index="10"]',
    ) as HTMLElement;
    const wrapper = row10.parentElement as HTMLElement;

    expect(wrapper.style.top).toBe('400px');
    expect(wrapper.style.height).toBe('40px');
  });

  it('handles an empty items list', () => {
    fixture.componentInstance.items.set([]);
    fixture.detectChanges();

    expect(getRenderedRowIndexes()).toEqual([]);
    const spacer = fixture.nativeElement.querySelector(
      '.ea-virtual-list__spacer',
    ) as HTMLElement;
    expect(spacer.style.height).toBe('0px');
  });

  describe('scrollToIndex', () => {
    it('scrolls the viewport so the given row sits at the top', () => {
      fixture.componentInstance.list().scrollToIndex(25);

      expect(getViewport().scrollTop).toBe(25 * 40);
    });

    it('clamps an index before the first row to the top of the list', () => {
      scrollTo(400);

      fixture.componentInstance.list().scrollToIndex(-5);

      expect(getViewport().scrollTop).toBe(0);
    });

    it('clamps an index past the last row to the last row', () => {
      fixture.componentInstance.list().scrollToIndex(5000);

      expect(getViewport().scrollTop).toBe(999 * 40);
    });
  });

  describe('Viewport accessibility', () => {
    it('keeps the viewport keyboard-focusable but unlabelled by default', () => {
      expect(getViewport().getAttribute('tabindex')).toBe('0');
      expect(getViewport().hasAttribute('role')).toBe(false);
      expect(getViewport().hasAttribute('aria-label')).toBe(false);
    });

    it('names the viewport as a keyboard-focusable region when aria-label is set', () => {
      fixture.componentInstance.ariaLabel.set('Search results');

      fixture.detectChanges();

      expect(getViewport().getAttribute('tabindex')).toBe('0');
      expect(getViewport().getAttribute('role')).toBe('region');
      expect(getViewport().getAttribute('aria-label')).toBe('Search results');
    });

    it('still names the viewport from the former ariaLabel input', () => {
      fixture.componentInstance.legacyAriaLabel.set('Search results');

      fixture.detectChanges();

      expect(getViewport().getAttribute('role')).toBe('region');
      expect(getViewport().getAttribute('aria-label')).toBe('Search results');
    });

    it('prefers aria-label over the former ariaLabel input', () => {
      fixture.componentInstance.ariaLabel.set('Search results');
      fixture.componentInstance.legacyAriaLabel.set('Old name');

      fixture.detectChanges();

      expect(getViewport().getAttribute('aria-label')).toBe('Search results');
    });
  });
});

describe('VirtualListComponent with a role of its own', () => {
  let fixture: ComponentFixture<ListboxHostComponent>;

  function getLists(): HTMLElement[] {
    return Array.from(fixture.nativeElement.querySelectorAll('ea-virtual-list'));
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListboxHostComponent],
    }).compileComponents();
    fixture = TestBed.createComponent(ListboxHostComponent);
    fixture.detectChanges();
  });

  it('carries the name itself instead of its viewport', () => {
    const [list] = getLists();
    const viewport = list.querySelector('.ea-virtual-list__viewport');

    expect(list.getAttribute('aria-label')).toBe('Search results');
    expect(viewport?.hasAttribute('role')).toBe(false);
    expect(viewport?.hasAttribute('aria-label')).toBe(false);
  });

  it('follows a name that changes or goes away', () => {
    fixture.componentInstance.ariaLabel.set('Matches');
    fixture.detectChanges();

    expect(getLists()[0].getAttribute('aria-label')).toBe('Matches');

    fixture.componentInstance.ariaLabel.set(undefined);
    fixture.detectChanges();

    expect(getLists()[0].hasAttribute('aria-label')).toBe(false);
  });

  it('keeps a name bound straight to the host attribute', () => {
    expect(getLists()[1].getAttribute('aria-label')).toBe('Bound name');
  });
});
