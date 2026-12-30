import { axe } from 'vitest-axe';

import { Component, type TemplateRef, computed, signal, viewChild } from '@angular/core';
import { type ComponentFixture, TestBed } from '@angular/core/testing';

import { type DataTableColumn, DataTableComponent } from './data-table.component';

interface Hike {
  id: number;
  trail: string;
  km: number;
}

const HIKES: Hike[] = [
  { id: 1, trail: 'Ridge', km: 12 },
  { id: 2, trail: 'Lake', km: 8.5 },
];

@Component({
  imports: [DataTableComponent],
  template: `
    <ng-template
      #footer
      let-col
      let-value="value">
      <strong>{{ col.label }}: {{ value }}</strong>
    </ng-template>
    <ea-data-table
      aria-label="Hikes"
      trackBy="id"
      [columns]="columns()"
      [data]="data()"
      [selectable]="selectable()"
      [navigable]="navigable()" />
  `,
})
class HostComponent {
  readonly template = viewChild.required<
    TemplateRef<{
      $implicit: DataTableColumn<Hike>;
      value: string | number | undefined;
    }>
  >('footer');
  readonly data = signal(HIKES);
  readonly footers = signal<Partial<Record<string, string | number>>>({});
  readonly templated = signal(false);
  readonly selectable = signal(false);
  readonly navigable = signal(false);
  readonly columns = computed<DataTableColumn<Hike>[]>(() => [
    { key: 'trail', label: 'Trail', footer: this.footers()['trail'] },
    {
      key: 'km',
      label: 'Distance',
      align: 'right',
      pin: 'end',
      format: value => `${value} km`,
      footer: this.footers()['km'],
      ...(this.templated() && { footerTemplate: this.template() }),
    },
  ]);
}

describe('DataTableComponent footer', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;

  function footerCells(): HTMLElement[] {
    return Array.from(fixture.nativeElement.querySelectorAll('tfoot td'));
  }

  function footerText(): (string | undefined)[] {
    return footerCells().map(cell => cell.textContent?.trim());
  }

  function press(key: string, init: KeyboardEventInit = {}): void {
    document.activeElement?.dispatchEvent(
      new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, ...init }),
    );
    fixture.detectChanges();
  }

  beforeEach(() => {
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    document.body.appendChild(fixture.nativeElement);
    fixture.detectChanges();
  });

  afterEach(() => {
    fixture.nativeElement.remove();
    fixture.destroy();
  });

  it('has no footer row while no column has a footer', () => {
    expect(fixture.nativeElement.querySelector('tfoot')).toBeNull();
  });

  it('formats a number and shows text as it is', () => {
    host.footers.set({ trail: 'Total', km: 20.5 });
    fixture.detectChanges();

    expect(footerText()).toEqual(['Total', '20.5 km']);
  });

  it('shows a footer of zero, and one over an empty table', () => {
    host.data.set([]);
    host.footers.set({ km: 0 });
    fixture.detectChanges();

    expect(footerText()).toEqual(['', '0 km']);
  });

  it('draws a footer template with its column and value', () => {
    host.footers.set({ km: 20.5 });
    host.templated.set(true);
    fixture.detectChanges();

    expect(footerCells()[1].querySelector('strong')?.textContent).toBe('Distance: 20.5');
  });

  it('lines up with the selection, alignment and pinning of the columns', () => {
    host.footers.set({ km: 20.5 });
    host.selectable.set(true);
    fixture.detectChanges();

    const cells = footerCells();

    expect(cells).toHaveLength(3);
    expect(cells[0].classList).toContain('ea-data-table__cell--select');
    expect(cells[2].classList).toContain('ea-data-table__cell--align-right');
    expect(cells[2].classList).toContain('ea-data-table__cell--pinned');
  });

  it('is the last row of a navigable grid', () => {
    host.footers.set({ km: 20.5 });
    host.navigable.set(true);
    fixture.detectChanges();
    fixture.nativeElement.querySelector('th').focus();

    press('End', { ctrlKey: true });
    const last = document.activeElement;
    press('ArrowUp');
    const above = document.activeElement;

    expect(last).toBe(footerCells()[1]);
    expect(above?.textContent?.trim()).toBe('8.5 km');
  });

  it('gives up its focus stop when it goes', () => {
    host.footers.set({ km: 20.5 });
    host.navigable.set(true);
    fixture.detectChanges();
    footerCells()[1].focus();
    fixture.detectChanges();

    host.footers.set({});
    fixture.detectChanges();

    const stops = fixture.nativeElement.querySelectorAll('[data-ea-cell][tabindex="0"]');
    expect(stops).toHaveLength(1);
    expect(stops[0].textContent.trim()).toBe('8.5 km');
  });

  it.each([false, true])('has no axe violations, navigable %s', async navigable => {
    host.footers.set({ trail: 'Total', km: 20.5 });
    host.selectable.set(true);
    host.navigable.set(navigable);
    fixture.detectChanges();

    const results = await axe(fixture.nativeElement as HTMLElement);

    expect(results).toHaveNoViolations();
  });
});
