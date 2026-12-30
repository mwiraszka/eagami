import { NgComponentOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  type ElementRef,
  Injector,
  afterNextRender,
  afterRenderEffect,
  computed,
  effect,
  forwardRef,
  inject,
  input,
  linkedSignal,
  model,
  output,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { type ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

import { LabelledFieldControlBase } from '../field/field-base.directive';
import { FieldLabelComponent } from '../field/field-label.component';
import { FieldMessagesComponent } from '../field/field-messages.component';
import { injectControlErrorState } from '../forms/control-error-state';
import { EagamiI18nService } from '../i18n/i18n.service';
import { ChevronDownIconComponent } from '../icons/chevron-down.component';
import { SearchIconComponent } from '../icons/search.component';
import { XIconComponent } from '../icons/x.component';
import { OptionWindow } from '../option-window';
import { PopoverComponent } from '../popover/popover.component';
import { type SelectOption, type SelectOptions, isGrouped } from '../select-option';
import {
  filterGroups,
  flattenGroups,
  foldForSearch,
  toGroups,
  toRenderedGroups,
} from '../select-option-list';
import { type EaSize } from '../sizes';
import { SpinnerComponent } from '../spinner/spinner.component';
import { Typeahead, isTypedCharacter } from '../typeahead';
import { uniqueId } from '../unique-id';

/** Visual size of the dropdown trigger. */
export type DropdownSize = EaSize;

/** Keys the search field hands to the option list rather than its own text. */
const LIST_KEYS = new Set(['ArrowDown', 'ArrowUp', 'Home', 'End', 'Enter', 'Escape']);

/**
 * Single-select dropdown with a custom popup list. Supports keyboard
 * navigation (arrow keys, Enter/Space to select, Escape to close), closes
 * on outside click or viewport scroll/resize, and integrates with Angular
 * forms via `ControlValueAccessor`. Optionally offers a clear button on the
 * trigger and a search field above the options. Positioning, dismissal, and
 * SSR-safe scroll handling are provided by `<ea-popover>`.
 */
@Component({
  selector: 'ea-dropdown',
  imports: [
    NgComponentOutlet,
    ChevronDownIconComponent,
    FieldLabelComponent,
    FieldMessagesComponent,
    PopoverComponent,
    SearchIconComponent,
    SpinnerComponent,
    XIconComponent,
  ],
  templateUrl: './dropdown.component.html',
  styleUrl: './dropdown.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // The name belongs on the inner element that forwards it, not on the host element
  host: {
    '[attr.aria-label]': 'null',
    '[attr.aria-labelledby]': 'null',
  },
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => DropdownComponent),
      multi: true,
    },
  ],
})
export class DropdownComponent
  extends LabelledFieldControlBase
  implements ControlValueAccessor
{
  private readonly elRef = viewChild<ElementRef<HTMLElement>>('triggerEl');
  private readonly popover = viewChild(PopoverComponent);
  private readonly searchEl = viewChild<ElementRef<HTMLInputElement>>('searchEl');
  private readonly listEl = viewChild<ElementRef<HTMLElement>>('listEl');
  private readonly optionsStart = viewChild<ElementRef<HTMLElement>>('optionsStart');
  private readonly document = inject(DOCUMENT);
  protected readonly i18n = inject(EagamiI18nService);
  private readonly injector = inject(Injector);

  /** Accessible name for the dropdown when no visible `label` is set. */
  readonly ariaLabel = input<string | undefined>(undefined, { alias: 'aria-label' });
  /** Space-separated ids of the elements whose text names the dropdown, such as a label outside the component. */
  readonly ariaLabelledby = input<string | undefined>(undefined, {
    alias: 'aria-labelledby',
  });
  readonly placeholder = input<string | undefined>(undefined);
  /** Selectable options, either flat or split into groups. */
  readonly options = input<SelectOptions>([]);
  readonly size = input<DropdownSize>('md');
  readonly disabled = input<boolean>(false);
  readonly readonly = input<boolean>(false);
  /** Shows a clear button on the trigger while an option is selected. */
  readonly clearable = input<boolean>(false);
  /** Adds a search field above the options that filters them as the user types. */
  readonly searchable = input<boolean>(false);
  /** Shows a loading row while there are no options to show, such as during a server-side search. */
  readonly loading = input<boolean>(false);
  /**
   * Leaves matching the search text to the app, for options that come from a server:
   * `options` are listed as given, and the chosen one keeps its label when a
   * later search leaves it out of them. Fetch the options on `searched`.
   */
  readonly remoteSearch = input<boolean>(false);
  readonly id = input<string>(uniqueId('ea-dropdown'));

  readonly value = model<string>('');

  /** Fires with the new value when the user selects an option or clears the selection. */
  readonly changed = output<string>();

  /** Fires with the search text as the user types, and with an empty string once it is cleared. */
  readonly searched = output<string>();

  readonly isOpen = signal(false);
  readonly focusedIndex = signal(-1);
  protected readonly searchTerm = signal('');
  private readonly _formDisabled = signal(false);

  private readonly typeahead = new Typeahead();

  private onChange: (value: string) => void = () => {};
  private onTouched: () => void = () => {};

  constructor() {
    super();

    // Options that arrive while the list is open bring new rows for the keyboard to start from
    effect(() => {
      this.optionValues();
      untracked(() => {
        if (this.isOpen() && (this.remoteSearch() || this.focusedIndex() < 0)) {
          this.focusFirstMatch();
        }
      });
    });

    // The panel stays invisible until the popover has measured itself, and an
    // invisible input cannot take focus, so the focus call waits on that signal
    afterRenderEffect(() => {
      if (this.searchable() && this.popover()?.isPositioned()) {
        untracked(() => this.searchEl()?.nativeElement.focus());
      }
    });

    // Opens at the selected option, which cannot be scrolled to until the panel shows
    afterRenderEffect(() => {
      if (this.popover()?.isPositioned()) {
        untracked(() => {
          if (this.focusedIndex() >= 0) {
            this.optionWindow.reveal(this.focusedIndex());
          }
        });
      }
    });
  }

  readonly isDisabled = computed(() => this.disabled() || this._formDisabled());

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

  /** Every option in the order given, flattened across groups. */
  private readonly flatOptions = computed(() => flattenGroups(this.optionGroups()));

  private readonly filteredGroups = computed(() => {
    const term = foldForSearch(this.searchTerm().trim());
    const groups = this.optionGroups();
    return term && !this.remoteSearch()
      ? filterGroups(groups, o => foldForSearch(o.label).includes(term))
      : groups;
  });

  /** Options matching the search text, flattened across groups; drives all index maths. */
  protected readonly filteredOptions = computed(() =>
    flattenGroups(this.filteredGroups()),
  );

  /** Groups to render, each option carrying its index into the filtered list. */
  private readonly renderedGroups = computed(() =>
    toRenderedGroups(this.filteredGroups()),
  );

  protected readonly optionWindow = new OptionWindow({
    groups: this.renderedGroups,
    focused: this.focusedIndex,
    open: this.isOpen,
    list: this.listEl,
    start: this.optionsStart,
    rowId: index => `${this.id()}-option-${index}`,
  });

  // A value repeated across groups renders twice, but a single-select listbox
  // may only mark one option selected
  protected readonly selectedIndex = computed(() =>
    this.filteredOptions().findIndex(o => o.value === this.value()),
  );

  // Changes only when the options do, whatever array they come in
  private readonly optionValues = computed(() =>
    JSON.stringify(this.flatOptions().map(o => o.value)),
  );

  private readonly selectedOption = linkedSignal<
    { value: string; options: readonly SelectOption[] },
    SelectOption | undefined
  >({
    source: () => ({ value: this.value(), options: this.flatOptions() }),
    computation: ({ value, options }, previous) =>
      options.find(o => o.value === value) ??
      (this.remoteSearch() && previous?.value?.value === value
        ? previous.value
        : undefined),
  });

  readonly selectedLabel = computed(() => this.selectedOption()?.label ?? '');

  protected readonly selectedIcon = computed(() => this.selectedOption()?.icon);

  /** Placeholder text, falling back to the active locale's translation. */
  readonly resolvedPlaceholder = computed(
    () => this.placeholder() ?? this.i18n.messages().dropdown.placeholder,
  );

  // The trigger's own id comes last so the selected value is part of its name
  readonly triggerLabelledBy = computed(() => {
    const labelledBy =
      this.ariaLabelledby() || (this.label() ? `${this.id()}-label` : null);
    return labelledBy ? `${labelledBy} ${this.id()}` : null;
  });

  protected readonly triggerAriaLabel = computed(() =>
    this.label() || this.ariaLabelledby() ? null : this.ariaLabel() || null,
  );

  protected readonly listboxLabelledBy = computed(
    () => this.ariaLabelledby() || undefined,
  );

  protected readonly listboxAriaLabel = computed(() =>
    this.ariaLabelledby() ? undefined : this.label() || this.ariaLabel() || undefined,
  );

  protected readonly showClear = computed(
    () =>
      this.clearable() && this.value() !== '' && !this.isDisabled() && !this.readonly(),
  );

  protected readonly showLoading = computed(
    () => this.loading() && this.filteredOptions().length === 0,
  );

  protected readonly showEmpty = computed(
    () => this.searchable() && !this.loading() && this.filteredOptions().length === 0,
  );

  protected readonly loadingText = computed(
    () => this.i18n.messages().autocomplete.loading,
  );

  // A listbox may only hold options and groups, so what stands in for them is announced
  // from a status region beside it that exists before the text does
  protected readonly statusText = computed(() => {
    if (!this.isOpen()) {
      return '';
    }
    if (this.showLoading()) {
      return this.loadingText();
    }
    return this.showEmpty() ? this.i18n.messages().dropdown.searchEmpty : '';
  });

  protected readonly listboxId = computed(() => `${this.id()}-listbox`);

  /** Id of the keyboard-focused option, for `aria-activedescendant`. */
  protected readonly activeOptionId = computed(() =>
    this.isOpen() && this.focusedIndex() >= 0
      ? `${this.id()}-option-${this.focusedIndex()}`
      : null,
  );

  readonly triggerClasses = computed(() => ({
    [`ea-dropdown__trigger--${this.size()}`]: true,
    'ea-dropdown__trigger--error': this.hasError(),
    'ea-dropdown__trigger--open': this.isOpen(),
    'ea-dropdown__trigger--disabled': this.isDisabled(),
    'ea-dropdown__trigger--readonly': this.readonly() && !this.isDisabled(),
    'ea-dropdown__trigger--clearable': this.showClear(),
  }));

  readonly menuClasses = computed(() => ({
    [`ea-dropdown__menu--${this.size()}`]: true,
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

  /** Toggles the dropdown list between open and closed. */
  toggle(): void {
    if (this.isDisabled() || this.readonly()) {
      return;
    }
    if (this.isOpen()) {
      this.close();
      return;
    }
    this.isOpen.set(true);
    const selected = this.selectedIndex();
    if (selected >= 0) {
      this.focusedIndex.set(selected);
    } else {
      // Falling back to index 0 would point the active descendant at a
      // disabled first option, so walk to the first selectable one instead
      this.focusEdge(1);
    }
  }

  /** Programmatically selects the given option, closing the list. */
  select(option: SelectOption): void {
    if (option.disabled || this.isDisabled() || this.readonly()) {
      return;
    }
    this.commit(option.value);
    this.close();
  }

  /** Closes the dropdown list without changing the current value. */
  close(): void {
    // The search field is hidden along with the list, so focus held there
    // moves to the trigger
    const searchEl = this.searchEl()?.nativeElement;
    const searching = !!searchEl && this.document.activeElement === searchEl;
    this.isOpen.set(false);
    this.focusedIndex.set(-1);
    this.search('');
    this.typeahead.reset();
    if (searching) {
      this.focus();
    }
  }

  protected clear(): void {
    this.close();
    this.commit('');
    // The button leaves the DOM along with the value it clears
    this.focus();
  }

  /** Moves keyboard focus to the dropdown trigger. */
  override focus(): void {
    this.elRef()?.nativeElement.focus();
  }

  /** Called by `<ea-popover>` when the user clicks outside the dropdown. */
  onPopoverCloseRequested(): void {
    this.close();
    this.onTouched();
  }

  handleKeydown(event: KeyboardEvent): void {
    if (this.isDisabled() || this.readonly()) {
      return;
    }

    switch (event.key) {
      case ' ':
        if (this.typeahead.accepts(event)) {
          this.handleTypeahead(event);
        } else {
          this.selectFocusedOrOpen(event);
        }
        break;
      case 'Enter':
        this.selectFocusedOrOpen(event);
        break;
      case 'ArrowDown':
        event.preventDefault();
        if (!this.isOpen()) {
          this.toggle();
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
      case 'Escape':
        if (this.isOpen()) {
          event.preventDefault();
          this.close();
          this.elRef()?.nativeElement.focus();
        }
        break;
      case 'Tab':
        if (this.isOpen()) {
          this.close();
        }
        break;
      case 'Home':
        event.preventDefault();
        if (!this.isOpen()) {
          this.toggle();
        }
        this.focusEdge(1);
        break;
      case 'End':
        event.preventDefault();
        if (!this.isOpen()) {
          this.toggle();
        }
        this.focusEdge(-1);
        break;
      default:
        if (this.searchable()) {
          this.startSearch(event);
        } else {
          this.handleTypeahead(event);
        }
        break;
    }
  }

  protected onSearchInput(term: string): void {
    this.search(term);
    this.focusFirstMatch();
  }

  protected handleSearchKeydown(event: KeyboardEvent): void {
    if (event.key === 'Tab') {
      // Closing hands focus to the trigger first, so Tab moves on from the field
      // and not from the portaled panel
      this.close();
    } else if (LIST_KEYS.has(event.key)) {
      this.handleKeydown(event);
    }
  }

  // Pressing a row must leave focus in the search field, since rows never take it
  protected onMenuMousedown(event: MouseEvent): void {
    if (this.searchable() && event.target !== this.searchEl()?.nativeElement) {
      event.preventDefault();
    }
  }

  private search(term: string): void {
    if (term !== this.searchTerm()) {
      this.searchTerm.set(term);
      this.searched.emit(term);
    }
  }

  private commit(value: string): void {
    this.value.set(value);
    // Read while the option is still among `options`, which a listener may replace
    this.selectedOption();
    this.onChange(value);
    this.onTouched();
    this.changed.emit(value);
  }

  // A character typed on the trigger belongs to the search field that opening focuses
  private startSearch(event: KeyboardEvent): void {
    if (!isTypedCharacter(event)) {
      return;
    }
    event.preventDefault();
    this.isOpen.set(true);
    this.search(this.searchTerm() + event.key);
    this.focusFirstMatch();
  }

  private focusFirstMatch(): void {
    const first = this.filteredOptions().findIndex(o => !o.disabled);
    this.focusedIndex.set(first);
    // The matching rows are only in the DOM once the filtered list has rendered
    afterNextRender(() => this.optionWindow.reveal(first), { injector: this.injector });
  }

  private selectFocusedOrOpen(event: KeyboardEvent): void {
    event.preventDefault();
    if (this.isOpen()) {
      const opts = this.filteredOptions();
      const idx = this.focusedIndex();
      if (idx >= 0 && idx < opts.length && !opts[idx].disabled) {
        this.select(opts[idx]);
      }
    } else {
      this.toggle();
    }
  }

  private focusEdge(direction: 1 | -1): void {
    const opts = this.filteredOptions();
    let idx = direction === 1 ? 0 : opts.length - 1;
    while (idx >= 0 && idx < opts.length && opts[idx].disabled) {
      idx += direction;
    }
    if (idx >= 0 && idx < opts.length) {
      this.setFocusedIndex(idx);
    }
  }

  /** Keeps the keyboard-focused option visible inside the scrolling listbox. */
  private setFocusedIndex(idx: number): void {
    this.focusedIndex.set(idx);
    this.optionWindow.reveal(idx);
  }

  private handleTypeahead(event: KeyboardEvent): void {
    if (!this.typeahead.accepts(event)) {
      return;
    }
    event.preventDefault();
    const wasOpen = this.isOpen();
    if (!wasOpen) {
      this.toggle();
    }
    const labels = this.filteredOptions().map(o => (o.disabled ? null : o.label));
    // A just-opened list starts the scan at the option it opened onto
    const idx = this.typeahead.match(event.key, labels, this.focusedIndex(), !wasOpen);
    if (idx >= 0) {
      this.setFocusedIndex(idx);
    }
  }

  private moveFocus(delta: number): void {
    const opts = this.filteredOptions();
    let idx = this.focusedIndex() + delta;
    while (idx >= 0 && idx < opts.length && opts[idx].disabled) {
      idx += delta;
    }
    if (idx >= 0 && idx < opts.length) {
      this.setFocusedIndex(idx);
    }
  }
}
