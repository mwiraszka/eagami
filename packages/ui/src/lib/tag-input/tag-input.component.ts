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

import { isRtl } from '../direction';
import { LabelledFieldControlBase } from '../field/field-base.directive';
import { FieldLabelComponent } from '../field/field-label.component';
import { FieldMessagesComponent } from '../field/field-messages.component';
import { injectControlErrorState } from '../forms/control-error-state';
import { EagamiI18nService } from '../i18n/i18n.service';
import { PopoverComponent } from '../popover/popover.component';
import { foldForSearch } from '../select-option-list';
import { type EaSize } from '../sizes';
import { TagComponent } from '../tag/tag.component';
import { uniqueId } from '../unique-id';

/** Visual size of the tag input. */
export type TagInputSize = EaSize;

/** Checks a tag before it is added, returning what is wrong with it or `null`. */
export type TagValidator = (tag: string) => string | null;

/**
 * Text input that collects a list of free-form tags, such as keywords or email
 * addresses. Enter, a separator (a comma by default) and leaving the field each
 * add what was typed, and pasting text with separators or line breaks adds several
 * at once. Backspace in the empty input removes the last tag, and the arrow keys
 * reach the ones before it. A tag that is a duplicate, over `maxTags` or turned
 * down by `validateTag` stays in the input with a message saying why. Implements
 * `ControlValueAccessor`, with the list of tags as the form value.
 */
