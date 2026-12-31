import { Component, type DebugElement, signal } from '@angular/core';
import { type ComponentFixture, TestBed } from '@angular/core/testing';
import {
  FormField,
  FormRoot,
  type SchemaPath,
  disabled,
  form,
  max,
  maxLength,
  min,
  minLength,
  required,
  validate,
} from '@angular/forms/signals';
import { By } from '@angular/platform-browser';

import { AutocompleteComponent } from '../autocomplete/autocomplete.component';
import { CalendarComponent } from '../calendar/calendar.component';
import { CheckboxComponent } from '../checkbox/checkbox.component';
import { CodeInputComponent } from '../code-input/code-input.component';
import { ColorPickerComponent } from '../color-picker/color-picker.component';
import {
  DatePickerComponent,
  type DatePickerDateRange,
} from '../date-picker/date-picker.component';
import { DateTimePickerComponent } from '../date-time-picker/date-time-picker.component';
import { DropdownComponent } from '../dropdown/dropdown.component';
import { FormFieldComponent } from '../field/form-field.component';
import { FileUploaderComponent } from '../file-uploader/file-uploader.component';
import { InputComponent } from '../input/input.component';
import { MultiSelectComponent } from '../multi-select/multi-select.component';
import { NumberInputComponent } from '../number-input/number-input.component';
import { RadioGroupComponent } from '../radio/radio-group.component';
import { RadioComponent } from '../radio/radio.component';
import {
  RangeSliderComponent,
  type RangeSliderValue,
} from '../range-slider/range-slider.component';
import { RatingComponent } from '../rating/rating.component';
import { SegmentedComponent } from '../segmented/segmented.component';
import { SliderComponent } from '../slider/slider.component';
import { SortableListComponent } from '../sortable-list/sortable-list.component';
import { SwitchComponent } from '../switch/switch.component';
import { TagInputComponent } from '../tag-input/tag-input.component';
import { TextareaComponent } from '../textarea/textarea.component';
import { TimePickerComponent } from '../time-picker/time-picker.component';
import { TransferListComponent } from '../transfer-list/transfer-list.component';
import { TreeComponent } from '../tree/tree.component';
import type { EaErrorMessages } from './control-error-state';

interface EveryValue {
  autocomplete: string;
  calendar: Date | null;
  checkbox: boolean;
  codeInput: string;
  colorPicker: string | null;
  datePicker: Date | null;
  dateRange: DatePickerDateRange | null;
  dateTimePicker: Date | null;
  dropdown: string;
  fileUploader: readonly File[];
  input: string;
  multiSelect: readonly string[];
  numberInput: number | null;
  radioGroup: string;
  rangeSlider: RangeSliderValue;
  rating: number;
  segmented: string;
  slider: number;
  switch: boolean;
  sortableList: readonly string[];
  tagInput: readonly string[];
  textarea: string;
  timePicker: string | null;
  transferList: readonly string[];
  tree: string | null;
}

const FILLED: EveryValue = {
  autocomplete: 'a',
  calendar: new Date(2026, 5, 1),
  checkbox: true,
  codeInput: '123',
  colorPicker: '#336699',
  datePicker: new Date(2026, 5, 1),
  dateRange: { start: new Date(2026, 5, 1), end: new Date(2026, 5, 4) },
  dateTimePicker: new Date(2026, 5, 1, 14, 30),
  dropdown: 'a',
  fileUploader: [new File(['x'], 'x.txt')],
  input: 'text',
  multiSelect: ['a'],
  numberInput: 4,
  radioGroup: 'a',
  rangeSlider: [10, 20],
  rating: 3,
  segmented: 'a',
  slider: 30,
  switch: true,
  sortableList: ['a'],
  tagInput: ['a'],
  textarea: 'text',
  timePicker: '09:30',
  transferList: ['a'],
  tree: 'a',
};

const KEYS = Object.keys(FILLED) as (keyof EveryValue)[];

/** The model each control keeps its value in, where that isn't `value`. */
const VALUE_PROPERTY: Partial<Record<keyof EveryValue, string>> = {
  checkbox: 'checked',
  dateRange: 'range',
  switch: 'checked',
  transferList: 'selectedIds',
  tree: 'selectedId',
};

