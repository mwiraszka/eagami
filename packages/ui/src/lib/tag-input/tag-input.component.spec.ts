import { Component, signal, viewChild } from '@angular/core';
import { type ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';

import { TagInputComponent, type TagValidator } from './tag-input.component';

@Component({
  imports: [ReactiveFormsModule, TagInputComponent],
  template: `
    <ea-tag-input
      label="Ingredients"
      hint="Anything goes"
      placeholder="Type one"
      [formControl]="control"
      [suggestions]="suggestions()"
      [maxTags]="maxTags()"
      [separators]="separators()"
      [readonly]="readonly()"
      [validateTag]="validateTag()"
      (changed)="changes.push($event)" />
    <button class="outside">Elsewhere</button>
  `,
})
class HostComponent {
  readonly field = viewChild.required(TagInputComponent);
  readonly control = new FormControl<readonly string[] | null>(['Basil'], {
    validators: Validators.required,
  });
  readonly suggestions = signal<readonly string[]>([]);
  readonly maxTags = signal<number | undefined>(undefined);
  readonly separators = signal<readonly string[]>([',']);
  readonly readonly = signal(false);
  readonly validateTag = signal<TagValidator | undefined>(undefined);
  readonly changes: (readonly string[])[] = [];
}

describe('TagInputComponent', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;

  function input(): HTMLInputElement {
    return fixture.nativeElement.querySelector('.ea-tag-input__input');
  }

  function removeButtons(): HTMLButtonElement[] {
    return Array.from(fixture.nativeElement.querySelectorAll('.ea-tag__remove'));
  }

  function message(): string | undefined {
    return fixture.nativeElement.querySelector('[role="alert"]')?.textContent?.trim();
  }

  function status(): string | undefined {
    return fixture.nativeElement.querySelector('[role="status"]')?.textContent?.trim();
  }

  function options(): HTMLElement[] {
    return Array.from(document.querySelectorAll('.ea-tag-input__option'));
  }

  // Types the last character of the text, the way a keyboard delivers it
  function type(text: string): void {
    input().focus();
    input().value = text;
    input().dispatchEvent(
      new InputEvent('input', { bubbles: true, data: text.slice(-1) || null }),
    );
    fixture.detectChanges();
  }

  function press(key: string, init: KeyboardEventInit = {}): KeyboardEvent {
    const event = new KeyboardEvent('keydown', {
      key,
      bubbles: true,
      cancelable: true,
      ...init,
    });
    document.activeElement!.dispatchEvent(event);
    fixture.detectChanges();
    return event;
  }

  function paste(text: string): Event {
    const event = new Event('paste', { bubbles: true, cancelable: true });
    Object.defineProperty(event, 'clipboardData', { value: { getData: () => text } });
    input().dispatchEvent(event);
    fixture.detectChanges();
    return event;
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

  it('shows the form value as tags with named remove buttons', () => {
    const names = removeButtons().map(button => button.getAttribute('aria-label'));

    expect(names).toEqual(['Remove Basil']);
    expect(input().placeholder).toBe('');
  });

  it('adds what was typed on Enter, trimmed', () => {
    type('  Garlic ');

    const event = press('Enter');

    expect(host.control.value).toEqual(['Basil', 'Garlic']);
    expect(host.changes).toEqual([['Basil', 'Garlic']]);
    expect(input().value).toBe('');
    expect(status()).toBe('Added Garlic');
    expect(event.defaultPrevented).toBe(true);
  });

  it('leaves Enter in the empty input to the form', () => {
    input().focus();

    const event = press('Enter');

    expect(event.defaultPrevented).toBe(false);
    expect(host.changes).toEqual([]);
  });

  it('adds on a separator, taking the ones it is given', () => {
    type('Garlic,');
    host.separators.set([';']);
    fixture.detectChanges();
    type('Salt, fine');
    type('Salt, fine;');

    expect(host.control.value).toEqual(['Basil', 'Garlic', 'Salt, fine']);
    expect(input().value).toBe('');
  });

  it('waits for an input method to finish composing', () => {
    type('にんにく');

    press('Enter', { isComposing: true });

    expect(host.changes).toEqual([]);
    expect(input().value).toBe('にんにく');
  });

  it('adds what was typed when focus leaves the field', () => {
    type('Garlic');

    fixture.nativeElement.querySelector('.outside').focus();
    fixture.detectChanges();

    expect(host.control.value).toEqual(['Basil', 'Garlic']);
    expect(host.control.touched).toBe(true);
  });

  it('adds several pasted at once, split by separators and line breaks', () => {
    const event = paste('Garlic, Oregano\r\nOlive oil\n');

    expect(event.defaultPrevented).toBe(true);
    expect(host.control.value).toEqual(['Basil', 'Garlic', 'Oregano', 'Olive oil']);
    expect(host.changes).toHaveLength(1);
    expect(status()).toBe('Added Garlic, Oregano, Olive oil');
  });

  it('leaves a paste of one to the browser', () => {
    const event = paste('Olive oil');

    expect(event.defaultPrevented).toBe(false);
  });

  it('turns down a duplicate whatever its case, keeping the text', () => {
    type('basil');

    press('Enter');
    const shown = message();
    const invalid = input().getAttribute('aria-invalid');
    type('basi');

    expect(shown).toBe('basil is already in the list');
    expect(invalid).toBe('true');
    expect(host.changes).toEqual([]);
    expect(message()).toBeUndefined();
  });

  it('clears the separator typed after a tag it turned down', () => {
    type('basil');
    type('basil,');

    expect(input().value).toBe('basil');
  });

  it('adds the tags that pass and keeps the rest with the reason', () => {
    host.validateTag.set(tag => (tag.length < 3 ? `${tag} is too short` : null));
    fixture.detectChanges();

    paste('Garlic, ab, Oregano, cd');

    expect(host.control.value).toEqual(['Basil', 'Garlic', 'Oregano']);
    expect(input().value).toBe('ab, cd');
    expect(message()).toBe('ab is too short');
  });

  it('stops at the maximum', () => {
    host.maxTags.set(2);
    fixture.detectChanges();

    paste('Garlic, Oregano');

    expect(host.control.value).toEqual(['Basil', 'Garlic']);
    expect(message()).toBe('Up to 2 allowed');
  });

  it('removes the last tag with Backspace only once the input is empty', () => {
    type('G');
    press('Backspace');
    const whileTyping = host.control.value;
    type('');
    press('Backspace');

    expect(whileTyping).toEqual(['Basil']);
    expect(host.control.value).toEqual([]);
    expect(status()).toBe('Removed Basil');
    expect(input().placeholder).toBe('Type one');
  });

  it('removes a tag with its button and goes back to the input', () => {
    host.control.setValue(['Basil', 'Garlic']);
    fixture.detectChanges();

    removeButtons()[0].click();
    fixture.detectChanges();

    expect(host.control.value).toEqual(['Garlic']);
    expect(document.activeElement).toBe(input());
  });

  it('reaches the tags with the arrow keys and removes from there', () => {
    host.control.setValue(['Basil', 'Garlic', 'Oregano']);
    fixture.detectChanges();
    input().focus();

    press('ArrowLeft');
    const last = document.activeElement?.getAttribute('aria-label');
    press('ArrowLeft');
    press('Delete');
    const afterDelete = document.activeElement?.getAttribute('aria-label');
    press('ArrowRight');
    press('ArrowRight');

    expect(last).toBe('Remove Oregano');
    expect(host.control.value).toEqual(['Basil', 'Oregano']);
    expect(afterDelete).toBe('Remove Basil');
    expect(document.activeElement).toBe(input());
    expect(host.control.touched).toBe(false);
  });

  it('suggests what matches and is not yet added', () => {
    host.suggestions.set(['Basil', 'Garlic', 'Ginger', 'Crème fraîche']);
    fixture.detectChanges();
    input().focus();
    fixture.detectChanges();
    const all = options().map(option => option.textContent?.trim());

    type('creme');

    expect(all).toEqual(['Garlic', 'Ginger', 'Crème fraîche']);
    expect(options().map(option => option.textContent?.trim())).toEqual([
      'Crème fraîche',
    ]);
    expect(input().getAttribute('role')).toBe('combobox');
    expect(input().getAttribute('aria-expanded')).toBe('true');
  });

  it('adds a suggestion with the arrow keys and Enter, or a click', () => {
    host.suggestions.set(['Garlic', 'Ginger']);
    fixture.detectChanges();
    type('g');

    press('ArrowDown');
    press('ArrowDown');
    const active = input().getAttribute('aria-activedescendant');
    const activeId = options()[1].id;
    press('Enter');
    options()[0].click();
    fixture.detectChanges();

    expect(active).toBe(activeId);
    expect(host.control.value).toEqual(['Basil', 'Ginger', 'Garlic']);
    expect(input().value).toBe('');
  });

  it('closes the suggestions with Escape', () => {
    host.suggestions.set(['Garlic']);
    fixture.detectChanges();
    type('g');

    const event = press('Escape');

    expect(event.defaultPrevented).toBe(true);
    expect(input().getAttribute('aria-expanded')).toBe('false');
    expect(input().value).toBe('g');
  });

  it('offers no way to change the tags while read-only or disabled', () => {
    host.readonly.set(true);
    fixture.detectChanges();
    input().focus();
    press('Backspace');
    const readOnlyButtons = removeButtons().length;
    host.readonly.set(false);
    host.control.disable();
    fixture.detectChanges();

    expect(readOnlyButtons).toBe(0);
    expect(removeButtons()).toHaveLength(0);
    expect(input().disabled).toBe(true);
    expect(host.control.value).toEqual(['Basil']);
  });

  it('shows the validation message of the form once left empty', () => {
    host.control.setValue(null);
    host.control.markAsTouched();
    host.control.markAsDirty();
    fixture.detectChanges();

    expect(host.field().value()).toEqual([]);
    expect(message()).toBeTruthy();
    expect(input().getAttribute('aria-describedby')).toBe(`${input().id}-error`);
  });
});
