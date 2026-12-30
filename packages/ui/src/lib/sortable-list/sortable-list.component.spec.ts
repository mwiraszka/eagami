import { axe } from 'vitest-axe';

import { Component, signal, viewChild } from '@angular/core';
import { type ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

import { SortableListComponent, type SortableListItem } from './sortable-list.component';

const ITEMS: SortableListItem[] = [
  { id: 'a', label: 'Apples' },
  { id: 'b', label: 'Bread' },
  { id: 'c', label: 'Cheese' },
  { id: 'd', label: 'Dates', disabled: true },
];

const ROW_HEIGHT = 40;

@Component({
  imports: [ReactiveFormsModule, SortableListComponent],
  template: `
    <ea-sortable-list
      label="Shopping"
      hint="Nearest first"
      [items]="items()"
      [readonly]="readonly()"
      [formControl]="control"
      (changed)="changes.push($event)" />
    <button class="outside">Elsewhere</button>
  `,
})
class HostComponent {
  readonly list = viewChild.required(SortableListComponent);
  readonly items = signal<readonly SortableListItem[]>(ITEMS);
  readonly readonly = signal(false);
  readonly control = new FormControl<readonly string[]>([], { nonNullable: true });
  readonly changes: (readonly string[])[] = [];
}

@Component({
  imports: [SortableListComponent],
  template: `
    <ea-sortable-list
      aria-label="Shopping"
      [items]="items">
      <ng-template
        #item
        let-item
        let-index="index">
        {{ index + 1 }}: {{ item.label }}
      </ng-template>
    </ea-sortable-list>
  `,
})
class TemplateHostComponent {
  readonly items = ITEMS;
}

describe('SortableListComponent', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;

  function rows(): HTMLElement[] {
    return Array.from(fixture.nativeElement.querySelectorAll('.ea-sortable-list__item'));
  }

  function order(): string {
    return rows()
      .map(row => row.textContent?.trim()[0])
      .join('');
  }

  function handle(label: string): HTMLButtonElement {
    return fixture.nativeElement.querySelector(`[aria-label="Move ${label}"]`);
  }

  function status(): string {
    return fixture.nativeElement.querySelector('[role="status"]').textContent.trim();
  }

  async function settle(): Promise<void> {
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  }

  async function press(key: string): Promise<KeyboardEvent> {
    const event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true });
    document.activeElement!.dispatchEvent(event);
    await settle();
    return event;
  }

  // What Space on a focused button comes to
  async function activate(label: string): Promise<void> {
    handle(label).focus();
    handle(label).click();
    await settle();
  }

  async function pointer(
    target: EventTarget,
    type: string,
    clientY: number,
  ): Promise<void> {
    target.dispatchEvent(
      new PointerEvent(type, { bubbles: true, cancelable: true, clientY }),
    );
    await settle();
  }

  beforeEach(async () => {
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (
      this: HTMLElement,
    ) {
      const index = this.parentElement
        ? Array.from(this.parentElement.children).indexOf(this)
        : 0;
      return this.tagName === 'LI'
        ? new DOMRect(0, index * ROW_HEIGHT, 100, ROW_HEIGHT)
        : new DOMRect(0, 0, 100, ROW_HEIGHT * 4);
    });
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    document.body.appendChild(fixture.nativeElement);
    await settle();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    fixture.nativeElement.remove();
    fixture.destroy();
  });

  it('is a named list with a described handle per item', async () => {
    const group = fixture.nativeElement.querySelector('[role="group"]');
    const instructions = document.getElementById(
      handle('Apples').getAttribute('aria-describedby')!,
    );

    const results = await axe(fixture.nativeElement as HTMLElement);

    expect(order()).toBe('ABCD');
    expect(
      document.getElementById(group.getAttribute('aria-labelledby'))?.textContent?.trim(),
    ).toBe('Shopping');
    expect(instructions?.textContent).toContain('Press Space to pick up');
    expect(handle('Dates').disabled).toBe(true);
    expect(results).toHaveNoViolations();
  });

  it('shows the items in the order of the value, those left out last', async () => {
    host.control.setValue(['c', 'gone', 'a']);
    await settle();

    expect(order()).toBe('CABD');
  });

  it('moves an item with the arrow keys and drops it, keeping focus', async () => {
    await activate('Apples');
    const lifted = [status(), handle('Apples').getAttribute('aria-pressed')];
    await press('ArrowDown');
    await press('ArrowDown');
    const held = [order(), status()];
    const changesWhileHeld = host.changes.length;
    await activate('Apples');

    expect(lifted).toEqual(['Apples picked up, position 1 of 4', 'true']);
    expect(held).toEqual(['BCAD', 'Apples, position 3 of 4']);
    expect(changesWhileHeld).toBe(0);
    expect(host.changes).toEqual([['b', 'c', 'a', 'd']]);
    expect(host.control.value).toEqual(['b', 'c', 'a', 'd']);
    expect(status()).toBe('Apples dropped, position 3 of 4');
    expect(document.activeElement).toBe(handle('Apples'));
    expect(host.control.touched).toBe(false);
  });

  it('goes to either end with Home and End, and stops there', async () => {
    await activate('Bread');
    await press('End');
    await press('ArrowDown');
    const atEnd = order();
    await press('Home');
    await press('ArrowUp');

    expect(atEnd).toBe('ACDB');
    expect(order()).toBe('BACD');
  });

  it('leaves the arrow keys alone until an item is picked up', async () => {
    handle('Apples').focus();

    const event = await press('ArrowDown');

    expect(event.defaultPrevented).toBe(false);
    expect(order()).toBe('ABCD');
  });

  it('puts the item back on Escape', async () => {
    await activate('Apples');
    await press('End');
    await press('Escape');

    expect(order()).toBe('ABCD');
    expect(status()).toBe('Apples put back, position 1 of 4');
    expect(host.changes).toEqual([]);
    expect(document.activeElement).toBe(handle('Apples'));
  });

  it('places the item where a second click lands, in place of a drag', async () => {
    await activate('Cheese');
    const inert = rows()[0].querySelector('.ea-sortable-list__content');
    const wasInert = inert?.hasAttribute('inert');

    rows()[0].click();
    await settle();

    expect(wasInert).toBe(true);
    expect(order()).toBe('CABD');
    expect(host.changes).toEqual([['c', 'a', 'b', 'd']]);
    expect(handle('Cheese').getAttribute('aria-pressed')).toBe('false');
  });

  it('drops the item where it is when focus leaves the list', async () => {
    await activate('Apples');
    await press('ArrowDown');

    fixture.nativeElement.querySelector('.outside').focus();
    await settle();

    expect(host.control.value).toEqual(['b', 'a', 'c', 'd']);
    expect(host.control.touched).toBe(true);
  });

  it('follows a drag, with the rows it passes stepping aside', async () => {
    await pointer(handle('Apples'), 'pointerdown', 20);
    await pointer(document, 'pointermove', 70);
    const shifts = rows().map(row => row.style.transform);
    const during = order();
    await pointer(document, 'pointerup', 70);

    expect(shifts).toEqual(['translateY(50px)', 'translateY(-40px)', '', '']);
    expect(during).toBe('ABCD');
    expect(order()).toBe('BACD');
    expect(rows().every(row => row.style.transform === '')).toBe(true);
    expect(host.changes).toEqual([['b', 'a', 'c', 'd']]);
    expect(status()).toBe('Apples dropped, position 2 of 4');
  });

  it('does not pick the item up with the click that ends a drag', async () => {
    await pointer(handle('Apples'), 'pointerdown', 20);
    await pointer(document, 'pointermove', 85);
    await pointer(document, 'pointerup', 85);

    handle('Apples').dispatchEvent(new MouseEvent('click', { bubbles: true, detail: 1 }));
    await settle();

    expect(handle('Apples').getAttribute('aria-pressed')).toBe('false');
  });

  it('puts a dragged item back on Escape', async () => {
    await pointer(handle('Apples'), 'pointerdown', 20);
    await pointer(document, 'pointermove', 140);
    await press('Escape');
    await pointer(document, 'pointerup', 140);

    expect(order()).toBe('ABCD');
    expect(host.changes).toEqual([]);
  });

  it('has no handles while read-only, and disabled ones while disabled', async () => {
    host.readonly.set(true);
    await settle();
    const readOnlyHandles = fixture.nativeElement.querySelectorAll('li button').length;
    host.readonly.set(false);
    host.control.disable();
    await settle();

    expect(readOnlyHandles).toBe(0);
    expect(handle('Apples').disabled).toBe(true);
  });

  it('draws the items with a template', () => {
    const custom = TestBed.createComponent(TemplateHostComponent);
    custom.detectChanges();

    const contents = Array.from<HTMLElement>(
      custom.nativeElement.querySelectorAll('.ea-sortable-list__content'),
    ).map(content => content.textContent?.trim());

    expect(contents).toEqual(['1: Apples', '2: Bread', '3: Cheese', '4: Dates']);
    custom.destroy();
  });
});