@Component({
  imports: [
    FormField,
    AutocompleteComponent,
    CalendarComponent,
    CheckboxComponent,
    CodeInputComponent,
    ColorPickerComponent,
    DatePickerComponent,
    DateTimePickerComponent,
    DropdownComponent,
    FileUploaderComponent,
    InputComponent,
    MultiSelectComponent,
    NumberInputComponent,
    RadioComponent,
    RadioGroupComponent,
    RangeSliderComponent,
    RatingComponent,
    SegmentedComponent,
    SliderComponent,
    SwitchComponent,
    TextareaComponent,
    SortableListComponent,
    TagInputComponent,
    TimePickerComponent,
    TransferListComponent,
    TreeComponent,
  ],
  template: `
    <ea-autocomplete
      data-key="autocomplete"
      label="Autocomplete"
      [options]="options"
      [formField]="fields.autocomplete" />
    <ea-calendar
      data-key="calendar"
      label="Calendar"
      labelHelp="Pick a day"
      [formField]="fields.calendar" />
    <ea-checkbox
      data-key="checkbox"
      label="Checkbox"
      [formField]="fields.checkbox" />
    <ea-code-input
      data-key="codeInput"
      label="Code"
      [formField]="fields.codeInput" />
    <ea-color-picker
      data-key="colorPicker"
      label="Color"
      [formField]="fields.colorPicker" />
    <ea-date-picker
      data-key="datePicker"
      label="Date"
      labelHelp="Pick a day"
      [formField]="fields.datePicker" />
    <ea-date-picker
      data-key="dateRange"
      label="Dates"
      mode="range"
      [formField]="$any(fields.dateRange)" />
    <ea-date-time-picker
      data-key="dateTimePicker"
      label="Date and time"
      [formField]="fields.dateTimePicker" />
    <ea-dropdown
      data-key="dropdown"
      label="Dropdown"
      [options]="options"
      [formField]="fields.dropdown" />
    <ea-file-uploader
      data-key="fileUploader"
      label="Files"
      [formField]="fields.fileUploader" />
    <ea-input
      data-key="input"
      label="Input"
      [formField]="fields.input" />
    <ea-multi-select
      data-key="multiSelect"
      label="Multi-select"
      labelHelp="Pick any"
      [options]="options"
      [formField]="fields.multiSelect" />
    <ea-number-input
      data-key="numberInput"
      label="Number"
      [formField]="fields.numberInput" />
    <ea-radio-group
      data-key="radioGroup"
      label="Radio"
      [formField]="fields.radioGroup">
      <ea-radio
        value="a"
        label="A" />
    </ea-radio-group>
    <ea-range-slider
      data-key="rangeSlider"
      label="Range"
      [formField]="fields.rangeSlider" />
    <ea-rating
      data-key="rating"
      label="Rating"
      [formField]="fields.rating" />
    <ea-segmented
      data-key="segmented"
      label="Segmented"
      [options]="options"
      [formField]="fields.segmented" />
    <ea-slider
      data-key="slider"
      label="Slider"
      [formField]="fields.slider" />
    <ea-switch
      data-key="switch"
      label="Switch"
      [formField]="fields.switch" />
    <ea-textarea
      data-key="textarea"
      label="Textarea"
      [formField]="fields.textarea" />
    <ea-time-picker
      data-key="timePicker"
      label="Time"
      [formField]="fields.timePicker" />
    <ea-sortable-list
      data-key="sortableList"
      label="Order"
      [items]="items"
      [formField]="fields.sortableList" />
    <ea-tag-input
      data-key="tagInput"
      label="Tags"
      [formField]="fields.tagInput" />
    <ea-transfer-list
      data-key="transferList"
      label="Transfer"
      [items]="items"
      [formField]="fields.transferList" />
    <ea-tree
      data-key="tree"
      label="Tree"
      [nodes]="items"
      [formField]="fields.tree" />
  `,
})
class EveryControlComponent {
  readonly options = [{ value: 'a', label: 'A' }];
  readonly items = [{ id: 'a', label: 'A' }];
  readonly locked = signal(false);
  readonly model = signal<EveryValue>(FILLED);
  readonly fields = form(this.model, path => {
    disabled(path, () => this.locked());
    for (const key of KEYS) {
      // One signature for every field, whatever the type of its value
      const field = path[key] as SchemaPath<unknown>;
      required(field);
      validate(field, () => ({ kind: 'refused', message: `No ${key}` }));
    }
  });
}

