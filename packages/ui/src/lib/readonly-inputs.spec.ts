import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { BreadcrumbsComponent } from './breadcrumbs/breadcrumbs.component';
import { DataTableComponent } from './data-table/data-table.component';
import { DropdownComponent } from './dropdown/dropdown.component';
import { LineChartComponent } from './line-chart/line-chart.component';
import { SegmentedComponent } from './segmented/segmented.component';
import { TimelineComponent } from './timeline/timeline.component';

/** Strict templates compile this only while the inputs, and the lists inside their items, accept read-only arrays. */
@Component({
  imports: [
    BreadcrumbsComponent,
    DataTableComponent,
    DropdownComponent,
    LineChartComponent,
    SegmentedComponent,
    TimelineComponent,
  ],
  template: `
    <ea-breadcrumbs [items]="places" />
    <ea-timeline [items]="steps" />
    <ea-segmented
      aria-label="Season"
      [options]="seasons" />
    <ea-dropdown
      aria-label="Season"
      [options]="groups" />
    <ea-data-table
      [columns]="columns"
      [data]="rows" />
    <ea-line-chart
      aria-label="Rainfall"
      [series]="series" />
  `,
})
class ReadonlyHostComponent {
  readonly places = [{ label: 'Trailhead' }, { label: 'Summit' }] as const;
  readonly steps = [{ heading: 'Trailhead' }, { heading: 'Summit' }] as const;
  readonly seasons = [
    { value: 'spring', label: 'Spring' },
    { value: 'autumn', label: 'Autumn' },
  ] as const;
  readonly groups = [{ label: 'Mild', options: this.seasons }] as const;
  readonly columns = [{ key: 'label', label: 'Place' }] as const;
  readonly rows: readonly Record<string, unknown>[] = this.places;
  readonly series = [{ name: 'Rain', data: [3, 5, null] }] as const;
}

describe('List inputs', () => {
  it('render read-only arrays', () => {
    const fixture = TestBed.createComponent(ReadonlyHostComponent);

    fixture.detectChanges();

    const element: HTMLElement = fixture.nativeElement;
    expect(element.querySelector('ea-timeline')?.textContent).toContain('Summit');
    expect(element.querySelector('ea-data-table')?.textContent).toContain('Trailhead');
  });
});
