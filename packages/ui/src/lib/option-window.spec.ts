import { axe } from 'vitest-axe';

import { type Type } from '@angular/core';
import { type ComponentFixture, TestBed } from '@angular/core/testing';

import { revealPopoverSurfaces } from '../test-setup';
import { AutocompleteComponent } from './autocomplete/autocomplete.component';
import { DropdownComponent } from './dropdown/dropdown.component';
import { MultiSelectComponent } from './multi-select/multi-select.component';
import { WINDOW_THRESHOLD } from './option-window';
import type { SelectOption, SelectOptions } from './select-option';

const COUNT = 5000;
const VIEW_HEIGHT = 240;

function books(count: number): SelectOption[] {
  return Array.from({ length: count }, (_, i) => ({
    value: `b${i}`,
    label: `Book ${i}`,
  }));
}

const BOOKS = books(COUNT);

type Select = AutocompleteComponent | DropdownComponent | MultiSelectComponent;

interface Case {
  name: string;
  type: Type<Select>;
  list: string;
  inputs: Record<string, unknown>;
  /** Rows the list adds before its options. */
  offset: number;
}

const CASES: Case[] = [
  {
    name: 'dropdown',
    type: DropdownComponent,
    list: '.ea-dropdown__list',
    inputs: {},
    offset: 0,
  },
  {
    name: 'multi-select',
    type: MultiSelectComponent,
    list: '.ea-multi-select__list',
    inputs: { searchable: false },
    offset: 1,
  },
  {
    name: 'autocomplete',
    type: AutocompleteComponent,
    list: '.ea-autocomplete__listbox',
    inputs: { maxResults: COUNT },
    offset: 0,
  },
];

// happy-dom lays nothing out, so the list's blocks are stacked here: a described row
// stands 50px tall, any other 30px, a heading 20px, and a spacer as tall as it is set
function layOut(list: HTMLElement): void {
  const height = (el: Element): number => {
    if (!(el instanceof HTMLElement) || el.className.includes('--sizer')) {
      return 0;
    }
    if (el.style.height) {
      return parseFloat(el.style.height);
    }
    if (el.getAttribute('role') === 'option') {
      return el.querySelector('[class*="description"]') ? 50 : 30;
    }
    if (el.className.includes('group-label')) {
      return 20;
    }
    return Array.from(el.children).reduce((sum, child) => sum + height(child), 0);
  };
  const topOf = (el: Element): number => {
    if (el === list) {
      return -list.scrollTop;
    }
    let top = el.parentElement ? topOf(el.parentElement) : 0;
    for (let prev = el.previousElementSibling; prev; prev = prev.previousElementSibling) {
      top += height(prev);
    }
    return top;
  };
  const closed = (el: Element): boolean =>
    el.closest<HTMLElement>('.ea-popover__surface')?.style.display === 'none';
  vi.spyOn(HTMLElement.prototype, 'getClientRects').mockImplementation(function (
    this: HTMLElement,
  ) {
    const rects = closed(this) ? [] : [this.getBoundingClientRect()];
    return Object.assign(rects, { item: (index: number) => rects[index] ?? null });
  });
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (
    this: HTMLElement,
  ) {
    if (closed(this)) {
      return new DOMRect();
    }
    return this === list || !list.contains(this)
      ? new DOMRect(0, 0, 200, VIEW_HEIGHT)
      : new DOMRect(0, topOf(this), 200, height(this));
  });
  vi.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockReturnValue(VIEW_HEIGHT);
  vi.spyOn(HTMLElement.prototype, 'scrollIntoView').mockImplementation(function (
    this: HTMLElement,
  ) {
    const { top, bottom } = this.getBoundingClientRect();
    if (top < 0) {
      list.scrollTop += top;
    } else if (bottom > VIEW_HEIGHT) {
      list.scrollTop += bottom - VIEW_HEIGHT;
    }
  });
}

