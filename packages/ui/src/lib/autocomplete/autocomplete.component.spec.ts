import { Component, signal, viewChild } from '@angular/core';
import { type ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

import type { SelectOption, SelectOptionGroup, SelectOptions } from '../select-option';
import { AutocompleteComponent, type AutocompleteSize } from './autocomplete.component';

const FRUITS: SelectOption[] = [
  { value: 'apple', label: 'Apple' },
  { value: 'apricot', label: 'Apricot' },
  { value: 'banana', label: 'Banana' },
  { value: 'blueberry', label: 'Blueberry', disabled: true },
  { value: 'cherry', label: 'Cherry' },
];

@Component({
  selector: 'ea-test-host',
  imports: [AutocompleteComponent],
  template: `
    <ea-autocomplete
      [(value)]="value"
      [options]="options()"
      [label]="label()"
      [aria-label]="ariaLabel()"
      [ariaLabel]="legacyAriaLabel()"
      [aria-labelledby]="ariaLabelledby()"
      [placeholder]="placeholder()"
      [size]="size()"
      [disabled]="disabled()"
      [readonly]="readonly()"
      [required]="required()"
      [hint]="hint()"
      [errorMsg]="errorMsg()"
      [minLength]="minLength()"
      [maxLength]="maxLength()"
      [maxResults]="maxResults()"
      [clearable]="clearable()"
      [loading]="loading()"
      (changed)="changes.push($event)"
      (selected)="onSelected($event)" />
  `,
})
class TestHostComponent {
  value = signal('');
  options = signal<SelectOptions>(FRUITS);
  label = signal<string | undefined>(undefined);
  ariaLabel = signal<string | undefined>(undefined);
  legacyAriaLabel = signal<string | undefined>(undefined);
  ariaLabelledby = signal<string | undefined>(undefined);
  placeholder = signal('');
  size = signal<AutocompleteSize>('md');
  disabled = signal(false);
  readonly = signal(false);
  required = signal(false);
  hint = signal<string | undefined>(undefined);
  errorMsg = signal<string | undefined>(undefined);
  minLength = signal(0);
  maxLength = signal<number | undefined>(undefined);
  maxResults = signal(10);
  clearable = signal(false);
  loading = signal(false);
  changes: string[] = [];
  lastSelected: SelectOption | null = null;

  onSelected(option: SelectOption): void {
    this.lastSelected = option;
  }
}

@Component({
  selector: 'ea-test-form-host',
  imports: [AutocompleteComponent, ReactiveFormsModule],
  template: `
    <ea-autocomplete
      [formControl]="control"
      [options]="options"
      (blurred)="lastBlur = $event" />
  `,
})
class FormHostComponent {
  readonly autocomplete = viewChild.required(AutocompleteComponent);
  control = new FormControl<string | null>('Banana');
  options = FRUITS;
  lastBlur: FocusEvent | null = null;
}

describe('AutocompleteComponent', () => {
  let fixture: ComponentFixture<TestHostComponent>;
  let host: TestHostComponent;

  function getInput(): HTMLInputElement {
    return fixture.nativeElement.querySelector('.ea-autocomplete__input');
  }

  // The listbox is projected through <ea-popover>, which teleports its surface to
  // document.body and keeps it in the DOM (aria-hidden) while closed. So query the
  // document and treat the list as shown only when the popover surface is open.
  function getListbox(): HTMLElement | null {
    const surface = document.querySelector<HTMLElement>(
      '.ea-popover__surface:not([aria-hidden])',
    );
    return surface?.querySelector<HTMLElement>('.ea-autocomplete__listbox') ?? null;
  }

  function getOptions(): HTMLElement[] {
    const listbox = getListbox();
    return listbox
      ? Array.from(listbox.querySelectorAll<HTMLElement>('.ea-autocomplete__option'))
      : [];
  }

  function getLabel(): HTMLElement | null {
    return fixture.nativeElement.querySelector('.ea-field-label');
  }

  function type(value: string): void {
    const input = getInput();
    input.value = value;
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
  }

  function focus(): void {
    getInput().dispatchEvent(new FocusEvent('focus'));
    fixture.detectChanges();
  }

  function press(key: string): KeyboardEvent {
    const event = new KeyboardEvent('keydown', { key, cancelable: true });
    getInput().dispatchEvent(event);
    fixture.detectChanges();
    return event;
  }

  beforeEach(async () => {
    if (typeof Element.prototype.scrollIntoView !== 'function') {
      Element.prototype.scrollIntoView = () => {};
    }

    await TestBed.configureTestingModule({
      imports: [TestHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TestHostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
  });

  describe('Rendering', () => {
    it('renders an input element', () => {
      expect(getInput()).toBeTruthy();
    });

    it('does not render the listbox by default', () => {
      expect(getListbox()).toBeNull();
    });

    it('renders the label when provided', () => {
      host.label.set('Fruit');
      fixture.detectChanges();

      expect(getLabel()?.textContent).toContain('Fruit');
    });

    it('applies the default size class', () => {
      const wrapper = fixture.nativeElement.querySelector('.ea-autocomplete__wrapper');

      expect(wrapper.classList).toContain('ea-autocomplete__wrapper--md');
    });

    it('applies size classes', () => {
      host.size.set('lg');
      fixture.detectChanges();

      const wrapper = fixture.nativeElement.querySelector('.ea-autocomplete__wrapper');

      expect(wrapper.classList).toContain('ea-autocomplete__wrapper--lg');
    });

    it('marks input as aria-invalid when error is set', () => {
      host.errorMsg.set('Required');
      fixture.detectChanges();

      expect(getInput().getAttribute('aria-invalid')).toBe('true');
    });

    it('sets no character limit by default', () => {
      expect(getInput().hasAttribute('maxlength')).toBe(false);
    });

    it('forwards maxLength to the native input', () => {
      host.maxLength.set(20);
      fixture.detectChanges();

      expect(getInput().getAttribute('maxlength')).toBe('20');
    });

    it('applies aria-label to the input when no label is provided', () => {
      host.ariaLabel.set('Fruit');
      fixture.detectChanges();

      expect(getInput().getAttribute('aria-label')).toBe('Fruit');
    });

    it('still takes the name from the former ariaLabel input', () => {
      host.legacyAriaLabel.set('Fruit');
      fixture.detectChanges();

      expect(getInput().getAttribute('aria-label')).toBe('Fruit');
    });

    it('prefers aria-label over the former ariaLabel input', () => {
      host.ariaLabel.set('Fruit');
      host.legacyAriaLabel.set('Old name');
      fixture.detectChanges();

      expect(getInput().getAttribute('aria-label')).toBe('Fruit');
    });

    it('omits aria-label on the input when a visible label is provided', () => {
      host.label.set('Fruit');
      host.ariaLabel.set('Fruit search');
      fixture.detectChanges();

      expect(getInput().getAttribute('aria-label')).toBeNull();
    });

    it('names the listbox popup from the label or aria-label', () => {
      host.ariaLabel.set('Fruit');
      fixture.detectChanges();

      focus();

      const surface = document.querySelector<HTMLElement>(
        '.ea-popover__surface:not([aria-hidden])',
      );

      expect(surface?.getAttribute('aria-label')).toBe('Fruit');
    });

    it('names the input from aria-labelledby ahead of the label and aria-label', () => {
      host.ariaLabelledby.set('fruit-heading');
      host.ariaLabel.set('Fruit search');
      host.label.set('Fruit');

      fixture.detectChanges();

      expect(getInput().getAttribute('aria-labelledby')).toBe('fruit-heading');
      expect(getInput().getAttribute('aria-label')).toBeNull();
    });

    it('names the listbox popup from aria-labelledby when set', () => {
      host.ariaLabelledby.set('fruit-heading');
      host.ariaLabel.set('Fruit');
      fixture.detectChanges();

      focus();

      const surface = document.querySelector<HTMLElement>(
        '.ea-popover__surface:not([aria-hidden])',
      );
      expect(surface?.getAttribute('aria-labelledby')).toBe('fruit-heading');
      expect(surface?.hasAttribute('aria-label')).toBe(false);
    });

    it('forwards aria-labelledby to the input, leaving the host element bare', () => {
      @Component({
        imports: [AutocompleteComponent],
        template: `
          <span id="fruit-label">Fruit</span>
          <ea-autocomplete aria-labelledby="fruit-label" />
        `,
      })
      class LabelledByHostComponent {}
      const labelledHost = TestBed.createComponent(LabelledByHostComponent);

      labelledHost.detectChanges();

      const element: HTMLElement =
        labelledHost.nativeElement.querySelector('ea-autocomplete');
      expect(element.hasAttribute('aria-labelledby')).toBe(false);
      expect(
        element.querySelector('.ea-autocomplete__input')!.getAttribute('aria-labelledby'),
      ).toBe('fruit-label');
      labelledHost.destroy();
    });
  });

  describe('Filtering', () => {
    it('opens the listbox on focus', () => {
      focus();

      expect(getListbox()).toBeTruthy();
    });

    it('shows all options when input is empty', () => {
      focus();

      expect(getOptions().length).toBe(FRUITS.length);
    });

    it('filters options by label, case-insensitive', () => {
      focus();
      type('ap');

      const labels = getOptions().map(o => o.textContent?.trim());

      expect(labels).toEqual(['Apple', 'Apricot']);
    });

    it('filters past accents a plain keyboard cannot type', () => {
      host.options.set([
        { value: 'jablko', label: 'Jabłko' },
        { value: 'cherry', label: 'Cherry' },
      ]);
      fixture.detectChanges();
      focus();
      type('jab');

      const labels = getOptions().map(o => o.textContent?.trim());

      expect(labels).toEqual(['Jabłko']);
    });

    it('filters to match substrings anywhere in the label', () => {
      focus();
      type('err');

      const labels = getOptions().map(o => o.textContent?.trim());

      expect(labels).toContain('Cherry');
      expect(labels).toContain('Blueberry');
    });

    it('shows the empty message when there are no matches', () => {
      focus();
      type('zzz');

      const empty = getListbox()?.querySelector('.ea-autocomplete__empty');

      expect(empty).toBeTruthy();
      expect(getOptions().length).toBe(0);
    });

    it('announces the empty message from a status region outside the listbox', () => {
      focus();
      type('zzz');

      const status = fixture.nativeElement.querySelector('.ea-autocomplete__status');

      expect(status.getAttribute('role')).toBe('status');
      expect(status.textContent.trim()).toBe('No results');
    });

    describe('loading', () => {
      function surface(): HTMLElement | null {
        return document.querySelector<HTMLElement>(
          '.ea-popover__surface:not([aria-hidden])',
        );
      }

      beforeEach(() => {
        host.loading.set(true);
        fixture.detectChanges();
      });

      it('shows a loading row in place of the empty message', () => {
        focus();
        type('zzz');

        const loading = getListbox()?.querySelector('.ea-autocomplete__loading');

        expect(loading?.textContent).toContain('Loading results');
        expect(getListbox()?.querySelector('.ea-autocomplete__empty')).toBeNull();
      });

      it('announces loading from the status region outside the listbox', () => {
        focus();
        type('zzz');

        const status = fixture.nativeElement.querySelector('.ea-autocomplete__status');

        expect(status.textContent.trim()).toBe('Loading results');
        expect(
          getListbox()
            ?.querySelector('.ea-autocomplete__loading')
            ?.getAttribute('aria-hidden'),
        ).toBe('true');
      });

      it('marks the listbox busy while loading', () => {
        focus();
        type('zzz');

        expect(surface()?.getAttribute('aria-busy')).toBe('true');
      });

      it('keeps showing matching options while loading', () => {
        focus();
        type('ap');

        expect(getOptions().length).toBe(2);
        expect(getListbox()?.querySelector('.ea-autocomplete__loading')).toBeNull();
      });

      it('shows the empty message and clears aria-busy once loading ends', () => {
        focus();
        type('zzz');

        host.loading.set(false);
        fixture.detectChanges();

        expect(getListbox()?.querySelector('.ea-autocomplete__empty')).toBeTruthy();
        expect(surface()?.hasAttribute('aria-busy')).toBe(false);
      });
    });

    it('respects minLength', () => {
      host.minLength.set(2);
      fixture.detectChanges();

      focus();

      expect(getListbox()).toBeNull();

      type('a');

      expect(getListbox()).toBeNull();

      type('ap');

      expect(getListbox()).toBeTruthy();
    });

    it('respects maxResults', () => {
      host.maxResults.set(2);
      fixture.detectChanges();

      focus();

      expect(getOptions().length).toBe(2);
    });
  });

  describe('Selection', () => {
    it('selects an option on mousedown', () => {
      focus();

      const options = getOptions();
      options[0].dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
      fixture.detectChanges();

      expect(host.value()).toBe('Apple');
      expect(host.lastSelected?.value).toBe('apple');
    });

    it('closes the listbox after selecting', () => {
      focus();

      const options = getOptions();
      options[0].dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
      fixture.detectChanges();

      expect(getListbox()).toBeNull();
    });

    it('does not select disabled options', () => {
      focus();
      type('blu');

      const options = getOptions();
      options[0].dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
      fixture.detectChanges();

      expect(host.lastSelected).toBeNull();
      expect(host.value()).toBe('blu');
    });
  });

  describe('Keyboard navigation', () => {
    it('opens on ArrowDown if closed', () => {
      getInput().dispatchEvent(new FocusEvent('focus'));
      // Close first by blurring via Escape flow
      press('Escape');

      press('ArrowDown');

      expect(getListbox()).toBeTruthy();
    });

    it('moves focus down with ArrowDown', () => {
      focus();
      press('ArrowDown');

      expect(getOptions()[0].classList).toContain('ea-autocomplete__option--focused');
    });

    it('skips disabled options when navigating', () => {
      focus();
      type('b');
      press('ArrowDown');

      // "Banana" matches first; next is disabled "Blueberry", so focus clamps to the last valid option
      press('ArrowDown');

      const focused = getOptions().find(o =>
        o.classList.contains('ea-autocomplete__option--focused'),
      );

      expect(focused?.textContent?.trim()).not.toBe('Blueberry');
    });

    it('selects the focused option on Enter', () => {
      focus();
      press('ArrowDown');
      press('Enter');

      expect(host.value()).toBe('Apple');
      expect(host.lastSelected?.value).toBe('apple');
    });

    it('scrolls the newly focused option into view', () => {
      focus();
      const scrollSpy = vi.fn<Element['scrollIntoView']>();
      getOptions()[0].scrollIntoView = scrollSpy;

      press('ArrowDown');

      expect(scrollSpy).toHaveBeenCalledWith({ block: 'nearest' });
    });

    it('closes on Escape', () => {
      focus();

      expect(getListbox()).toBeTruthy();

      press('Escape');

      expect(getListbox()).toBeNull();
    });

    it('moves focus back up with ArrowUp', () => {
      focus();
      press('ArrowDown');
      press('ArrowDown');

      press('ArrowUp');

      expect(getOptions()[0].classList).toContain('ea-autocomplete__option--focused');
      expect(getInput().getAttribute('aria-activedescendant')).toBe(getOptions()[0].id);
    });

    it('keeps the list closed on ArrowUp', () => {
      focus();
      press('Escape');

      const event = press('ArrowUp');

      expect(getListbox()).toBeNull();
      expect(event.defaultPrevented).toBe(true);
    });

    it('leaves Enter to the surrounding form while no option is focused', () => {
      focus();

      const event = press('Enter');

      expect(event.defaultPrevented).toBe(false);
      expect(host.lastSelected).toBeNull();
      expect(getListbox()).toBeTruthy();
    });

    it('leaves Escape to the page once the list is closed', () => {
      focus();
      press('Escape');

      const event = press('Escape');

      expect(event.defaultPrevented).toBe(false);
    });

    it('focuses no option on the arrow keys while nothing matches', () => {
      focus();
      type('zzz');

      press('ArrowDown');
      press('ArrowUp');

      expect(getInput().getAttribute('aria-activedescendant')).toBeNull();
      expect(getListbox()?.textContent).toContain('No results');
    });
  });

  describe('Disabled', () => {
    it('disables the input', () => {
      host.disabled.set(true);
      fixture.detectChanges();

      expect(getInput().disabled).toBe(true);
    });
  });

  describe('Readonly', () => {
    it('ignores the keyboard', () => {
      host.readonly.set(true);
      fixture.detectChanges();

      const event = press('ArrowDown');

      expect(getListbox()).toBeNull();
      expect(event.defaultPrevented).toBe(false);
    });
  });

  describe('Reactive forms', () => {
    let formFixture: ComponentFixture<FormHostComponent>;
    let formHost: FormHostComponent;

    function getFormInput(): HTMLInputElement {
      return formFixture.nativeElement.querySelector('.ea-autocomplete__input');
    }

    beforeEach(() => {
      formFixture = TestBed.createComponent(FormHostComponent);
      formHost = formFixture.componentInstance;
      formFixture.detectChanges();
    });

    afterEach(() => {
      formFixture.destroy();
    });

    it('shows the value the form control holds', () => {
      expect(getFormInput().value).toBe('Banana');
    });

    it('empties the field when the form control is reset to null', () => {
      formHost.control.reset();
      formFixture.detectChanges();

      expect(getFormInput().value).toBe('');
    });

    it('reports typed text and a picked option back to the form control', () => {
      const input = getFormInput();
      input.dispatchEvent(new FocusEvent('focus'));
      input.value = 'Che';
      input.dispatchEvent(new Event('input'));
      formFixture.detectChanges();

      expect(formHost.control.value).toBe('Che');

      getOptions()[0].dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
      formFixture.detectChanges();

      expect(formHost.control.value).toBe('Cherry');
    });

    it('marks the form control touched and emits blurred on blur', () => {
      const blur = new FocusEvent('blur');

      getFormInput().dispatchEvent(blur);

      expect(formHost.control.touched).toBe(true);
      expect(formHost.lastBlur).toBe(blur);
    });

    it('disables the field when the form control is disabled', () => {
      formHost.control.disable();
      formFixture.detectChanges();

      expect(getFormInput().disabled).toBe(true);
    });

    it('moves focus into the input via focus()', () => {
      formHost.autocomplete().focus();

      expect(document.activeElement).toBe(getFormInput());
    });
  });

  describe('Clear button', () => {
    function getClearButton(): HTMLButtonElement | null {
      return fixture.nativeElement.querySelector('.ea-autocomplete__clear');
    }

    beforeEach(() => {
      host.clearable.set(true);
      host.value.set('Apple');
      fixture.detectChanges();
    });

    it('shows only while the field is clearable and holds a value', () => {
      expect(getClearButton()?.getAttribute('aria-label')).toBe('Clear');

      host.value.set('');
      fixture.detectChanges();

      expect(getClearButton()).toBeNull();

      host.value.set('Apple');
      host.clearable.set(false);
      fixture.detectChanges();

      expect(getClearButton()).toBeNull();
    });

    it('hides while the field is disabled', () => {
      host.disabled.set(true);
      fixture.detectChanges();

      expect(getClearButton()).toBeNull();
    });

    it('clears the value, reports the change and refocuses the input on click', () => {
      const focusSpy = vi.spyOn(getInput(), 'focus');

      getClearButton()?.dispatchEvent(new MouseEvent('click'));
      fixture.detectChanges();

      expect(host.value()).toBe('');
      expect(host.changes).toEqual(['']);
      expect(focusSpy).toHaveBeenCalled();
      expect(getClearButton()).toBeNull();
    });

    it('keeps focus in the input on mousedown without clearing', () => {
      const event = new MouseEvent('mousedown', { cancelable: true });

      getClearButton()?.dispatchEvent(event);

      expect(event.defaultPrevented).toBe(true);
      expect(host.value()).toBe('Apple');
    });
  });

  describe('Messages', () => {
    it('shows the hint when provided', () => {
      host.hint.set('Start typing to search');
      fixture.detectChanges();

      const hint = fixture.nativeElement.querySelector(
        '.ea-field-messages__message--hint',
      );

      expect(hint.textContent).toContain('Start typing to search');
    });

    it('shows the error and hides the hint', () => {
      host.hint.set('Hint text');
      host.errorMsg.set('Required');
      fixture.detectChanges();

      const error = fixture.nativeElement.querySelector(
        '.ea-field-messages__message--error',
      );
      const hint = fixture.nativeElement.querySelector(
        '.ea-field-messages__message--hint',
      );

      expect(error.textContent).toContain('Required');
      expect(hint).toBeNull();
    });
  });

  describe('Option groups', () => {
    const groupedFruits: SelectOptionGroup[] = [
      {
        label: 'Recently used',
        options: [{ value: 'cherry', label: 'Cherry' }],
      },
      {
        label: 'All fruits',
        options: [
          { value: 'apple', label: 'Apple' },
          { value: 'apricot', label: 'Apricot' },
        ],
      },
    ];

    function getGroups(): HTMLElement[] {
      const listbox = getListbox();
      return listbox
        ? Array.from(listbox.querySelectorAll<HTMLElement>('[role="group"]'))
        : [];
    }

    function getHeadings(): HTMLElement[] {
      const listbox = getListbox();
      return listbox
        ? Array.from(
            listbox.querySelectorAll<HTMLElement>('.ea-autocomplete__group-label'),
          )
        : [];
    }

    beforeEach(() => {
      host.options.set(groupedFruits);
      fixture.detectChanges();
    });

    it('wraps each group in a labelled role="group" container', () => {
      focus();

      expect(getGroups().map(el => el.getAttribute('aria-label'))).toEqual([
        'Recently used',
        'All fruits',
      ]);
      expect(getHeadings().map(el => el.textContent?.trim())).toEqual([
        'Recently used',
        'All fruits',
      ]);
    });

    it('renders an unlabelled group as a rule with no heading', () => {
      host.options.set([
        { options: groupedFruits[0].options },
        { options: groupedFruits[1].options },
      ]);
      fixture.detectChanges();

      focus();

      expect(
        getListbox()?.querySelectorAll('.ea-autocomplete__group--ruled'),
      ).toHaveLength(1);
      expect(getHeadings()).toHaveLength(0);
    });

    it('drops a group whose options all filter out, heading and all', () => {
      type('apr');

      expect(getGroups().map(el => el.getAttribute('aria-label'))).toEqual([
        'All fruits',
      ]);
      expect(getOptions().map(el => el.textContent?.trim())).toEqual(['Apricot']);
    });

    it('numbers the options across groups, counting options alone', () => {
      focus();

      getOptions().forEach((option, index) => {
        expect(option.id).toMatch(new RegExp(`-option-${index}$`));
      });
    });

    it('walks straight from one group into the next on ArrowDown', () => {
      focus();

      press('ArrowDown');
      press('ArrowDown');
      press('Enter');

      expect(host.value()).toBe('Apple');
    });

    it('caps the total options at maxResults across groups', () => {
      host.maxResults.set(2);
      fixture.detectChanges();

      focus();

      expect(getOptions().map(el => el.textContent?.trim())).toEqual(['Cherry', 'Apple']);
      expect(getGroups()).toHaveLength(2);
    });

    it('leaves a flat option list ungrouped', () => {
      host.options.set(FRUITS);
      fixture.detectChanges();

      focus();

      expect(getGroups()).toHaveLength(0);
      expect(getOptions()).toHaveLength(5);
    });
  });
});
