import { type ComponentFixture, TestBed } from '@angular/core/testing';

import { type ChartPointEvent, type ChartSeries } from '../chart/chart';
import { LineChartComponent } from './line-chart.component';

const SERIES: ChartSeries[] = [
  { name: 'Walking', data: [10, 20, null, 30] },
  { name: 'Cycling', data: [5, null, null, 15] },
  { name: 'Swimming', data: [1, 2, null, 3] },
];

describe('LineChartComponent stacked', () => {
  let fixture: ComponentFixture<LineChartComponent>;

  function queryAll<T extends Element>(selector: string): T[] {
    return Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll<T>(selector),
    );
  }

  function plot(): HTMLElement {
    return fixture.nativeElement.querySelector('.ea-line-chart__plot');
  }

  function press(key: string): void {
    plot().dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
    fixture.detectChanges();
  }

  /** Height of each of a series' points above the baseline, by share of the first's. */
  function heights(series: number): number[] {
    const baseline = Number(
      fixture.nativeElement.querySelector('.ea-line-chart__baseline').getAttribute('y1'),
    );
    return Array.from(
      queryAll('.ea-line-chart__series')[series].querySelectorAll('circle'),
    ).map(point => baseline - Number(point.getAttribute('cy')));
  }

  beforeEach(() => {
    fixture = TestBed.createComponent(LineChartComponent);
    fixture.componentRef.setInput('labels', ['Mon', 'Tue', 'Wed', 'Thu']);
    fixture.componentRef.setInput('series', SERIES);
    fixture.componentRef.setInput('stacked', true);
    document.body.appendChild(fixture.nativeElement);
    fixture.detectChanges();
    document.elementFromPoint = () =>
      fixture.nativeElement.querySelector('.ea-line-chart__anchor');
  });

  afterEach(() => {
    fixture.nativeElement.remove();
    fixture.destroy();
    document.querySelectorAll('.ea-tooltip').forEach(tip => tip.remove());
  });

  it('draws each series on top of the ones before it', () => {
    const unit = heights(0)[0] / 10;

    expect(heights(0).map(height => Math.round(height / unit))).toEqual([10, 20, 30]);
    expect(heights(1).map(height => Math.round(height / unit))).toEqual([15, 45]);
    expect(heights(2).map(height => Math.round(height / unit))).toEqual([16, 22, 48]);
  });

  it('fills each area down to the one beneath it, without needing showArea', () => {
    const [walking, cycling] = queryAll('.ea-line-chart__series').map(series =>
      Array.from(series.querySelectorAll('.ea-line-chart__area')).map(area =>
        area.getAttribute('d')!,
      ),
    );
    const top = queryAll('.ea-line-chart__series')[0]
      .querySelector('.ea-line-chart__line')!
      .getAttribute('d')!;
    const [from, to] = top.slice(1).split('L');

    expect(walking).toHaveLength(2);
    expect(cycling[0]).toContain(`L${to}L${from}Z`);
  });

  it('breaks the stack only where no series has a value', () => {
    const lines = queryAll('.ea-line-chart__series').map(
      series => series.querySelectorAll('.ea-line-chart__line').length,
    );

    expect(lines).toEqual([2, 2, 2]);
  });

  it('gives each series and the total in the tooltip and to screen readers', () => {
    plot().focus();
    fixture.detectChanges();
    const rows = Array.from(document.querySelectorAll('.ea-line-chart__tooltip-row')).map(
      row =>
        Array.from(row.children)
          .slice(1)
          .map(cell => cell.textContent)
          .join(' '),
    );
    const live = fixture.nativeElement.querySelector('.ea-line-chart__live');

    expect(rows).toEqual(['Walking 10', 'Cycling 5', 'Swimming 1', 'Total 16']);
    expect(live.textContent.trim()).toBe('Walking, Mon: 10. Total, Mon: 16');
  });

  it('adds the total to the hidden table', () => {
    const cells = queryAll('.ea-line-chart__table tr').map(row =>
      Array.from(row.children).map(cell => cell.textContent?.trim()),
    );

    expect(cells).toEqual([
      ['Category', 'Walking', 'Cycling', 'Swimming', 'Total'],
      ['Mon', '10', '5', '1', '16'],
      ['Tue', '20', '–', '2', '22'],
      ['Wed', '–', '–', '–', '–'],
      ['Thu', '30', '15', '3', '48'],
    ]);
  });

  it('reports a series’ own value, not where it stands in the stack', () => {
    const clicks: ChartPointEvent[] = [];
    fixture.componentInstance.pointClick.subscribe(event => clicks.push(event));

    plot().focus();
    press('ArrowDown');
    press('Enter');

    expect(clicks[0]).toMatchObject({ seriesName: 'Cycling', value: 5 });
  });

  it('picks the area under the pointer', () => {
    const svg = queryAll<SVGSVGElement>('.ea-line-chart__svg')[0];
    vi.spyOn(svg, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 480, 240));
    const points = queryAll('.ea-line-chart__series').map(
      series =>
        series.querySelectorAll('circle')[series.querySelectorAll('circle').length - 1],
    );
    const at = (series: number, name: string) =>
      Number(points[series].getAttribute(name));
    const over = (clientY: number): string | null | undefined => {
      svg.dispatchEvent(
        new PointerEvent('pointermove', { bubbles: true, clientX: at(0, 'cx'), clientY }),
      );
      fixture.detectChanges();
      return document.querySelector(
        '.ea-line-chart__tooltip-row--active .ea-line-chart__tooltip-name',
      )?.textContent;
    };

    // Just under the lowest line, just over it, and above the whole stack
    const found = [over(at(0, 'cy') + 40), over(at(0, 'cy') - 2), over(at(2, 'cy') - 8)];

    expect(found).toEqual(['Walking', 'Cycling', 'Swimming']);
  });

  it('rests on zero and fits the tallest stack', () => {
    const ticks = queryAll('.ea-line-chart__axis--y').map(tick =>
      Number(tick.textContent?.trim()),
    );

    expect(Math.min(...ticks)).toBe(0);
    expect(Math.max(...ticks)).toBeGreaterThanOrEqual(48);
  });
});
