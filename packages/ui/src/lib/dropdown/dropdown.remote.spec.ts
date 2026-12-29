import { axe } from 'vitest-axe';

import { Component, signal, viewChild } from '@angular/core';
import { type ComponentFixture, TestBed } from '@angular/core/testing';

import { revealPopoverSurfaces } from '../../test-setup';
import type { SelectOption } from '../select-option';
import { DropdownComponent } from './dropdown.component';

const ALL: SelectOption[] = [
  { value: 'oslo', label: 'Oslo' },
  { value: 'lima', label: 'Lima' },
  { value: 'cairo', label: 'Cairo' },
];

// Filters nothing itself, as a server's fuzzy match may not contain the text typed
@Component({
  imports: [DropdownComponent],
  template: `
    <ea-dropdown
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
  readonly field = viewChild.required(DropdownComponent);
  readonly searchable = signal(true);
  readonly remote = signal(true);
  readonly loading = signal(false);
  readonly options = signal<readonly SelectOption[]>(ALL);
  readonly value = signal('');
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

describe('DropdownComponent with options from a server', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;

  function trigger(): HTMLElement {
    return fixture.nativeElement.querySelector('.ea-dropdown__trigger');
  }

  function search(): HTMLInputElement {
    return document.querySelector<HTMLInputElement>('.ea-dropdown__search-input')!;
  }

  function labels(): (string | undefined)[] {
    return Array.from(
      document.querySelectorAll(
        '.ea-dropdown__option:not(.ea-dropdown__option--select-all)',
      ),
    ).map(option => option.textContent?.trim());
  }

  function status(): string {
    return fixture.nativeElement.querySelector('.ea-dropdown__status').textContent.trim();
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
    expect(surface.querySelector('.ea-dropdown__empty')).toBeNull();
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

  it('takes the first match with Enter once it arrives, and keeps its label', () => {
    trigger().click();
    fixture.detectChanges();
    type('os');
    arrive(ALL[0]);

    press('Enter');
    const whileLoading = trigger().textContent?.trim();
    arrive(ALL[1], ALL[2]);

    expect(host.value()).toBe('oslo');
    expect(whileLoading).toBe('Oslo');
    expect(trigger().textContent?.trim()).toBe('Oslo');
  });

  it('forgets the label once the value is cleared', () => {
    host.value.set('oslo');
    fixture.detectChanges();
    arrive(ALL[1]);

    host.value.set('');
    fixture.detectChanges();

    expect(trigger().textContent?.trim()).toBe('Select…');
  });

  it('starts the keyboard at the first option to arrive in a list without a search', () => {
    host.searchable.set(false);
    host.remote.set(false);
    host.options.set([]);
    host.loading.set(true);
    fixture.detectChanges();
    trigger().click();
    fixture.detectChanges();
    const before = status();

    arrive(...ALL);

    expect(before).toBe('Loading results');
    expect(host.field().focusedIndex()).toBe(0);
  });
});