async function settle(fixture: ComponentFixture<unknown>): Promise<void> {
  fixture.detectChanges();
  await fixture.whenStable();
}

describe('every form control bound with [formField]', () => {
  let fixture: ComponentFixture<EveryControlComponent>;

  const controlFor = (key: keyof EveryValue): DebugElement =>
    fixture.debugElement.query(By.css(`[data-key="${key}"]`));

  beforeEach(async () => {
    fixture = TestBed.createComponent(EveryControlComponent);
    document.body.appendChild(fixture.nativeElement);
    await settle(fixture);
  });

  afterEach(() => fixture.nativeElement.remove());

  // The color picker reads colors through a canvas, which happy-dom doesn't draw
  const readable = KEYS.filter(key => key !== 'colorPicker');

  it.each(readable)('gives %s the value of its field', key => {
    const property = VALUE_PROPERTY[key] ?? 'value';

    const value = controlFor(key).componentInstance[property]();

    expect(value).toEqual(FILLED[key]);
  });

  it.each(KEYS)('marks %s required', key => {
    const { componentInstance } = controlFor(key);

    expect(componentInstance.required()).toBe(true);
  });

  it.each(KEYS)('disables %s along with its field', async key => {
    fixture.componentInstance.locked.set(true);
    await settle(fixture);

    const { nativeElement } = controlFor(key);

    expect(
      nativeElement.querySelector(':disabled, [aria-disabled="true"]'),
    ).not.toBeNull();
  });

  it.each(KEYS)('shows the error of %s once the app marks it touched', async key => {
    fixture.componentInstance.fields[key]().markAsTouched();
    await settle(fixture);

    const { nativeElement } = controlFor(key);

    expect(nativeElement.textContent).toContain(`No ${key}`);
  });

  it.each(KEYS)('moves focus into %s when the form asks', key => {
    fixture.componentInstance.fields[key]().focusBoundControl();

    const { nativeElement } = controlFor(key);

    expect(nativeElement.contains(document.activeElement)).toBe(true);
    expect(document.activeElement?.closest('ea-field-label')).toBeNull();
  });

  it.each(KEYS)('moves focus into %s with its focus method', key => {
    const { componentInstance, nativeElement } = controlFor(key);

    componentInstance.focus();

    expect(nativeElement.contains(document.activeElement)).toBe(true);
    expect(document.activeElement?.closest('ea-field-label')).toBeNull();
  });

  it('focuses the date field rather than its calendar button', () => {
    fixture.componentInstance.fields.datePicker().focusBoundControl();

    expect(document.activeElement?.tagName).toBe('INPUT');
  });
});

@Component({
  imports: [FormField, FormRoot, FormFieldComponent, InputComponent, SliderComponent],
  template: `
    <form [formRoot]="fields">
      <ea-input
        label="Name"
        [errorMessages]="errorMessages()"
        [formField]="fields.name" />
      <ea-slider
        label="Volume"
        [formField]="fields.volume" />
      <ea-form-field label="City">
        <input
          class="city"
          [formField]="fields.city" />
      </ea-form-field>
    </form>
  `,
})
class SignupComponent {
  readonly errorMessages = signal<EaErrorMessages | undefined>(undefined);
  readonly ceiling = signal<number | undefined>(undefined);
  readonly model = signal({ name: '', volume: 20, city: '' });
  readonly fields = form(this.model, path => {
    required(path.name);
    minLength(path.name, 3);
    maxLength(path.name, 5);
    validate(path.name, ({ value }) =>
      value() === 'admin' ? { kind: 'taken', message: 'Already taken' } : null,
    );
    validate(path.name, ({ value }) => (value() === 'root' ? { kind: 'odd' } : null));
    min(path.volume, 10);
    max(path.volume, () => this.ceiling());
    required(path.city);
  });
}

