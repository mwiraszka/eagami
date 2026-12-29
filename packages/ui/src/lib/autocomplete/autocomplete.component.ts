import { NgComponentOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  type ElementRef,
  computed,
  forwardRef,
  inject,
  input,
  model,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { type ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

import { LabelledFieldControlBase } from '../field/field-base.directive';
import { FieldLabelComponent } from '../field/field-label.component';
import { FieldMessagesComponent } from '../field/field-messages.component';
import { injectControlErrorState } from '../forms/control-error-state';
import { limitOr } from '../forms/limit-input';
import { EagamiI18nService } from '../i18n/i18n.service';
import { XIconComponent } from '../icons/x.component';
import { OptionWindow } from '../option-window';
import { PopoverComponent } from '../popover/popover.component';
import { type SelectOption, type SelectOptions, isGrouped } from '../select-option';
import {
  filterGroups,
  flattenGroups,
  foldForSearch,
  limitGroups,
  toGroups,
  toRenderedGroups,
} from '../select-option-list';
import { type EaSize } from '../sizes';
import { SpinnerComponent } from '../spinner/spinner.component';
import { uniqueId } from '../unique-id';

/** Visual size of the autocomplete input. */
export type AutocompleteSize = EaSize;

/**
 * Text input paired with a filtered suggestion list. Filters options by
 * case-insensitive substring match, supports arrow-key navigation, and
 * implements `ControlValueAccessor` for use with reactive and template-driven
 * forms.
 */
@Component({
  selector: 'ea-autocomplete',
  imports: [
    NgComponentOutlet,
    FieldLabelComponent,
    FieldMessagesComponent,
    PopoverComponent,
    SpinnerComponent,
    XIconComponent,
  ],
  templateUrl: './autocomplete.component.html',
  styleUrl: './autocomplete.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // The name belongs on the native input, which forwards it, not on the host element
  host: {
    '[attr.aria-label]': 'null',
    '[attr.aria-labelledby]': 'null',
  },
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => AutocompleteComponent),
      multi: true,
    },
  ],
})
export class AutocompleteComponent
  extends LabelledFieldControlBase
  implements ControlValueAccessor
{
  private readonly inputEl = viewChild<ElementRef<HTMLInputElement>>('inputEl');
  private readonly listEl = viewChild<ElementRef<HTMLElement>>('listEl');
  private readonly optionsStart = viewChild<ElementRef<HTMLElement>>('optionsStart');
  private readonly i18n = inject(EagamiI18nService);

  /** Accessible name for the input and suggestion list when no visible label is provided. */
  readonly ariaLabel = input<string | undefined>(undefined, { alias: 'aria-label' });
  /** @deprecated Use `aria-label`, which wins when both are set. */
  readonly legacyAriaLabel = input<string | undefined>(undefined, { alias: 'ariaLabel' });
  /** Space-separated ids of the elements whose text names the input and suggestion list, such as a label outside the component. */
  readonly ariaLabelledby = input<string | undefined>(undefined, {
    alias: 'aria-labelledby',
  });
  readonly placeholder = input<string>('');
  /** Selectable options, either flat or split into groups. */
  readonly options = input<SelectOptions>([]);
  readonly size = input<AutocompleteSize>('md');
  readonly disabled = input<boolean>(false);
  readonly readonly = input<boolean>(false);
  readonly minLength = input<number, number | undefined>(0, { transform: limitOr(0) });
  /** Maximum number of characters the input accepts (native `maxlength`). */
  readonly maxLength = input<number | undefined>(undefined);
  readonly maxResults = input<number>(10);
  /** Shows a clear button while the field has a value. */
  readonly clearable = input<boolean>(false);
  readonly emptyMessage = input<string | undefined>(undefined);
  /** Shows a loading row in place of the empty message while results are fetched, such as during a server-side search. */
  readonly loading = input<boolean>(false);
  readonly id = input<string>(uniqueId('ea-autocomplete'));

  readonly value = model<string>('');

  /** Fires when the user picks an option from the suggestion list. */
  readonly selected = output<SelectOption>();
  /** Fires whenever the input text changes, including on free-text edits. */
  readonly changed = output<string>();
  /** Fires when the input receives focus. */
  readonly focused = output<FocusEvent>();
  /** Fires when the input loses focus. */
  readonly blurred = output<FocusEvent>();

  readonly isOpen = signal(false);
  readonly isFocused = signal(false);
  readonly focusedIndex = signal(-1);
  private readonly _formDisabled = signal(false);
  private justSelected = false;

  private onChange: (value: string) => void = () => {};
  private onTouched: () => void = () => {};

  protected readonly resolvedAriaLabel = computed(
    () => this.ariaLabel() ?? this.legacyAriaLabel(),
  );

  readonly isDisabled = computed(() => this.disabled() || this._formDisabled());

  readonly showClear = computed(
    () => this.clearable() && !!this.value() && !this.isDisabled() && !this.readonly(),
  );

  protected readonly clearLabel = computed(() => this.i18n.messages().input.clear);

  private readonly errorState = injectControlErrorState({
    errorMsg: this.errorMsg,
    errorMessages: this.errorMessages,
    showErrorsOn: this.showErrorsOn,
    focus: () => this.focus(),
  });
  readonly errorText = this.errorState.error;
  readonly hasError = this.errorState.hasError;
  readonly showError = this.hasError;
  readonly showHint = computed(() => !!this.hint() && !this.hasError());

  private readonly optionGroups = computed(() => toGroups(this.options()));

  /** Whether the consumer supplied groups, which the list exposes as ARIA groups. */
  protected readonly grouped = computed(() => isGrouped(this.options()));

  private readonly filteredGroups = computed(() => {
    const query = foldForSearch(this.value().trim());
    const groups = this.optionGroups();

    if (query.length < this.minLength()) {
      return [];
    }

    const matched = query
      ? filterGroups(groups, o => foldForSearch(o.label).includes(query))
      : groups;

    return limitGroups(matched, this.maxResults());
  });

  readonly filteredOptions = computed<SelectOption[]>(() =>
    flattenGroups(this.filteredGroups()),
  );

  /** Groups to render, each option carrying its index into `filteredOptions`. */
  private readonly renderedGroups = computed(() =>
    toRenderedGroups(this.filteredGroups()),
  );

  // An option repeated across groups renders twice, but a single-select listbox
  // may only mark one option selected
  protected readonly selectedIndex = computed(() =>
    this.filteredOptions().findIndex(o => o.label === this.value()),
  );

  readonly showList = computed(
    () => this.isOpen() && this.value().length >= this.minLength(),
  );

  protected readonly optionWindow = new OptionWindow({
    groups: this.renderedGroups,
    focused: this.focusedIndex,
    open: this.showList,
    list: this.listEl,
    start: this.optionsStart,
    rowId: index => `${this.id()}-option-${index}`,
  });

  readonly showEmpty = computed(
    () => this.showList() && this.filteredOptions().length === 0,
  );

  /** Empty-list message, falling back to the active locale's translation. */
  readonly resolvedEmptyMessage = computed(
    () => this.emptyMessage() ?? this.i18n.messages().autocomplete.empty,
  );

  protected readonly loadingText = computed(
    () => this.i18n.messages().autocomplete.loading,
  );

  // A listbox may only hold options and groups, so the loading and empty states
  // are announced from a status region beside it that exists before they change
  protected readonly statusText = computed(() => {
    if (!this.showEmpty()) {
      return '';
    }
    return this.loading() ? this.loadingText() : this.resolvedEmptyMessage();
  });

  readonly wrapperClasses = computed(() => ({
    [`ea-autocomplete__wrapper--${this.size()}`]: true,
    'ea-autocomplete__wrapper--error': this.hasError(),
    'ea-autocomplete__wrapper--focused': this.isFocused() && !this.readonly(),
    'ea-autocomplete__wrapper--readonly': this.readonly(),
    'ea-autocomplete__wrapper--disabled': this.isDisabled(),
  }));

  readonly listboxClasses = computed(() => ({
    [`ea-autocomplete__listbox--${this.size()}`]: true,
  }));

  writeValue(val: string): void {
    this.value.set(val ?? '');
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this._formDisabled.set(isDisabled);
  }

  handleInput(event: Event): void {
    const next = (event.target as HTMLInputElement).value;
    this.value.set(next);
    this.onChange(next);
    this.changed.emit(next);
    this.isOpen.set(true);
    this.focusedIndex.set(-1);
  }

  handleFocus(event: FocusEvent): void {
    this.isFocused.set(true);
    this.focused.emit(event);
    if (this.justSelected) {
      this.justSelected = false;
      return;
    }
    if (this.value().length >= this.minLength()) {
      this.isOpen.set(true);
    }
  }

  handleBlur(event: FocusEvent): void {
    this.isFocused.set(false);
    this.onTouched();
    this.blurred.emit(event);
  }

  handleKeydown(event: KeyboardEvent): void {
    if (this.isDisabled() || this.readonly()) {
      return;
    }

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        if (!this.isOpen()) {
          this.isOpen.set(true);
        } else {
          this.moveFocus(1);
        }
        break;
      case 'ArrowUp':
        event.preventDefault();
        if (this.isOpen()) {
          this.moveFocus(-1);
        }
        break;
      case 'Enter': {
        const opts = this.filteredOptions();
        const idx = this.focusedIndex();
        if (this.isOpen() && idx >= 0 && idx < opts.length && !opts[idx].disabled) {
          event.preventDefault();
          this.selectOption(opts[idx]);
        }
        break;
      }
      case 'Escape':
        if (this.isOpen()) {
          event.preventDefault();
          this.close();
        }
        break;
    }
  }

  /** Programmatically selects the given option, updating the value and closing the list. */
  selectOption(option: SelectOption): void {
    if (option.disabled || this.isDisabled()) {
      return;
    }
    this.value.set(option.label);
    this.onChange(option.label);
    this.changed.emit(option.label);
    this.selected.emit(option);
    this.justSelected = true;
    this.close();
    this.inputEl()?.nativeElement.focus();
  }

  // Keeps focus in the input while the mouse presses the clear button
  protected onClearMousedown(event: MouseEvent): void {
    event.preventDefault();
  }

  /** Clears the current value and restores focus to the input. */
  clear(): void {
    this.value.set('');
    this.onChange('');
    this.changed.emit('');
    this.focusedIndex.set(-1);
    this.inputEl()?.nativeElement.focus();
  }

  /** Closes the suggestion list without changing the current value. */
  close(): void {
    this.isOpen.set(false);
    this.focusedIndex.set(-1);
  }

  /** Moves keyboard focus to the underlying text input. */
  override focus(): void {
    this.inputEl()?.nativeElement.focus();
  }

  private moveFocus(delta: number): void {
    const opts = this.filteredOptions();
    if (opts.length === 0) {
      return;
    }
    let idx = this.focusedIndex() + delta;
    while (idx >= 0 && idx < opts.length && opts[idx].disabled) {
      idx += delta;
    }
    if (idx < 0 || idx >= opts.length) {
      return;
    }
    this.focusedIndex.set(idx);
    this.optionWindow.reveal(idx);
  }
}