describe.each(CASES)('Long option lists: $name', ({ type, list, inputs, offset }) => {
  let fixture: ComponentFixture<Select>;

  function listEl(): HTMLElement {
    const el = document.querySelector<HTMLElement>(list);
    if (!el) {
      throw new Error('The list is not rendered');
    }
    return el;
  }

  // The options alone, without the multi-select's row that selects them all
  function rows(): HTMLElement[] {
    return Array.from(
      listEl().querySelectorAll<HTMLElement>(
        '[role="option"]:not([class*="select-all"])',
      ),
    );
  }

  function visibleLabels(): (string | undefined)[] {
    return rows()
      .filter(row => {
        const { top, bottom } = row.getBoundingClientRect();
        return bottom > 0 && top < VIEW_HEIGHT;
      })
      .map(row => row.querySelector('[id$="-label"]')?.textContent?.trim());
  }

  function combobox(): HTMLElement {
    return fixture.nativeElement.querySelector('[role="combobox"]');
  }

  function activeRow(): HTMLElement | null {
    const id = combobox().getAttribute('aria-activedescendant');
    return id ? document.getElementById(id) : null;
  }

  async function settle(): Promise<void> {
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  }

  async function press(key: string): Promise<void> {
    combobox().dispatchEvent(
      new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }),
    );
    await settle();
  }

  async function scrollTo(top: number): Promise<void> {
    listEl().scrollTop = top;
    listEl().dispatchEvent(new Event('scroll'));
    await settle();
  }

  async function render(options: SelectOptions): Promise<void> {
    fixture = TestBed.createComponent(type);
    document.body.appendChild(fixture.nativeElement);
    Object.entries({ label: 'Book', options, ...inputs }).forEach(([key, value]) =>
      fixture.componentRef.setInput(key, value),
    );
    fixture.detectChanges();
    layOut(listEl());
    await settle();
  }

  async function open(options: SelectOptions): Promise<void> {
    await render(options);
    fixture.componentInstance.isOpen.set(true);
    await settle();
  }

  afterEach(() => {
    vi.restoreAllMocks();
    fixture.nativeElement.remove();
    fixture.destroy();
    document.querySelectorAll('.ea-popover__surface').forEach(node => node.remove());
  });

  it('draws a short list in full, with no positions to state', async () => {
    await open(books(WINDOW_THRESHOLD));

    expect(rows()).toHaveLength(WINDOW_THRESHOLD);
    expect(rows()[0].hasAttribute('aria-setsize')).toBe(false);
  });

  it('draws only the rows in view of a long one', async () => {
    await open(BOOKS);

    expect(rows().length).toBeLessThan(40);
    expect(visibleLabels()[0]).toBe('Book 0');
  });

  it('opens from the keyboard at its first row', async () => {
    await render(BOOKS);

    await press('ArrowDown');

    expect(listEl().scrollTop).toBe(0);
    expect(visibleLabels()[0]).toBe('Book 0');
  });

  it('states each row’s place among all of them', async () => {
    await open(BOOKS);

    const third = rows()[2];

    expect(third.getAttribute('aria-setsize')).toBe(String(COUNT + offset));
    expect(third.getAttribute('aria-posinset')).toBe(String(3 + offset));
  });

  it('draws the rows scrolled to', async () => {
    await open(BOOKS);

    await scrollTo((offset + 3000) * 30);

    expect(visibleLabels()[0]).toBe('Book 3000');
    expect(visibleLabels().length).toBeGreaterThanOrEqual(VIEW_HEIGHT / 30);
    expect(rows().length).toBeLessThan(40);
  });

  it('keeps the list as long as all its rows', async () => {
    await open(BOOKS);
    await scrollTo(60_000);

    const total = Array.from(listEl().children).reduce(
      (sum, child) => sum + child.getBoundingClientRect().height,
      0,
    );

    expect(total).toBeCloseTo((COUNT + offset) * 30, 0);
  });

  it('follows the arrow keys past the rows first drawn', async () => {
    await open(BOOKS);

    for (let i = 0; i < 60; i++) {
      await press('ArrowDown');
    }

    const row = activeRow();
    expect(row).not.toBeNull();
    expect(row?.getBoundingClientRect().top).toBeGreaterThanOrEqual(0);
    expect(row?.getBoundingClientRect().bottom).toBeLessThanOrEqual(VIEW_HEIGHT);
  });

  it('keeps the active row drawn when the list scrolls away from it', async () => {
    await open(BOOKS);
    await press('ArrowDown');
    await press('ArrowDown');
    const id = combobox().getAttribute('aria-activedescendant');

    await scrollTo(60_000);

    expect(combobox().getAttribute('aria-activedescendant')).toBe(id);
    expect(activeRow()).not.toBeNull();
    expect(visibleLabels()[0]).toBe(`Book ${2000 - offset}`);
  });

  it('holds the row at the top in place as rows of other heights are measured', async () => {
    const mixed = BOOKS.map((option, i) =>
      i % 3 === 0 ? { ...option, description: 'Out on loan' } : option,
    );
    await open([
      { label: 'Fiction', options: mixed.slice(0, 2500) },
      { label: 'Travel', options: mixed.slice(2500) },
    ]);
    await scrollTo(90_000);
    const before = visibleLabels()[1];

    await scrollTo(listEl().scrollTop - 10);
    await scrollTo(listEl().scrollTop + 10);

    expect(visibleLabels()[1]).toBe(before);
    const visible = visibleLabels().map(label => Number(label?.split(' ')[1]));
    expect(visible).toEqual(visible.map((_, i) => visible[0] + i));
  });

  it('shows a group’s heading only with its first row, and names the group throughout', async () => {
    await open([
      { label: 'Fiction', options: BOOKS.slice(0, 2500) },
      { label: 'Travel', options: BOOKS.slice(2500) },
    ]);
    const heading = '[class*="group-label"]';
    const atTop = listEl().querySelector(heading)?.textContent?.trim();

    await scrollTo(30_000);

    expect(atTop).toBe('Fiction');
    expect(listEl().querySelector(heading)).toBeNull();
    expect(listEl().querySelector('[role="group"]')?.getAttribute('aria-label')).toBe(
      'Fiction',
    );
  });

  it('has no axe violations while windowed', async () => {
    await open([
      { label: 'Fiction', options: BOOKS.slice(0, 2500) },
      { label: 'Travel', options: BOOKS.slice(2500) },
    ]);
    await press('ArrowDown');
    await scrollTo(30_000);
    vi.restoreAllMocks();
    const [surface] = revealPopoverSurfaces();

    const results = await axe(surface);

    expect(results).toHaveNoViolations();
  });
});