describe('signal form errors', () => {
  let fixture: ComponentFixture<SignupComponent>;
  let host: SignupComponent;
  let element: HTMLElement;
  let name: HTMLInputElement;

  async function type(text: string): Promise<void> {
    name.focus();
    name.value = text;
    name.dispatchEvent(new Event('input', { bubbles: true }));
    await settle(fixture);
  }

  async function leave(): Promise<void> {
    name.blur();
    await settle(fixture);
  }

  async function submitForm(): Promise<void> {
    host.fields().markAsTouched();
    element
      .querySelector('form')!
      .dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    await settle(fixture);
  }

  const nameError = (): string | undefined =>
    element.querySelector('ea-input ea-field-messages')?.textContent?.trim();

  beforeEach(async () => {
    fixture = TestBed.createComponent(SignupComponent);
    host = fixture.componentInstance;
    element = fixture.nativeElement;
    document.body.appendChild(element);
    await settle(fixture);
    name = element.querySelector('ea-input input')!;
  });

  afterEach(() => element.remove());

  it('writes what the user types to the field', async () => {
    await type('Ada');

    expect(host.model().name).toBe('Ada');
    expect(host.fields.name().dirty()).toBe(true);
  });

  it('marks the field touched once the user leaves it', async () => {
    await type('Ada');
    await leave();

    expect(host.fields.name().touched()).toBe(true);
    expect(nameError()).toBe('');
  });

  it.each([
    ['', 'This field is required'],
    ['Al', 'Must be at least 3 characters'],
    ['Alexandra', 'Must be at most 5 characters'],
    ['admin', 'Already taken'],
    ['root', 'Invalid value'],
  ])('answers "%s" with "%s"', async (text, message) => {
    await type('x');
    await type(text);
    await leave();

    expect(nameError()).toBe(message);
  });

  it.each([
    ['minLength', 'Too short'],
    ['minlength', 'Too short'],
  ])('lets errorMessages replace the text under %s', async (key, message) => {
    host.errorMessages.set({ [key]: message });
    await type('Al');
    await leave();

    expect(nameError()).toBe(message);
  });

  it("prefers errorMessages over the rule's own message", async () => {
    host.errorMessages.set({ taken: 'Pick another name' });
    await type('admin');
    await leave();

    expect(nameError()).toBe('Pick another name');
  });

  it('hides an error whose key errorMessages sets to null', async () => {
    host.errorMessages.set({ minlength: null });
    await type('Al');
    await leave();

    expect(nameError()).toBe('');
  });

  it('holds a new error back until focus leaves the field', async () => {
    await type('Al');
    host.fields.name().markAsTouched();
    await settle(fixture);
    const errorWhileEditing = nameError();

    await leave();

    expect(errorWhileEditing).toBe('');
    expect(nameError()).toBe('Must be at least 3 characters');
  });

  it('stays quiet after the user tabs past an empty required field', async () => {
    name.focus();
    await leave();

    expect(host.fields.name().touched()).toBe(true);
    expect(nameError()).toBe('');
  });

  it('flags a field the user tabbed past once the form is submitted', async () => {
    name.focus();
    await leave();

    await submitForm();

    expect(nameError()).toBe('This field is required');
  });

  it('keeps the error of a field submitted from inside once focus leaves it', async () => {
    name.focus();
    await submitForm();
    const errorWhileFocused = nameError();

    await leave();

    expect(errorWhileFocused).toBe('This field is required');
    expect(nameError()).toBe('This field is required');
  });

  it('clears the error on reset and stays quiet when tabbed past again', async () => {
    await submitForm();
    host.fields().reset();
    await settle(fixture);
    const errorAfterReset = nameError();

    name.focus();
    await leave();

    expect(errorAfterReset).toBe('');
    expect(nameError()).toBe('');
  });

  it('takes a slider limit from the validator and keeps the default without one', async () => {
    const thumb = element.querySelector('[role="slider"]')!;
    const before = [
      thumb.getAttribute('aria-valuemin'),
      thumb.getAttribute('aria-valuemax'),
    ];

    host.ceiling.set(40);
    await settle(fixture);

    expect(before).toEqual(['10', '100']);
    expect(thumb.getAttribute('aria-valuemax')).toBe('40');

    host.ceiling.set(undefined);
    await settle(fixture);

    expect(thumb.getAttribute('aria-valuemax')).toBe('100');
  });

  it('shows the error of a native control inside ea-form-field', async () => {
    await submitForm();

    const city = element.querySelector('.city')!;

    expect(element.querySelector('ea-form-field')?.textContent).toContain(
      'This field is required',
    );
    expect(city.getAttribute('aria-invalid')).toBe('true');
  });
});