@Component({
  selector: 'ea-tag-input',
  imports: [FieldLabelComponent, FieldMessagesComponent, PopoverComponent, TagComponent],
  templateUrl: './tag-input.component.html',
  styleUrl: './tag-input.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // The name belongs on the native input, which forwards it, not on the host element
  host: {
    '[attr.aria-label]': 'null',
    '[attr.aria-labelledby]': 'null',
  },
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => TagInputComponent),
      multi: true,
    },
  ],
})
export class TagInputComponent
  extends LabelledFieldControlBase
  implements ControlValueAccessor
{
  private readonly i18n = inject(EagamiI18nService);
  private readonly inputEl = viewChild.required<ElementRef<HTMLInputElement>>('inputEl');
  private readonly wrapperEl = viewChild.required<ElementRef<HTMLElement>>('wrapperEl');

  /** Accessible name for the input when no visible label is provided. */
  readonly ariaLabel = input<string | undefined>(undefined, { alias: 'aria-label' });
  /** Space-separated ids of the elements whose text names the input, such as a label outside the component. */
  readonly ariaLabelledby = input<string | undefined>(undefined, {
    alias: 'aria-labelledby',
  });
  /** Shown in the input while there are no tags. */
  readonly placeholder = input<string>('');
  readonly size = input<TagInputSize>('md');
  readonly disabled = input<boolean>(false);
  readonly readonly = input<boolean>(false);
  readonly id = input<string>(uniqueId('ea-tag-input'));
  /** Tags offered in a list below the field, narrowed down by what is typed. */
  readonly suggestions = input<readonly string[]>([]);
  /** Characters that end a tag as they are typed, and split pasted text along with line breaks. */
  readonly separators = input<readonly string[]>([',']);
  /** Most tags the field takes. */
  readonly maxTags = input<number | undefined>(undefined);
  /** Checks each tag before it is added; the message it returns shows below the field. */
  readonly validateTag = input<TagValidator | undefined>(undefined);

  readonly value = model<readonly string[]>([]);

  /** Fires with the whole list whenever the user adds or removes a tag. */
  readonly changed = output<readonly string[]>();
  /** Fires when focus enters the field. */
  readonly focused = output<FocusEvent>();
  /** Fires when focus leaves the field. */
  readonly blurred = output<FocusEvent>();

  protected readonly messages = computed(() => this.i18n.messages().tagInput);
  protected readonly draft = signal('');
  protected readonly status = signal('');
  protected readonly activeIndex = signal(-1);
  private readonly rejection = signal<string | null>(null);
  private readonly isOpen = signal(false);
  private readonly formDisabled = signal(false);

  private onChange: (value: readonly string[]) => void = () => {};
  private onTouched: () => void = () => {};

  protected readonly isDisabled = computed(() => this.disabled() || this.formDisabled());
  protected readonly editable = computed(() => !this.isDisabled() && !this.readonly());

  private readonly errorState = injectControlErrorState({
    errorMsg: this.errorMsg,
    errorMessages: this.errorMessages,
    showErrorsOn: this.showErrorsOn,
    focus: () => this.focus(),
  });
  protected readonly errorText = computed(
    () => this.rejection() ?? this.errorState.error(),
  );
  protected readonly hasError = computed(
    () => this.rejection() !== null || this.errorState.hasError(),
  );
  protected readonly showHint = computed(() => !!this.hint() && !this.hasError());

  protected readonly matches = computed(() => {
    const query = foldForSearch(this.draft().trim());
    return this.suggestions().filter(
      tag => !this.value().includes(tag) && foldForSearch(tag).includes(query),
    );
  });

  protected readonly showList = computed(
    () => this.isOpen() && this.editable() && this.matches().length > 0,
  );

  protected readonly wrapperClasses = computed(() => ({
    'ea-tag-input__wrapper--error': this.hasError(),
    'ea-tag-input__wrapper--readonly': this.readonly(),
    'ea-tag-input__wrapper--disabled': this.isDisabled(),
  }));

  writeValue(val: readonly string[] | null): void {
    this.value.set(val ?? []);
  }

  registerOnChange(fn: (value: readonly string[]) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.formDisabled.set(isDisabled);
  }

  /** Moves keyboard focus to the text input. */
  override focus(): void {
    this.inputEl().nativeElement.focus();
  }

  protected onInput(event: Event): void {
    const text = this.inputEl().nativeElement.value;
    this.draft.set(text);
    this.rejection.set(null);
    this.activeIndex.set(-1);
    this.isOpen.set(true);
    const typed = event instanceof InputEvent && !event.isComposing ? event.data : null;
    if (typed && this.separators().some(separator => typed.includes(separator))) {
      this.addAll(this.split(text));
    }
  }

  protected onPaste(event: ClipboardEvent): void {
    const pasted = event.clipboardData?.getData('text') ?? '';
    if (!this.editable() || this.split(pasted).length < 2) {
      return;
    }
    event.preventDefault();
    const { value, selectionStart, selectionEnd } = this.inputEl().nativeElement;
    const before = value.slice(0, selectionStart ?? value.length);
    const after = value.slice(selectionEnd ?? value.length);
    this.addAll(this.split(before + pasted + after));
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (!this.editable() || event.isComposing) {
      return;
    }
    switch (event.key) {
      case 'Enter': {
        const suggestion = this.showList() ? this.matches()[this.activeIndex()] : null;
        if (suggestion) {
          event.preventDefault();
          this.pick(suggestion);
        } else if (this.draft().trim()) {
          event.preventDefault();
          this.addAll(this.split(this.draft()));
        }
        break;
      }
      case 'Backspace':
        if (!this.draft() && this.value().length > 0) {
          event.preventDefault();
          this.removeAt(this.value().length - 1);
        }
        break;
      case 'ArrowDown':
      case 'ArrowUp':
        if (this.matches().length > 0) {
          event.preventDefault();
          this.moveActive(event.key === 'ArrowDown' ? 1 : -1);
        }
        break;
      case 'Escape':
        if (this.showList()) {
          event.preventDefault();
          this.closeList();
        }
        break;
      default: {
        const { selectionStart, selectionEnd } = this.inputEl().nativeElement;
        if (event.key === this.backKey() && selectionStart === 0 && selectionEnd === 0) {
          this.focusTag(this.value().length - 1);
        }
      }
    }
  }

  protected onTagKeydown(event: KeyboardEvent, index: number): void {
    const back = this.backKey();
    if (event.key === back) {
      event.preventDefault();
      this.focusTag(Math.max(index - 1, 0));
    } else if (event.key === (back === 'ArrowLeft' ? 'ArrowRight' : 'ArrowLeft')) {
      event.preventDefault();
      this.focusTag(index + 1);
    } else if (event.key === 'Backspace' || event.key === 'Delete') {
      event.preventDefault();
      // The tags after a removed one move up a place, so its neighbour takes focus first
      this.focusTag(this.value().length > 1 ? Math.max(index - 1, 0) : -1);
      this.removeAt(index);
    }
  }

  protected onTagRemoved(index: number): void {
    this.focus();
    this.removeAt(index);
  }

  protected onFocusIn(event: FocusEvent): void {
    if (event.target === this.inputEl().nativeElement) {
      this.isOpen.set(true);
    }
    if (!this.staysInside(event)) {
      this.focused.emit(event);
    }
  }

  protected onFocusOut(event: FocusEvent): void {
    if (this.staysInside(event)) {
      return;
    }
    this.closeList();
    if (this.editable() && this.draft().trim()) {
      this.addAll(this.split(this.draft()));
      this.closeList();
    }
    this.onTouched();
    this.blurred.emit(event);
  }

  // A press on the space around the tags is meant for the input
  protected onWrapperMousedown(event: MouseEvent): void {
    if (event.target === event.currentTarget && !this.isDisabled()) {
      event.preventDefault();
      this.focus();
    }
  }

  protected pick(suggestion: string): void {
    this.setDraft('');
    this.addAll([suggestion]);
  }

  protected closeList(): void {
    this.isOpen.set(false);
    this.activeIndex.set(-1);
  }

  private staysInside(event: FocusEvent): boolean {
    return (
      event.relatedTarget instanceof Node &&
      this.wrapperEl().nativeElement.contains(event.relatedTarget)
    );
  }

  private split(text: string): string[] {
    return this.separators()
      .reduce((all, separator) => all.replaceAll(separator, '\n'), text)
      .split(/[\r\n]+/)
      .map(tag => tag.trim())
      .filter(Boolean);
  }

  // Adds the tags that pass, and leaves the rest in the input to be put right
  private addAll(tags: readonly string[]): void {
    const next = [...this.value()];
    const added: string[] = [];
    const rejected: string[] = [];
    let reason: string | null = null;
    for (const tag of tags) {
      const problem = this.problemWith(tag, next);
      if (problem === null) {
        next.push(tag);
        added.push(tag);
      } else {
        reason ??= problem;
        rejected.push(tag);
      }
    }
    this.rejection.set(reason);
    this.setDraft(rejected.join(`${this.separators()[0] ?? ''} `));
    this.activeIndex.set(-1);
    if (added.length > 0) {
      this.commit(next, this.messages().added(added.join(', ')));
    }
  }

  private problemWith(tag: string, tags: readonly string[]): string | null {
    const same = tag.toLocaleLowerCase();
    if (tags.some(other => other.toLocaleLowerCase() === same)) {
      return this.messages().duplicate(tag);
    }
    const problem = this.validateTag()?.(tag) ?? null;
    if (problem !== null) {
      return problem;
    }
    const max = this.maxTags();
    return typeof max === 'number' && tags.length >= max
      ? this.messages().max(max)
      : null;
  }

  private removeAt(index: number): void {
    const removed = this.value()[index];
    this.rejection.set(null);
    this.commit(
      this.value().filter((_, i) => i !== index),
      this.messages().removed(removed),
    );
  }

  private commit(tags: readonly string[], status: string): void {
    this.value.set(tags);
    this.status.set(status);
    this.onChange(tags);
    this.changed.emit(tags);
  }

  // Written to the element too: a separator the user typed is not part of the draft,
  // so the binding can see no change to undo
  private setDraft(text: string): void {
    this.draft.set(text);
    this.inputEl().nativeElement.value = text;
  }

  private backKey(): 'ArrowLeft' | 'ArrowRight' {
    return isRtl(this.wrapperEl().nativeElement) ? 'ArrowRight' : 'ArrowLeft';
  }

  // Past either end is the input
  private focusTag(index: number): void {
    const buttons =
      this.wrapperEl().nativeElement.querySelectorAll<HTMLButtonElement>('li button');
    (buttons[index] ?? this.inputEl().nativeElement).focus();
  }

  private moveActive(by: number): void {
    if (!this.isOpen()) {
      this.isOpen.set(true);
      return;
    }
    const last = this.matches().length - 1;
    this.activeIndex.update(index => Math.min(Math.max(index + by, 0), last));
    this.inputEl()
      .nativeElement.ownerDocument.getElementById(
        `${this.id()}-option-${this.activeIndex()}`,
      )
      ?.scrollIntoView({ block: 'nearest' });
  }
}
