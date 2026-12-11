import { Component, signal } from '@angular/core';
import { type ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

import { TransferListComponent } from './transfer-list.component';
import type { TransferListItem } from './transfer-list.types';

const ITEMS: TransferListItem[] = [
  { id: 'a', label: 'Alpha' },
  { id: 'b', label: 'Beta' },
  { id: 'c', label: 'Gamma' },
  { id: 'd', label: 'Delta', disabled: true },
  { id: 'e', label: 'Epsilon' },
];

@Component({
  imports: [TransferListComponent],
  template: `
    <ea-transfer-list
      [items]="items()"
      [(selectedIds)]="selectedIds"
      [disabled]="disabled()" />
  `,
})
class HostComponent {
  items = signal<readonly TransferListItem[]>(ITEMS);
  selectedIds = signal<readonly string[]>([]);
  disabled = signal(false);
}

describe('TransferListComponent', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;

  function getListItems(pane: 'source' | 'target'): HTMLElement[] {
    const listIndex = pane === 'source' ? 0 : 1;
    const list = fixture.nativeElement.querySelectorAll('.ea-transfer-list__list')[
      listIndex
    ] as HTMLElement;
    return Array.from(list.querySelectorAll('.ea-transfer-list__item'));
  }

  function getButton(label: string): HTMLButtonElement {
    return fixture.nativeElement.querySelector(
      `.ea-transfer-list__button[aria-label="${label}"]`,
    );
  }

  function clickItem(
    pane: 'source' | 'target',
    label: string,
    options: { shiftKey?: boolean } = {},
  ): void {
    const items = getListItems(pane);
    const item = items.find(el => el.textContent?.trim() === label);
    if (!item) {
      throw new Error(`No item ${label} in ${pane}`);
    }
    item.dispatchEvent(
      new MouseEvent('click', { bubbles: true, shiftKey: options.shiftKey ?? false }),
    );
    fixture.detectChanges();
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HostComponent],
    }).compileComponents();
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
  });

  describe('Pane headings', () => {
    function paneHeadingTags(root: HTMLElement): string[] {
      return Array.from(
        root.querySelectorAll('.ea-transfer-list__pane-label'),
        heading => heading.tagName,
      );
    }

    it('renders both pane labels as h3 headings by default', () => {
      expect(paneHeadingTags(fixture.nativeElement)).toEqual(['H3', 'H3']);
    });

    it('renders both pane labels at the configured heading level', () => {
      const direct = TestBed.createComponent(TransferListComponent);
      direct.componentRef.setInput('items', ITEMS);
      direct.componentRef.setInput('headingLevel', 'h2');

      direct.detectChanges();

      expect(paneHeadingTags(direct.nativeElement)).toEqual(['H2', 'H2']);
    });

    it('omits a pane heading whose label is set to an empty string', () => {
      const direct = TestBed.createComponent(TransferListComponent);
      direct.componentRef.setInput('items', ITEMS);
      direct.componentRef.setInput('headingLevel', 'h4');
      direct.componentRef.setInput('sourceLabel', '');

      direct.detectChanges();

      expect(paneHeadingTags(direct.nativeElement)).toEqual(['H4']);
    });
  });

  it('starts with all items in the source pane', () => {
    expect(getListItems('source').map(el => el.textContent?.trim())).toEqual([
      'Alpha',
      'Beta',
      'Gamma',
      'Delta',
      'Epsilon',
    ]);
    expect(getListItems('target')).toHaveLength(0);
  });

  it('toggles highlight on item click', () => {
    clickItem('source', 'Alpha');

    expect(getListItems('source')[0].classList).toContain(
      'ea-transfer-list__item--highlighted',
    );

    clickItem('source', 'Alpha');

    expect(getListItems('source')[0].classList).not.toContain(
      'ea-transfer-list__item--highlighted',
    );
  });

  it('moves highlighted items to target via ">"', () => {
    clickItem('source', 'Alpha');
    clickItem('source', 'Gamma');
    getButton('Move selected to target').click();
    fixture.detectChanges();

    expect(host.selectedIds()).toEqual(['a', 'c']);
    expect(getListItems('target')).toHaveLength(2);
  });

  it('clears highlight after a successful transfer', () => {
    clickItem('source', 'Alpha');
    getButton('Move selected to target').click();
    fixture.detectChanges();

    expect(
      Array.from(
        fixture.nativeElement.querySelectorAll('.ea-transfer-list__item--highlighted'),
      ),
    ).toHaveLength(0);
  });

  it('moves all non-disabled items via ">>"', () => {
    getButton('Move all to target').click();
    fixture.detectChanges();

    // 'd' is disabled and stays put
    expect(host.selectedIds()).toEqual(['a', 'b', 'c', 'e']);
    expect(getListItems('source').map(el => el.textContent?.trim())).toEqual(['Delta']);
  });

  it('disables transfer buttons when no candidates exist', () => {
    expect(getButton('Move selected to target').disabled).toBe(true);
    expect(getButton('Move selected to source').disabled).toBe(true);
    expect(getButton('Move all to source').disabled).toBe(true);
    expect(getButton('Move all to target').disabled).toBe(false);
  });

  it('cannot highlight disabled items', () => {
    clickItem('source', 'Delta');

    expect(getButton('Move selected to target').disabled).toBe(true);
  });

  it('moves items back via "<"', () => {
    host.selectedIds.set(['a', 'b']);
    fixture.detectChanges();

    clickItem('target', 'Alpha');
    getButton('Move selected to source').click();
    fixture.detectChanges();

    expect(host.selectedIds()).toEqual(['b']);
  });

  it('"move all to source" keeps disabled items in their current pane', () => {
    host.selectedIds.set(['a', 'd']);
    fixture.detectChanges();

    getButton('Move all to source').click();
    fixture.detectChanges();

    // only the non-disabled `a` moves; disabled `d` stays in target
    expect(host.selectedIds()).toEqual(['d']);
  });

  it('disables every button when [disabled]=true', () => {
    host.disabled.set(true);
    fixture.detectChanges();

    expect(getButton('Move selected to target').disabled).toBe(true);
    expect(getButton('Move all to target').disabled).toBe(true);
    expect(getButton('Move selected to source').disabled).toBe(true);
    expect(getButton('Move all to source').disabled).toBe(true);
  });

  it('shift-click selects the range between anchor and target', () => {
    clickItem('source', 'Alpha');
    clickItem('source', 'Epsilon', { shiftKey: true });

    const highlighted = getListItems('source')
      .filter(el => el.classList.contains('ea-transfer-list__item--highlighted'))
      .map(el => el.textContent?.trim());
    // disabled 'Delta' is skipped by the range builder even though it sits inside the range
    expect(highlighted).toEqual(['Alpha', 'Beta', 'Gamma', 'Epsilon']);
  });

  it('shift-click works in reverse (target above anchor)', () => {
    clickItem('source', 'Gamma');
    clickItem('source', 'Alpha', { shiftKey: true });

    const highlighted = getListItems('source')
      .filter(el => el.classList.contains('ea-transfer-list__item--highlighted'))
      .map(el => el.textContent?.trim());
    expect(highlighted).toEqual(['Alpha', 'Beta', 'Gamma']);
  });

  it('toggles highlight via Space key', () => {
    const item = getListItems('source')[0];
    item.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', bubbles: true }));
    fixture.detectChanges();

    expect(item.classList).toContain('ea-transfer-list__item--highlighted');
  });

  describe('Keyboard navigation', () => {
    function keydown(el: HTMLElement, key: string): void {
      el.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
      fixture.detectChanges();
    }

    function tabindexes(pane: 'source' | 'target'): string[] {
      return getListItems(pane).map(el => el.getAttribute('tabindex') ?? '');
    }

    it('makes only the first enabled option tabbable initially', () => {
      expect(tabindexes('source')).toEqual(['0', '-1', '-1', '-1', '-1']);
    });

    it('skips disabled items when picking the initially tabbable option', () => {
      host.items.set([
        { id: 'x', label: 'Xray', disabled: true },
        { id: 'y', label: 'Yankee' },
      ]);

      fixture.detectChanges();

      expect(tabindexes('source')).toEqual(['-1', '0']);
    });

    it('moves the active option down with ArrowDown and focuses it', () => {
      const items = getListItems('source');

      keydown(items[0], 'ArrowDown');

      expect(tabindexes('source')).toEqual(['-1', '0', '-1', '-1', '-1']);
      expect(document.activeElement).toBe(items[1]);
    });

    it('skips disabled options when arrowing', () => {
      const items = getListItems('source');

      keydown(items[2], 'ArrowDown');

      expect(tabindexes('source')).toEqual(['-1', '-1', '-1', '-1', '0']);
      expect(document.activeElement).toBe(items[4]);
    });

    it('moves the active option up with ArrowUp', () => {
      const items = getListItems('source');

      keydown(items[1], 'ArrowUp');

      expect(tabindexes('source')).toEqual(['0', '-1', '-1', '-1', '-1']);
      expect(document.activeElement).toBe(items[0]);
    });

    it('keeps the active option on ArrowUp from the first option', () => {
      const items = getListItems('source');

      keydown(items[0], 'ArrowUp');

      expect(tabindexes('source')).toEqual(['0', '-1', '-1', '-1', '-1']);
    });

    it('jumps to the first enabled option on Home', () => {
      const items = getListItems('source');

      keydown(items[4], 'Home');

      expect(tabindexes('source')).toEqual(['0', '-1', '-1', '-1', '-1']);
      expect(document.activeElement).toBe(items[0]);
    });

    it('jumps to the last enabled option on End', () => {
      const items = getListItems('source');

      keydown(items[0], 'End');

      expect(tabindexes('source')).toEqual(['-1', '-1', '-1', '-1', '0']);
      expect(document.activeElement).toBe(items[4]);
    });

    it('does not highlight options while arrowing', () => {
      const items = getListItems('source');

      keydown(items[0], 'ArrowDown');

      expect(
        getListItems('source').filter(el =>
          el.classList.contains('ea-transfer-list__item--highlighted'),
        ),
      ).toHaveLength(0);
    });

    it('toggles highlight via Enter on the active option', () => {
      const item = getListItems('source')[1];

      keydown(item, 'Enter');

      expect(item.classList).toContain('ea-transfer-list__item--highlighted');
    });

    it('makes a clicked option the tabbable one', () => {
      clickItem('source', 'Gamma');

      expect(tabindexes('source')).toEqual(['-1', '-1', '0', '-1', '-1']);
    });

    it('tracks the active option per pane independently', () => {
      host.selectedIds.set(['a', 'b']);
      fixture.detectChanges();

      keydown(getListItems('target')[0], 'ArrowDown');

      expect(tabindexes('target')).toEqual(['-1', '0']);
      expect(tabindexes('source')).toEqual(['0', '-1', '-1']);
    });
  });

  describe('Move announcements', () => {
    function getAnnouncement(): HTMLElement {
      return fixture.nativeElement.querySelector('.ea-transfer-list__announcement');
    }

    it('starts empty so nothing is announced before a move', () => {
      expect(getAnnouncement().getAttribute('role')).toBe('status');
      expect(getAnnouncement().textContent?.trim()).toBe('');
    });

    it('reports the count and destination after moving a selection', () => {
      getListItems('source')[0].click();
      fixture.detectChanges();

      getButton('Move selected to target').click();
      fixture.detectChanges();

      expect(getAnnouncement().textContent?.trim()).toBe('1 moved to Selected');
    });

    it('reports every moved item when moving all, then back again', () => {
      getButton('Move all to target').click();
      fixture.detectChanges();

      expect(getAnnouncement().textContent?.trim()).toBe('4 moved to Selected');

      getButton('Move all to source').click();
      fixture.detectChanges();

      expect(getAnnouncement().textContent?.trim()).toBe('4 moved to Available');
    });
  });

  describe('Range selection', () => {
    function keydown(el: HTMLElement, key: string, init: KeyboardEventInit = {}): void {
      el.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, ...init }));
      fixture.detectChanges();
    }

    function highlighted(pane: 'source' | 'target'): string[] {
      return getListItems(pane)
        .filter(el => el.getAttribute('aria-selected') === 'true')
        .map(el => el.textContent!.trim());
    }

    it('extends the highlight from the anchor on shift', () => {
      keydown(getListItems('source')[0], ' ');

      keydown(getListItems('source')[2], ' ', { shiftKey: true });

      expect(highlighted('source')).toEqual(['Alpha', 'Beta', 'Gamma']);
    });

    it('extends upwards from a lower anchor too', () => {
      keydown(getListItems('source')[2], ' ');

      keydown(getListItems('source')[0], ' ', { shiftKey: true });

      expect(highlighted('source')).toEqual(['Alpha', 'Beta', 'Gamma']);
    });

    it('never highlights a disabled row inside the range', () => {
      keydown(getListItems('source')[2], ' ');

      keydown(getListItems('source')[4], ' ', { shiftKey: true });

      expect(highlighted('source')).not.toContain('Delta');
    });

    it('falls back to a single toggle when there is no anchor yet', () => {
      keydown(getListItems('source')[1], ' ', { shiftKey: true });

      expect(highlighted('source')).toEqual(['Beta']);
    });

    it('jumps to the first and last enabled row with Home and End', () => {
      keydown(getListItems('source')[0], 'End');

      expect(document.activeElement?.textContent?.trim()).toBe('Epsilon');

      keydown(getListItems('source')[4], 'Home');

      expect(document.activeElement?.textContent?.trim()).toBe('Alpha');
    });
  });

  describe('Reactive forms', () => {
    @Component({
      imports: [TransferListComponent, ReactiveFormsModule],
      template: `
        <ea-transfer-list
          [items]="items"
          [formControl]="control" />
      `,
    })
    class FormHostComponent {
      items = ITEMS;
      control = new FormControl<readonly string[] | null>(['b', 'e']);
    }

    let formFixture: ComponentFixture<FormHostComponent>;
    let formHost: FormHostComponent;

    function getFormItems(pane: 'source' | 'target'): HTMLElement[] {
      const root: HTMLElement = formFixture.nativeElement;
      const list = root.querySelectorAll('.ea-transfer-list__list')[
        pane === 'source' ? 0 : 1
      ];
      return Array.from(list.querySelectorAll<HTMLElement>('.ea-transfer-list__item'));
    }

    function getFormButtons(): HTMLButtonElement[] {
      const root: HTMLElement = formFixture.nativeElement;
      return Array.from(
        root.querySelectorAll<HTMLButtonElement>('.ea-transfer-list__button'),
      );
    }

    function labels(pane: 'source' | 'target'): string[] {
      return getFormItems(pane).map(el => el.textContent?.trim() ?? '');
    }

    function getFormButton(label: string): HTMLButtonElement | undefined {
      return getFormButtons().find(button => button.getAttribute('aria-label') === label);
    }

    beforeEach(() => {
      formFixture = TestBed.createComponent(FormHostComponent);
      formHost = formFixture.componentInstance;
      formFixture.detectChanges();
    });

    afterEach(() => {
      formFixture.destroy();
    });

    it('puts the ids the form control holds on the target side', () => {
      expect(labels('target')).toEqual(['Beta', 'Epsilon']);
    });

    it('moves everything back to the source once the form control is reset to null', () => {
      formHost.control.reset();
      formFixture.detectChanges();

      expect(labels('target')).toEqual([]);
      expect(labels('source')).toEqual(['Alpha', 'Beta', 'Gamma', 'Delta', 'Epsilon']);
    });

    it('reports a move to the form control and marks it touched', () => {
      getFormItems('source')[0].click();
      formFixture.detectChanges();

      getFormButton('Move selected to target')?.click();
      formFixture.detectChanges();

      expect(formHost.control.value).toEqual(['b', 'e', 'a']);
      expect(formHost.control.touched).toBe(true);
      expect(formHost.control.dirty).toBe(true);
    });

    it('locks both panes and every button while the form control is disabled', () => {
      formHost.control.disable();
      formFixture.detectChanges();

      getFormItems('source')[0].click();
      formFixture.detectChanges();

      expect(getFormButtons().every(button => button.disabled)).toBe(true);
      expect(
        [...getFormItems('source'), ...getFormItems('target')].every(
          item => item.getAttribute('aria-disabled') === 'true' && item.tabIndex === -1,
        ),
      ).toBe(true);
      expect(getFormItems('source')[0].getAttribute('aria-selected')).toBe('false');
    });

    it('unlocks again once the form control is re-enabled', () => {
      formHost.control.disable();
      formFixture.detectChanges();

      formHost.control.enable();
      formFixture.detectChanges();

      expect(getFormButton('Move all to target')?.disabled).toBe(false);
      expect(getFormItems('source')[0].getAttribute('aria-disabled')).toBeNull();
    });

    it('marks the form control touched when focus leaves the transfer list', () => {
      getFormItems('source')[0].dispatchEvent(
        new FocusEvent('focusout', { bubbles: true, relatedTarget: document.body }),
      );

      expect(formHost.control.touched).toBe(true);
    });

    it('keeps the form control untouched while focus moves within the transfer list', () => {
      getFormItems('source')[0].dispatchEvent(
        new FocusEvent('focusout', {
          bubbles: true,
          relatedTarget: getFormItems('target')[0],
        }),
      );

      expect(formHost.control.touched).toBe(false);
    });
  });
});

