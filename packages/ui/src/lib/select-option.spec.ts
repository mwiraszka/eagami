import { type Type } from '@angular/core';
import { type ComponentFixture, TestBed } from '@angular/core/testing';

import { AutocompleteComponent } from './autocomplete/autocomplete.component';
import { DropdownComponent } from './dropdown/dropdown.component';
import { HeartIconComponent } from './icons/heart.component';
import { MultiSelectComponent } from './multi-select/multi-select.component';
import type { SelectOption } from './select-option';

const OPTIONS: SelectOption[] = [
  {
    value: 'tulip',
    label: 'Tulip',
    icon: HeartIconComponent,
    description: 'Flowers in spring',
  },
  { value: 'fern', label: 'Fern' },
];

type SelectLike = DropdownComponent | AutocompleteComponent | MultiSelectComponent;

const CONTROLS: { name: string; type: Type<SelectLike>; option: string }[] = [
  { name: 'dropdown', type: DropdownComponent, option: '.ea-dropdown__option' },
  {
    name: 'autocomplete',
    type: AutocompleteComponent,
    option: '.ea-autocomplete__option',
  },
  {
    name: 'multi-select',
    type: MultiSelectComponent,
    option: '.ea-multi-select__option',
  },
];

describe.each(CONTROLS)('$name options with an icon and a description', control => {
  let fixture: ComponentFixture<SelectLike>;

  function options(): HTMLElement[] {
    return Array.from(
      document.body.querySelectorAll<HTMLElement>(
        `.ea-popover__surface ${control.option}:not(${control.option}--select-all)`,
      ),
    );
  }

  async function openList(): Promise<void> {
    const element: HTMLElement = fixture.nativeElement;
    const input = element.querySelector<HTMLInputElement>('input');
    if (control.type === AutocompleteComponent && input) {
      input.dispatchEvent(new FocusEvent('focus'));
    } else {
      element.querySelector<HTMLElement>('[role="combobox"]')!.click();
    }
    fixture.detectChanges();
    await new Promise<void>(resolve => requestAnimationFrame(() => resolve()));
    fixture.detectChanges();
  }

  beforeEach(async () => {
    fixture = TestBed.createComponent(control.type);
    fixture.componentRef.setInput('options', OPTIONS);
    fixture.componentRef.setInput('label', 'Plant');
    document.body.appendChild(fixture.nativeElement);
    fixture.detectChanges();
    await openList();
  });

  afterEach(() => {
    fixture.nativeElement.remove();
    fixture.destroy();
    document.querySelectorAll('.ea-popover__surface').forEach(node => node.remove());
  });

  it('shows the icon before the label, hidden from screen readers', () => {
    const icon = options()[0].querySelector(`${control.option}-icon`);

    expect(icon?.getAttribute('aria-hidden')).toBe('true');
    expect(icon?.querySelector('ea-icon-heart')).not.toBeNull();
    expect(options()[1].querySelector(`${control.option}-icon`)).toBeNull();
  });

  it('names the option by its label and describes it by its description', () => {
    const [tulip] = options();
    const label = document.getElementById(tulip.getAttribute('aria-labelledby')!);
    const description = document.getElementById(tulip.getAttribute('aria-describedby')!);

    expect(label?.textContent?.trim()).toBe('Tulip');
    expect(description?.textContent?.trim()).toBe('Flowers in spring');
    expect(tulip.contains(description)).toBe(true);
  });

  it('leaves an option without a description named by its content', () => {
    const fern = options()[1];

    expect(fern.hasAttribute('aria-labelledby')).toBe(false);
    expect(fern.hasAttribute('aria-describedby')).toBe(false);
    expect(fern.querySelector(`${control.option}-description`)).toBeNull();
  });
});

describe('dropdown trigger with an icon option chosen', () => {
  let fixture: ComponentFixture<DropdownComponent>;

  const triggerIcon = (): Element | null =>
    fixture.nativeElement.querySelector('.ea-dropdown__trigger .ea-dropdown__value-icon');

  beforeEach(() => {
    fixture = TestBed.createComponent(DropdownComponent);
    fixture.componentRef.setInput('options', OPTIONS);
    fixture.detectChanges();
  });

  afterEach(() => fixture.destroy());

  it('shows the icon of the chosen option beside its label', () => {
    fixture.componentInstance.value.set('tulip');
    fixture.detectChanges();

    expect(triggerIcon()?.querySelector('ea-icon-heart')).not.toBeNull();
    expect(triggerIcon()?.getAttribute('aria-hidden')).toBe('true');
  });

  it('shows no icon for an option without one', () => {
    fixture.componentInstance.value.set('fern');
    fixture.detectChanges();

    expect(triggerIcon()).toBeNull();
  });
});