describe('Long option lists: jumping', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    document.querySelectorAll('.ea-popover__surface').forEach(node => node.remove());
  });

  it('goes to the last and first rows with End and Home, and selects there', async () => {
    const fixture = TestBed.createComponent(DropdownComponent);
    fixture.componentRef.setInput('options', BOOKS);
    fixture.detectChanges();
    const list = document.querySelector<HTMLElement>('.ea-dropdown__list');
    if (list) {
      layOut(list);
    }
    const trigger: HTMLElement = fixture.nativeElement.querySelector('[role="combobox"]');
    const press = async (key: string): Promise<void> => {
      trigger.dispatchEvent(new KeyboardEvent('keydown', { key, cancelable: true }));
      fixture.detectChanges();
      await fixture.whenStable();
      fixture.detectChanges();
    };

    await press('End');
    const active = document.getElementById(
      trigger.getAttribute('aria-activedescendant') ?? '',
    );
    const bottom = active?.getBoundingClientRect().bottom;
    await press('Enter');

    expect(active?.textContent?.trim()).toBe(`Book ${COUNT - 1}`);
    expect(bottom).toBeCloseTo(VIEW_HEIGHT, 0);
    expect(fixture.componentInstance.value()).toBe(`b${COUNT - 1}`);
    fixture.destroy();
  });
});