@Component({
  imports: [TransferListComponent],
  template: `
    <ea-transfer-list
      [id]="'roles'"
      [items]="items"
      [label]="label()"
      [hint]="hint()"
      [errorMsg]="errorMsg()"
      [required]="required()"
      [readonly]="readonly()"
      [aria-label]="ariaLabel()"
      [aria-labelledby]="labelledby()"
      [(selectedIds)]="selectedIds" />
  `,
})
class FieldHostComponent {
  items = ITEMS;
  label = signal<string | undefined>('Roles');
  hint = signal<string | undefined>(undefined);
  errorMsg = signal<string | undefined>(undefined);
  required = signal(false);
  readonly = signal(false);
  ariaLabel = signal<string | undefined>(undefined);
  labelledby = signal<string | undefined>(undefined);
  selectedIds = signal<readonly string[]>(['e']);
}

describe('TransferListComponent field', () => {
  let fixture: ComponentFixture<FieldHostComponent>;
  let host: FieldHostComponent;

  function root(): HTMLElement {
    return fixture.nativeElement;
  }

  function group(): HTMLElement {
    return root().querySelector<HTMLElement>('[role="group"].ea-transfer-list')!;
  }

  function lists(): HTMLElement[] {
    return Array.from(root().querySelectorAll<HTMLElement>('[role="listbox"]'));
  }

  function describedText(): string | undefined {
    const id = group().getAttribute('aria-describedby');
    return root().querySelector(`[id="${id}"]`)?.textContent?.trim();
  }

  function option(label: string): HTMLElement {
    return Array.from(root().querySelectorAll<HTMLElement>('[role="option"]')).find(
      el => el.textContent?.trim() === label,
    )!;
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FieldHostComponent],
    }).compileComponents();
    fixture = TestBed.createComponent(FieldHostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('names the control with its visible label', () => {
    const labelId = group().getAttribute('aria-labelledby');

    expect(root().querySelector(`[id="${labelId}"]`)?.textContent).toContain('Roles');
    expect(group().hasAttribute('aria-label')).toBe(false);
  });

  it('prefers aria-labelledby over the visible label', () => {
    host.labelledby.set('outside-label');

    fixture.detectChanges();

    expect(group().getAttribute('aria-labelledby')).toBe('outside-label');
  });

  it('falls back to aria-label without a visible label', () => {
    host.label.set(undefined);
    host.ariaLabel.set('Member roles');

    fixture.detectChanges();

    expect(group().getAttribute('aria-label')).toBe('Member roles');
    expect(group().hasAttribute('aria-labelledby')).toBe(false);
  });

  it('describes the control with its hint', () => {
    host.hint.set('Move the roles to grant');

    fixture.detectChanges();

    expect(describedText()).toBe('Move the roles to grant');
  });

  it('shows an error in place of the hint and flags the chosen list invalid', () => {
    host.hint.set('Move the roles to grant');
    host.errorMsg.set('Choose a role');

    fixture.detectChanges();

    expect(describedText()).toContain('Choose a role');
    expect(root().textContent).not.toContain('Move the roles to grant');
    expect(lists()[1].getAttribute('aria-invalid')).toBe('true');
  });

  it('marks the chosen list required', () => {
    host.required.set(true);

    fixture.detectChanges();

    expect(lists()[1].getAttribute('aria-required')).toBe('true');
    expect(lists()[0].hasAttribute('aria-required')).toBe(false);
  });

  describe('readonly', () => {
    beforeEach(() => {
      host.readonly.set(true);
      fixture.detectChanges();
    });

    it('marks both lists read-only', () => {
      expect(lists().map(list => list.getAttribute('aria-readonly'))).toEqual([
        'true',
        'true',
      ]);
    });

    it('keeps the options focusable', () => {
      expect(option('Alpha').getAttribute('tabindex')).toBe('0');
      expect(option('Epsilon').getAttribute('tabindex')).toBe('0');
    });

    it('does not highlight an option when it is clicked', () => {
      option('Alpha').dispatchEvent(new MouseEvent('click', { bubbles: true }));
      fixture.detectChanges();

      expect(option('Alpha').getAttribute('aria-selected')).toBe('false');
    });

    it('does not highlight an option on Space', () => {
      option('Alpha').dispatchEvent(
        new KeyboardEvent('keydown', { key: ' ', bubbles: true }),
      );
      fixture.detectChanges();

      expect(option('Alpha').getAttribute('aria-selected')).toBe('false');
    });

    it('disables every move button and keeps the chosen items', () => {
      const buttons = Array.from(
        root().querySelectorAll<HTMLButtonElement>('.ea-transfer-list__button'),
      );

      expect(buttons.every(button => button.disabled)).toBe(true);
      expect(host.selectedIds()).toEqual(['e']);
    });
  });
});
