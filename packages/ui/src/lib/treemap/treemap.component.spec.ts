import { type ComponentFixture, TestBed } from '@angular/core/testing';

import {
  TreemapComponent,
  type TreemapItem,
  type TreemapTileEvent,
} from './treemap.component';

const DATA: TreemapItem[] = [
  { label: 'Bonds', value: 20, change: 2 },
  { label: 'Stocks', value: 50, change: -4 },
  { label: 'Cash', value: 10 },
  { label: 'Gold', value: 0, change: 1 },
  { label: 'Crypto', value: NaN },
  { label: 'Property', value: 20, change: -1 },
];

describe('TreemapComponent', () => {
  let fixture: ComponentFixture<TreemapComponent>;
  let el: HTMLElement;

  function query<T extends Element>(selector: string): T | null {
    return el.querySelector<T>(selector);
  }

  function queryAll(selector: string): Element[] {
    return Array.from(el.querySelectorAll(selector));
  }

  function plot(): HTMLElement {
    return query<HTMLElement>('.ea-treemap__plot')!;
  }

  function tiles(): SVGGElement[] {
    return queryAll('.ea-treemap__tile') as SVGGElement[];
  }

  function rects(): SVGRectElement[] {
    return queryAll('.ea-treemap__rect') as SVGRectElement[];
  }

  function box(rect: Element): number[] {
    return ['x', 'y', 'width', 'height'].map(name => Number(rect.getAttribute(name)));
  }

  function texts(selector: string): (string | undefined)[] {
    return queryAll(selector).map(node => node.textContent?.trim());
  }

  function live(): string | undefined {
    return query('.ea-treemap__live')?.textContent?.trim();
  }

  function press(key: string): KeyboardEvent {
    const event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true });
    plot().dispatchEvent(event);
    fixture.detectChanges();
    return event;
  }

  function set(name: string, value: unknown): void {
    fixture.componentRef.setInput(name, value);
    fixture.detectChanges();
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TreemapComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TreemapComponent);
    fixture.componentRef.setInput('data', DATA);
    fixture.detectChanges();
    el = fixture.nativeElement;

    // happy-dom cannot hit-test, so report the tooltip anchor as the topmost element
    // rather than letting the tooltip's occlusion check hide every bubble
    document.elementFromPoint = () => el.querySelector('.ea-treemap__anchor');
  });

  afterEach(() => {
    document.querySelectorAll('.ea-tooltip').forEach(tip => tip.remove());
  });

  describe('Rendering', () => {
    it('draws a tile for every item with a positive value, largest first', () => {
      expect(tiles()).toHaveLength(4);

      press('Home');

      expect(live()).toBe('Stocks: 50, 50%, change -4');
    });

    it('sizes each tile by its share and fills the whole plot', () => {
      const areas = rects().map(rect => {
        const [, , width, height] = box(rect);
        return width * height;
      });
      const total = areas.reduce((sum, area) => sum + area, 0);

      expect(total).toBeCloseTo(480 * 240);
      expect(areas.map(area => area / total)).toEqual([
        expect.closeTo(0.5),
        expect.closeTo(0.2),
        expect.closeTo(0.2),
        expect.closeTo(0.1),
      ]);
    });

    it('lays the tiles out in squarified rows', () => {
      expect(rects().map(box)).toEqual([
        [0, 0, 240, 240],
        [240, 0, 192, 120],
        [240, 120, 192, 120],
        [432, 0, 48, 240],
      ]);
    });

    it('labels only the tiles the label fits, with the value beneath', () => {
      expect(texts('.ea-treemap__label')).toEqual(['Stocks', 'Bonds', 'Property']);
      expect(texts('.ea-treemap__detail')).toEqual(['50', '20', '20']);
    });

    it('omits the values when showValues is false', () => {
      set('showValues', false);

      expect(texts('.ea-treemap__label')).toHaveLength(3);
      expect(queryAll('.ea-treemap__detail')).toHaveLength(0);
    });

    it('colors by change, stronger the larger the change, and prints it signed', () => {
      set('colorByChange', true);

      expect(query('.ea-treemap')!.classList).toContain('ea-treemap--by-change');
      expect(
        tiles().map(tile => tile.style.getPropertyValue('--ea-treemap-mix')),
      ).toEqual(['100%', '50%', '25%', '0%']);
      expect(
        tiles().map(tile => tile.classList.contains('ea-treemap__tile--falling')),
      ).toEqual([true, false, true, false]);
      expect(texts('.ea-treemap__detail')).toEqual(['-4', '+2', '-1']);
    });

    it('reaches full color at changeRange', () => {
      set('colorByChange', true);
      set('changeRange', 8);

      expect(
        tiles().map(tile => tile.style.getPropertyValue('--ea-treemap-mix')),
      ).toEqual(['50%', '25%', '12.5%', '0%']);
    });

    it('paints a tile its own color unless colored by change', () => {
      set(
        'data',
        DATA.map(item => ({ ...item, color: 'var(--color-chart-4)' })),
      );

      expect(tiles()[0].style.getPropertyValue('--ea-treemap-tile-color')).toBe(
        'var(--color-chart-4)',
      );

      set('colorByChange', true);

      expect(tiles()[0].style.getPropertyValue('--ea-treemap-tile-color')).toBe('');
    });

    it('applies custom colors', () => {
      set('color', 'var(--color-chart-3)');
      set('risingColor', 'var(--color-chart-1)');
      set('fallingColor', 'var(--color-chart-2)');
      const root = query<HTMLElement>('.ea-treemap')!;

      expect(root.style.getPropertyValue('--ea-treemap-color')).toBe(
        'var(--color-chart-3)',
      );
      expect(root.style.getPropertyValue('--ea-treemap-rising-color')).toBe(
        'var(--color-chart-1)',
      );
      expect(root.style.getPropertyValue('--ea-treemap-falling-color')).toBe(
        'var(--color-chart-2)',
      );
    });

    it('applies the size and animation classes', () => {
      set('size', 'sm');
      set('animation', 'fade');
      const root = query('.ea-treemap')!;

      expect(root.classList).toContain('ea-treemap--sm');
      expect(root.classList).toContain('ea-treemap--animate-fade');
    });

    it('formats changes with formatChange and values with formatValue', () => {
      set('colorByChange', true);
      set('formatValue', (value: number) => `$${value}`);
      set('formatChange', (change: number) => `${change}%`);
      press('Home');

      expect(texts('.ea-treemap__detail')).toEqual(['-4%', '+2%', '-1%']);
      expect(live()).toBe('Stocks: $50, 50%, change -4%');
    });
  });

  describe('Empty state', () => {
    it('shows the localized no-data message when no item has a positive value', () => {
      set('data', [{ label: 'Cash', value: 0 }]);
      const empty = query('.ea-treemap__empty')!;

      expect(empty.textContent?.trim()).toBe('No data');
      expect(empty.getAttribute('role')).toBe('img');
      expect(empty.getAttribute('aria-label')).toBe('Treemap');
      expect(plot()).toBeNull();
    });
  });

  describe('ARIA', () => {
    it('exposes the plot as a focusable group named "Treemap" by default', () => {
      expect(plot().getAttribute('role')).toBe('group');
      expect(plot().getAttribute('tabindex')).toBe('0');
      expect(plot().getAttribute('aria-label')).toBe('Treemap');
    });

    it('takes its name from aria-label', () => {
      set('aria-label', 'Allocation');

      expect(plot().getAttribute('aria-label')).toBe('Allocation');
    });

    it('prefers aria-labelledby over aria-label', () => {
      set('aria-label', 'Allocation');

      set('aria-labelledby', 'allocation-title');

      expect(plot().getAttribute('aria-labelledby')).toBe('allocation-title');
      expect(plot().hasAttribute('aria-label')).toBe(false);
    });

    it('carries every item in the data table, with a dash where it has no value', () => {
      const headers = texts('.ea-treemap__table thead th');
      const rows = queryAll('.ea-treemap__table tbody tr').map(row =>
        Array.from(row.children).map(cell => cell.textContent?.trim()),
      );

      expect(headers).toEqual(['Category', 'Value', 'Share', 'Change']);
      expect(rows).toEqual([
        ['Bonds', '20', '20%', '+2'],
        ['Stocks', '50', '50%', '-4'],
        ['Cash', '10', '10%', '–'],
        ['Gold', '0', '–', '+1'],
        ['Crypto', '–', '–', '–'],
        ['Property', '20', '20%', '-1'],
      ]);
    });

    it('leaves out the change column when no item has a change', () => {
      set(
        'data',
        DATA.map(({ label, value }) => ({ label, value })),
      );

      expect(texts('.ea-treemap__table thead th')).toEqual([
        'Category',
        'Value',
        'Share',
      ]);
    });
  });

  describe('Keyboard', () => {
    it('highlights the largest tile on focus', () => {
      plot().dispatchEvent(new FocusEvent('focus'));
      fixture.detectChanges();

      expect(live()).toBe('Stocks: 50, 50%, change -4');
    });

    it('steps through the tiles from largest to smallest, stopping at either end', () => {
      press('ArrowRight');
      press('ArrowRight');

      expect(live()).toBe('Bonds: 20, 20%, change +2');

      press('ArrowDown');
      press('ArrowRight');
      press('ArrowRight');

      expect(live()).toBe('Cash: 10, 10%');

      press('ArrowLeft');

      expect(live()).toBe('Property: 20, 20%, change -1');

      press('ArrowUp');
      press('ArrowUp');
      press('ArrowUp');

      expect(live()).toBe('Stocks: 50, 50%, change -4');
    });

    it('jumps to the largest and smallest tiles with Home and End', () => {
      press('End');

      expect(live()).toBe('Cash: 10, 10%');

      press('Home');

      expect(live()).toBe('Stocks: 50, 50%, change -4');
    });

    it('dims every tile but the highlighted one', () => {
      press('ArrowRight');
      press('ArrowRight');

      expect(
        tiles().map(tile => tile.classList.contains('ea-treemap__tile--dimmed')),
      ).toEqual([true, false, true, true]);
    });

    it('lists the value, share, and any change in the tooltip', () => {
      const rows = () =>
        Array.from(document.querySelectorAll('.ea-treemap__tooltip-row')).map(row =>
          Array.from(row.children)
            .map(cell => cell.textContent?.trim())
            .join(' '),
        );
      press('ArrowRight');
      press('ArrowRight');

      expect(
        document.querySelector('.ea-treemap__tooltip-title')?.textContent?.trim(),
      ).toBe('Bonds');
      expect(rows()).toEqual(['Value 20', 'Share 20%', 'Change +2']);

      press('End');

      expect(rows()).toEqual(['Value 10', 'Share 10%']);
    });

    it('clears the highlight on Escape', () => {
      press('ArrowRight');
      press('Escape');

      expect(live()).toBe('');
      expect(document.querySelector('.ea-tooltip')).toBeNull();
    });

    it('ignores unrelated keys', () => {
      press('ArrowRight');
      const event = press('a');

      expect(event.defaultPrevented).toBe(false);
      expect(live()).toBe('Stocks: 50, 50%, change -4');
    });
  });

  describe('Outputs', () => {
    it('emits tileClick for the highlighted tile on Enter', () => {
      const clicks: TreemapTileEvent[] = [];
      fixture.componentInstance.tileClick.subscribe(e => clicks.push(e));
      press('ArrowRight');
      press('ArrowRight');

      press('Enter');
      press('End');
      press(' ');

      expect(clicks).toEqual([
        { index: 0, label: 'Bonds', value: 20, share: 20, change: 2 },
        { index: 2, label: 'Cash', value: 10, share: 10, change: null },
      ]);
    });

    it('emits activeTileChange as the highlight moves and clears', () => {
      const changes: (TreemapTileEvent | null)[] = [];
      fixture.componentInstance.activeTileChange.subscribe(e => changes.push(e));

      press('ArrowRight');
      press('ArrowRight');
      press('Escape');

      expect(changes.map(c => c?.label ?? null)).toEqual(['Stocks', 'Bonds', null]);
    });
  });

  describe('Pointer', () => {
    function svg(): SVGSVGElement {
      return query<SVGSVGElement>('.ea-treemap__svg')!;
    }

    function pointer(type: string, x: number, y: number): void {
      svg().dispatchEvent(
        new MouseEvent(type, { clientX: x, clientY: y, bubbles: true }),
      );
      fixture.detectChanges();
    }

    it('highlights the tile under the pointer', () => {
      pointer('pointermove', 300, 180);

      expect(live()).toBe('Property: 20, 20%, change -1');

      pointer('pointermove', 450, 100);

      expect(live()).toBe('Cash: 10, 10%');
    });

    it('emits tileClick on click and clears on pointerleave', () => {
      const clicks: TreemapTileEvent[] = [];
      fixture.componentInstance.tileClick.subscribe(e => clicks.push(e));
      pointer('pointerdown', 300, 60);

      svg().dispatchEvent(new MouseEvent('click', { bubbles: true }));
      pointer('pointerleave', 0, 0);

      expect(clicks.map(c => c.label)).toEqual(['Bonds']);
      expect(live()).toBe('');
    });
  });
});
