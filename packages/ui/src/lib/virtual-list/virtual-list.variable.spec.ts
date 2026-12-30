import { Component, signal, viewChild } from '@angular/core';
import { type ComponentFixture, TestBed } from '@angular/core/testing';

import { VirtualListComponent } from './virtual-list.component';

interface Row {
  id: number;
  height: number;
}

const VIEW_HEIGHT = 200;

function rows(count: number): Row[] {
  return Array.from({ length: count }, (_, id) => ({ id, height: 30 + (id % 4) * 20 }));
}

// The rows' real heights average 60, so an estimate of 40 is always off
@Component({
  imports: [VirtualListComponent],
  template: `
    <ea-virtual-list
      [items]="items()"
      [itemHeight]="40"
      [variableHeight]="true"
      [viewportHeight]="${VIEW_HEIGHT}"
      [overscan]="2"
      (scrollIndexChange)="firstRows.push($event)">
      <ng-template
        #item
        let-row>
        <div
          class="row"
          [attr.data-id]="row.id"
          [attr.data-height]="row.height">
        </div>
      </ng-template>
    </ea-virtual-list>
  `,
})
class HostComponent {
  readonly list = viewChild.required(VirtualListComponent);
  readonly items = signal<readonly Row[]>(rows(1000));
  readonly firstRows: number[] = [];
}

describe('VirtualListComponent with rows of different heights', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;

  function viewport(): HTMLElement {
    return fixture.nativeElement.querySelector('.ea-virtual-list__viewport');
  }

  function wrappers(): HTMLElement[] {
    return Array.from(fixture.nativeElement.querySelectorAll('.ea-virtual-list__item'));
  }

  function idOf(wrapper: HTMLElement): number {
    return Number(wrapper.querySelector<HTMLElement>('.row')?.dataset['id']);
  }

  /** Each drawn row's distance from the top of the view, by id. */
  function positions(): Map<number, number> {
    return new Map(
      wrappers().map(row => [
        idOf(row),
        parseFloat(row.style.top) - viewport().scrollTop,
      ]),
    );
  }

  function spacerHeight(): number {
    const spacer = fixture.nativeElement.querySelector('.ea-virtual-list__spacer');
    return parseFloat(spacer.style.height);
  }

  async function settle(): Promise<void> {
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  }

  async function scrollTo(top: number): Promise<void> {
    viewport().scrollTop = top;
    viewport().dispatchEvent(new Event('scroll'));
    await settle();
  }

  beforeEach(async () => {
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (
      this: HTMLElement,
    ) {
      const row = this.querySelector<HTMLElement>('.row');
      return new DOMRect(0, 0, 100, Number(row?.dataset['height'] ?? 0));
    });
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    await settle();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    fixture.destroy();
  });

  it('stacks the rows by their own heights', () => {
    const tops = wrappers().map(row => row.style.top);

    expect(tops.slice(0, 5)).toEqual(['0px', '30px', '80px', '150px', '240px']);
    expect(wrappers()[0].style.height).toBe('');
  });

  it('fills the view and draws little more than it shows', async () => {
    await scrollTo(20_000);

    const shown = [...positions()];

    expect(shown.some(([, top]) => top <= 0)).toBe(true);
    expect(shown.some(([, top]) => top >= VIEW_HEIGHT)).toBe(true);
    expect(shown.length).toBeLessThan(16);
  });

  it('corrects the length of the list as rows are measured', () => {
    // Eight rows are drawn at the height estimated, two of them past the view
    const real = rows(8).reduce((sum, { height }) => sum + height, 0);

    expect(spacerHeight()).toBe(real + (1000 - 8) * 40);
  });

  it('holds the row at the top still while those above it are measured', async () => {
    await scrollTo(20_010);

    const [first] = [...positions()].filter(([, top]) => top <= 0).slice(-1);

    expect(first[0]).toBeGreaterThan(400);
    expect(host.firstRows.at(-1)).toBe(first[0]);
    expect(first[1]).toBe(-10);
  });

  it('puts a far row exactly at the top with scrollToIndex', async () => {
    host.list().scrollToIndex(700);
    await settle();

    expect(positions().get(700)).toBe(0);
  });

  it('lets go of that row once the user scrolls', async () => {
    host.list().scrollToIndex(700);
    await settle();

    await scrollTo(viewport().scrollTop + 500);

    expect(positions().get(700)).not.toBe(0);
  });

  it('keeps the heights of the items a longer list still holds', async () => {
    const before = wrappers().map(row => row.style.top);

    host.items.update(items => [...items, { id: 1000, height: 30 }]);
    fixture.detectChanges();

    expect(wrappers().map(row => row.style.top)).toEqual(before);
    expect(spacerHeight()).toBeGreaterThan(1000 * 40);
  });
});
