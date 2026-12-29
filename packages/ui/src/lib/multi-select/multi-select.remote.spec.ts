import { axe } from 'vitest-axe';

import { Component, signal, viewChild } from '@angular/core';
import { type ComponentFixture, TestBed } from '@angular/core/testing';

import { revealPopoverSurfaces } from '../../test-setup';
import type { SelectOption } from '../select-option';
import { MultiSelectComponent } from './multi-select.component';

const ALL: SelectOption[] = [
  { value: 'oslo', label: 'Oslo' },
  { value: 'lima', label: 'Lima' },
  { value: 'cairo', label: 'Cairo' },
];

// Filters nothing itself, as a server's fuzzy match may not contain the text typed
@Component({
  imports: [MultiSelectComponent],
  template: `
    <ea-multi-select
      label="City"
      [searchable]="searchable()"
      [remoteSearch]="remote()"
      [loading]="loading()"
      [options]="options()"
      [(value)]="value"
      (searched)="onSearched($event)" />
  `,
})
class HostComponent {
  readonly field = viewChild.required(MultiSelectComponent);
  readonly searchable = signal(true);
  readonly remote = signal(true);
  readonly loading = signal(false);
  readonly options = signal<readonly SelectOption[]>(ALL);
  readonly value = signal<readonly string[]>([]);
  readonly searches: string[] = [];

  onSearched(text: string): void {
    this.searches.push(text);
    if (this.remote()) {
      this.options.set([]);
      this.loading.set(true);
    }
  }

  arrive(...options: SelectOption[]): void {
    this.options.set(options);
    this.loading.set(false);
  }
}

describe('MultiSelectComponent with options from a server', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;

  function trigger(): HTMLElement {
    return fixture.nativeElement.querySelector('.ea-multi-select__trigger');
  }

  function search(): HTMLInputElement {
    return document.querySelector<HTMLInputElement>('.ea-multi-select__search-input')!;
  }

  function labels(): (string | undefined)[] {
    return Array.from(
      document.querySelectorAll(
        '.ea-multi-select__option:not(.ea-multi-select__option--select-all)',
      ),
    ).map(option => option.textContent?.trim());
  }

  function status(): string {
    return fixture.nativeElement
      .querySelector('.ea-multi-select__status')
      .textContent.trim();
  }

  function type(text: string): void {
    search().value = text;
    search().dispatchEvent(new Event('input', { bubbles: true }));
    fixture.detectChanges();
  }

  function press(key: string): void {
    search().dispatchEvent(
      new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }),
    );
    fixture.detectChanges();
  }

  function arrive(...options: SelectOption[]): void {
    host.arrive(...options);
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

  it('reports the text as it is typed, and its clearing on close', () => {
    trigger().click();
    fixture.detectChanges();

    type('os');
    press('Escape');

    expect(host.searches).toEqual(['os', '']);
  });

  it('reports nothing for a list closed without a search', () => {
    trigger().click();
    fixture.detectChanges();

    press('Escape');

    expect(host.searches).toEqual([]);
  });

  it('shows and announces that options are loading', async () => {
    trigger().click();
    fixture.detectChanges();
    type('os');
    revealPopoverSurfaces();

    const surface = document.querySelector<HTMLElement>('.ea-popover__surface')!;
    const results = await axe(surface);

    expect(surface.getAttribute('aria-busy')).toBe('true');
    expect(surface.querySelector('ea-spinner')).not.toBeNull();
    expect(surface.querySelector('.ea-multi-select__empty')).toBeNull();
    expect(status()).toBe('Loading results');
    expect(results).toHaveNoViolations();
  });

  it('lists what comes back as it is, and says when that is nothing', () => {
    trigger().click();
    fixture.detectChanges();
    type('capital of norway');

    arrive(ALL[0]);
    const listed = labels();
    const announced = status();
    arrive();

    expect(listed).toEqual(['Oslo']);
    expect(announced).toBe('');
    expect(status()).toBe('No matches');
  });

  it('filters the options itself without remoteSearch', () => {
    host.remote.set(false);
    trigger().click();
    fixture.detectChanges();

    type('li');

    expect(labels()).toEqual(['Lima']);
    expect(host.searches).toEqual(['li']);
  });

  it('keeps chosen options that later searches leave out', () => {
    trigger().click();
    fixture.detectChanges();
    type('lim');
    arrive(ALL[1]);
    press('Enter');
    type('os');
    arrive(ALL[0]);
    press('Enter');
    arrive(ALL[2]);

    const chips = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll('.ea-tag__label'),
    ).map(chip => chip.textContent?.trim());

    expect(host.value()).toEqual(['lima', 'oslo']);
    expect(chips).toEqual(['Lima', 'Oslo']);
    expect(host.searches).toEqual(['lim', '', 'os', '']);
  });

  it('removes a chosen option that is not among those listed', () => {
    host.value.set(['lima', 'oslo']);
    fixture.detectChanges();
    arrive(ALL[2]);

    fixture.nativeElement.querySelector('.ea-tag__remove').click();
    fixture.detectChanges();

    expect(host.value()).toEqual(['oslo']);
  });
});
