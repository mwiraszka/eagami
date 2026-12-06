import { axe } from 'vitest-axe';

import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { TreemapComponent, type TreemapItem } from './treemap.component';

@Component({
  imports: [TreemapComponent],
  template: `<ea-treemap
    [data]="data"
    [colorByChange]="colorByChange" />`,
})
class HostComponent {
  data: TreemapItem[] = [
    { label: 'Stocks', value: 60, change: 1.5 },
    { label: 'Bonds', value: 25, change: -0.4 },
    { label: 'Cash', value: 15 },
  ];
  colorByChange = false;
}

describe('TreemapComponent a11y', () => {
  async function render(setup?: (host: HostComponent) => void) {
    await TestBed.configureTestingModule({
      imports: [HostComponent],
    }).compileComponents();
    const fixture = TestBed.createComponent(HostComponent);
    setup?.(fixture.componentInstance);
    fixture.detectChanges();
    return { fixture, el: fixture.nativeElement as HTMLElement };
  }

  it('has no detectable violations in the default state', async () => {
    const { el } = await render();

    const results = await axe(el);

    expect(results).toHaveNoViolations();
  });

  it('has no detectable violations with a tile highlighted', async () => {
    const { fixture, el } = await render();
    el.querySelector('.ea-treemap__plot')!.dispatchEvent(new FocusEvent('focus'));
    fixture.detectChanges();

    const results = await axe(el);

    expect(results).toHaveNoViolations();
  });

  it('has no detectable violations when colored by change', async () => {
    const { el } = await render(host => (host.colorByChange = true));

    const results = await axe(el);

    expect(results).toHaveNoViolations();
  });

  it('has no detectable violations in the empty state', async () => {
    const { el } = await render(host => (host.data = []));

    const results = await axe(el);

    expect(results).toHaveNoViolations();
  });
});
