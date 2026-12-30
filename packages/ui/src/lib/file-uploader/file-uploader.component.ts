import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  type ElementRef,
  type Type,
  computed,
  effect,
  forwardRef,
  inject,
  input,
  model,
  output,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { type ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

import { ButtonComponent } from '../button/button.component';
import { LabelledFieldControlBase } from '../field/field-base.directive';
import { FieldLabelComponent } from '../field/field-label.component';
import { FieldMessagesComponent } from '../field/field-messages.component';
import { injectControlErrorState } from '../forms/control-error-state';
import { formatGroupedNumber } from '../i18n/format-number';
import { EagamiI18nService } from '../i18n/i18n.service';
import { ArchiveIconComponent } from '../icons/archive.component';
import { FileTextIconComponent } from '../icons/file-text.component';
import { FileIconComponent } from '../icons/file.component';
import { FilmIconComponent } from '../icons/film.component';
import { ImageIconComponent } from '../icons/image.component';
import { MusicIconComponent } from '../icons/music.component';
import { UploadCloudIconComponent } from '../icons/upload-cloud.component';
import { XIconComponent } from '../icons/x.component';
import { type EaSize } from '../sizes';
import { uniqueId } from '../unique-id';

/** Visual size of the file uploader. */
export type FileUploaderSize = EaSize;

/** Presentation of the uploader: a drag-and-drop zone, or a compact picker button. */
export type FileUploaderVariant = 'dropzone' | 'button';

/** Reason a file was rejected during selection. */
export type FileUploaderRejectionReason = 'type' | 'size' | 'count';

/** Detail object emitted on the `rejected` output when one or more files fail validation. */
export interface FileUploaderRejection {
  readonly file: File;
  readonly reason: FileUploaderRejectionReason;
}

/**
 * Multi-file uploader with a drag-and-drop zone and a per-file list. Pure UI:
 * the component manages selection, validation, and removal but does not perform
 * any network I/O; consumers are responsible for uploading the resulting
 * `File[]` and (optionally) feeding progress back via the `progress` map.
 *
 * The dropzone icon (default `<ea-icon-upload-cloud>`) is exposed as a content
 * slot via the `icon` attribute: project any element to override it, and the
 * dropzone's size-aware wrapper handles sizing automatically.
 *
 * Where a dropzone is too large, `variant="button"` swaps it for a compact
 * `ea-button` that opens the file picker, keeping the same validation, file
 * list and outputs. Either one also takes files pasted while it has focus.
 *
 * @example
 * ```html
 * <ea-file-uploader label="Attach files">
 *   <ea-icon-paperclip icon />
 * </ea-file-uploader>
 *
 * <ea-file-uploader
 *   variant="button"
 *   accept=".csv"
 *   buttonLabel="Import CSV"
 *   [buttonIcon]="uploadIcon"
 *   [multiple]="false" />
 * ```
 */
@Component({
  selector: 'ea-file-uploader',
  templateUrl: './file-uploader.component.html',
  styleUrl: './file-uploader.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[attr.aria-label]': 'null',
    '[attr.aria-labelledby]': 'null',
  },
  imports: [
    ArchiveIconComponent,
    ButtonComponent,
    FieldLabelComponent,
    FieldMessagesComponent,
    FileIconComponent,
    FileTextIconComponent,
    FilmIconComponent,
    ImageIconComponent,
    MusicIconComponent,
    UploadCloudIconComponent,
    XIconComponent,
  ],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => FileUploaderComponent),
      multi: true,
    },
  ],
})
export class FileUploaderComponent
  extends LabelledFieldControlBase
  implements ControlValueAccessor
{
  private readonly fileInputEl = viewChild<ElementRef<HTMLInputElement>>('fileInputEl');
  private readonly dropzoneEl = viewChild<ElementRef<HTMLButtonElement>>('dropzoneEl');
  private readonly pickerButton = viewChild(ButtonComponent);
  protected readonly i18n = inject(EagamiI18nService);

  readonly size = input<FileUploaderSize>('md');
  /**
   * `dropzone` renders the drag-and-drop area; `button` renders a compact
   * secondary `ea-button` that opens the file picker instead, without drop support.
   */
  readonly variant = input<FileUploaderVariant>('dropzone');
  /**
   * Visible text of the `button` variant, falling back to the localized "Browse
   * files". An empty string together with a `buttonIcon` leaves an icon-only button.
   */
  readonly buttonLabel = input<string | undefined>(undefined);
  /** Optional icon component rendered before the `button` variant's text. */
  readonly buttonIcon = input<Type<unknown> | undefined>(undefined);
  /**
   * Accessible name when nothing visible names the control: no `label`, and in
   * the `button` variant no button text either.
   */
  readonly ariaLabel = input<string | undefined>(undefined, { alias: 'aria-label' });
  /** Space-separated ids of the elements whose text names the control, such as a heading; wins over `label` and `ariaLabel`. */
  readonly ariaLabelledby = input<string | undefined>(undefined, {
    alias: 'aria-labelledby',
  });
  readonly disabled = input<boolean>(false);
  /**
   * Keeps the picker focusable and the file list readable while blocking picking,
   * dropping and removing files. Screen readers hear a "Read-only" note on the picker.
   */
  readonly readonly = input<boolean>(false);
  /**
   * Whether a selection adds to the current files or replaces them. Defaults
   * to `true`: picking a second file appends it rather than swapping it in, so
   * a single-file field has to set this to `false` explicitly.
   */
  readonly multiple = input<boolean>(true);
  /** Comma-separated MIME types and / or file extensions, e.g. `'image/*,.pdf'`. */
  readonly accept = input<string | undefined>(undefined);
  /** Max size per file in bytes. Files larger than this are rejected. */
  readonly maxSize = input<number | undefined>(undefined);
  /** Max total number of files. Extra files are rejected. */
  readonly maxFiles = input<number | undefined>(undefined);
  /** Toggle the file list under the dropzone. */
  readonly showFileList = input<boolean>(true);
  /** Shows a small preview of each image in the file list, in place of its icon. */
  readonly showThumbnails = input<boolean>(true);
  /**
   * Toggle the line listing the accepted types, size and file count limits, for a
   * compact placement (an icon button in a toolbar) where it would crowd the control.
   */
  readonly showConstraints = input<boolean>(true);
  /**
   * Optional per-file progress (0-100). Keyed by `File` object identity, so
   * consumers must keep the same `File` references between change-detection
   * runs. When unset, no progress bar is rendered.
   */
  readonly progress = input<ReadonlyMap<File, number> | undefined>(undefined);
  readonly id = input<string>(uniqueId('ea-file-uploader'));

  /** Two-way binding to the current `File[]`. Also written by Angular forms. */
  readonly value = model<readonly File[]>([]);

  /** Fires when one or more selected files fail validation. */
  readonly rejected = output<readonly FileUploaderRejection[]>();
  /** Fires whenever a file is removed via its row's X button. */
  readonly fileRemoved = output<File>();
  /**
   * Fires when a drag enters or leaves the dropzone. The component consumes
   * the drag events it handles, so a wrapper tracking its own drag styling
   * reads the state from here rather than from the DOM.
   */
  readonly dragOverChanged = output<boolean>();

  // Object URLs of the previews, empty for an image the browser cannot show
  protected readonly thumbnails = signal<ReadonlyMap<File, string>>(new Map());

  protected readonly isDragOver = signal(false);
  protected readonly isFocused = signal(false);
  private readonly _formDisabled = signal(false);

  private onChange: (value: readonly File[]) => void = () => {};
  private onTouched: () => void = () => {};

  protected readonly isDisabled = computed(() => this.disabled() || this._formDisabled());
  protected readonly isReadonly = computed(() => this.readonly() && !this.isDisabled());
  private readonly errorState = injectControlErrorState({
    errorMsg: this.errorMsg,
    errorMessages: this.errorMessages,
    showErrorsOn: this.showErrorsOn,
  });
  protected readonly errorText = this.errorState.error;
  protected readonly hasError = this.errorState.hasError;
  protected readonly showError = this.hasError;
  protected readonly showHint = computed(() => !!this.hint() && !this.hasError());

  protected readonly hostClasses = computed(() => ({
    [`ea-file-uploader-field--${this.size()}`]: true,
    'ea-file-uploader-field--button': this.variant() === 'button',
    'ea-file-uploader-field--error': this.hasError(),
    'ea-file-uploader-field--disabled': this.isDisabled(),
    'ea-file-uploader-field--readonly': this.isReadonly(),
    'ea-file-uploader-field--drag-over': this.isDragOver(),
    'ea-file-uploader-field--focused': this.isFocused(),
  }));

  protected readonly errorId = computed(() => `${this.id()}-error`);
  protected readonly hintId = computed(() => `${this.id()}-hint`);
  protected readonly constraintsId = computed(() => `${this.id()}-constraints`);
  protected readonly readonlyId = computed(() => `${this.id()}-readonly`);

  protected readonly describedBy = computed(() => {
    const ids: string[] = [];
    if (this.showError()) {
      ids.push(this.errorId());
    }
    if (this.showHint()) {
      ids.push(this.hintId());
    }
    if (this.constraintsText()) {
      ids.push(this.constraintsId());
    }
    if (this.isReadonly()) {
      ids.push(this.readonlyId());
    }
    return ids.length ? ids.join(' ') : null;
  });

  /** Joined human-readable description of accept / maxSize / maxFiles limits. */
  protected readonly constraintsText = computed(() => {
    if (!this.showConstraints()) {
      return '';
    }
    const messages = this.i18n.messages().fileUploader;
    const parts: string[] = [];
    const accept = this.accept();
    const maxSize = this.maxSize();
    const maxFiles = this.maxFiles();
    if (accept) {
      parts.push(messages.constraintsAccept(accept));
    }
    if (maxSize !== undefined) {
      parts.push(messages.constraintsMaxSize(this.formatBytes(maxSize)));
    }
    if (maxFiles !== undefined && this.multiple()) {
      parts.push(messages.constraintsMaxFiles(maxFiles));
    }
    return parts.join(' • ');
  });

  protected readonly promptText = computed(() =>
    this.multiple()
      ? this.i18n.messages().fileUploader.prompt
      : this.i18n.messages().fileUploader.promptSingle,
  );

  protected readonly dropzoneLabel = computed(
    () => this.label() ?? this.ariaLabel() ?? this.promptText(),
  );

  protected readonly labelId = computed(() => `${this.id()}-label`);
  protected readonly buttonTextId = computed(() => `${this.id()}-button-text`);

  // An empty label only drops the text while an icon is left to show
  protected readonly buttonText = computed(() => {
    const text = this.buttonLabel();
    return text === undefined || (!text && !this.buttonIcon())
      ? this.i18n.messages().fileUploader.browse
      : text;
  });

  // The field label and the button text together name the button, so the name
  // always contains the text a speech user sees on it
  protected readonly buttonLabelledBy = computed(() => {
    const labelledBy = this.ariaLabelledby() || (this.label() ? this.labelId() : null);
    if (!labelledBy) {
      return undefined;
    }
    return this.buttonText() ? `${labelledBy} ${this.buttonTextId()}` : labelledBy;
  });

  protected readonly buttonAriaLabel = computed(() =>
    !this.label() && !this.ariaLabelledby() && !this.buttonText()
      ? (this.ariaLabel() ?? this.i18n.messages().fileUploader.browse)
      : undefined,
  );

  constructor() {
    super();
    effect(() => {
      const images =
        this.showFileList() && this.showThumbnails()
          ? this.value().filter(file => iconForFile(file) === 'image')
          : [];
      untracked(() => this.previewOnly(images));
    });
    inject(DestroyRef).onDestroy(() => this.previewOnly([]));
  }

  private previewOnly(images: readonly File[]): void {
    const current = this.thumbnails();
    const kept = new Set(images);
    for (const [file, url] of current) {
      if (url && !kept.has(file)) {
        URL.revokeObjectURL(url);
      }
    }
    this.thumbnails.set(
      new Map(images.map(file => [file, current.get(file) ?? URL.createObjectURL(file)])),
    );
  }

  protected onThumbnailError(file: File, url: string): void {
    URL.revokeObjectURL(url);
    this.thumbnails.update(thumbnails => new Map(thumbnails).set(file, ''));
  }

  writeValue(value: readonly File[] | null | undefined): void {
    this.value.set(value ?? []);
  }

  registerOnChange(fn: (value: readonly File[]) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this._formDisabled.set(isDisabled);
  }

  protected openFilePicker(): void {
    if (this.isDisabled() || this.readonly()) {
      return;
    }
    this.fileInputEl()?.nativeElement.click();
  }

  protected onDropzoneKeydown(event: KeyboardEvent): void {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.openFilePicker();
    }
  }

  protected onDropzoneFocus(): void {
    this.isFocused.set(true);
  }

  protected onDropzoneBlur(): void {
    this.isFocused.set(false);
    this.onTouched();
  }

  protected onPickerButtonFocusOut(): void {
    this.onTouched();
  }

  protected onFileSelected(event: Event): void {
    const inputEl = event.target as HTMLInputElement;
    const files = inputEl.files ? Array.from(inputEl.files) : [];
    if (files.length) {
      this.acceptFiles(files);
    }
    // Reset so re-picking the same file re-triggers the input
    inputEl.value = '';
  }

  // Handled alongside dragover so the pair a wrapper listens for stays
  // balanced: consuming dragenter without it would strand the wrapper's own
  // drag state, since it never sees the matching dragleave or drop
  protected onDragEnter(event: DragEvent): void {
    this.takeDrag(event);
  }

  protected onDragOver(event: DragEvent): void {
    this.takeDrag(event);
  }

  private takeDrag(event: DragEvent): void {
    if (this.isDisabled()) {
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    if (this.readonly()) {
      // Taking the drag keeps the browser from opening the file in the tab,
      // while the "none" effect refuses the drop and shows the no-drop cursor
      if (event.dataTransfer) {
        event.dataTransfer.dropEffect = 'none';
      }
      return;
    }
    this.setDragOver(true);
  }

  protected onDragLeave(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.setDragOver(false);
  }

  protected onDrop(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.setDragOver(false);
    if (this.isDisabled() || this.readonly()) {
      return;
    }
    const files = event.dataTransfer?.files ? Array.from(event.dataTransfer.files) : [];
    if (files.length) {
      this.acceptFiles(files);
    }
  }

  // Pasted text is left for the page to handle
  protected onPaste(event: ClipboardEvent): void {
    const files = Array.from(event.clipboardData?.files ?? []);
    if (!files.length || this.isDisabled() || this.readonly()) {
      return;
    }
    event.preventDefault();
    this.acceptFiles(files);
  }

  private setDragOver(next: boolean): void {
    if (this.isDragOver() === next) {
      return;
    }
    this.isDragOver.set(next);
    this.dragOverChanged.emit(next);
  }

  protected removeFile(file: File): void {
    if (this.isDisabled() || this.readonly()) {
      return;
    }
    const next = this.value().filter(f => f !== file);
    this.value.set(next);
    this.onChange(next);
    this.fileRemoved.emit(file);
    // Only one of the two triggers is rendered, per variant
    this.dropzoneEl()?.nativeElement.focus();
    this.pickerButton()?.focus();
  }

  private acceptFiles(incoming: readonly File[]): void {
    const accepted: File[] = [];
    const rejections: FileUploaderRejection[] = [];

    const accept = this.accept();
    const maxSize = this.maxSize();
    const maxFiles = this.maxFiles();
    const multiple = this.multiple();

    const current = multiple ? [...this.value()] : [];
    const headroom = maxFiles !== undefined ? maxFiles - current.length : Infinity;

    for (const file of incoming) {
      if (accept && !matchesAccept(file, accept)) {
        rejections.push({ file, reason: 'type' });
        continue;
      }
      if (maxSize !== undefined && file.size > maxSize) {
        rejections.push({ file, reason: 'size' });
        continue;
      }
      if (accepted.length >= headroom) {
        rejections.push({ file, reason: 'count' });
        continue;
      }
      accepted.push(file);
      if (!multiple) {
        break;
      }
    }

    if (accepted.length) {
      const next = multiple ? [...current, ...accepted] : accepted.slice(0, 1);
      this.value.set(next);
      this.onChange(next);
    }
    if (rejections.length) {
      this.rejected.emit(rejections);
    }
  }

  protected formatBytes(bytes: number): string {
    const units = this.i18n.messages().fileUploader.bytesUnit;
    if (bytes < 1024) {
      return `${this.formatSize(bytes)} ${units.b}`;
    }
    const kb = bytes / 1024;
    if (kb < 1024) {
      return `${this.formatSize(roundTo(kb, 1))} ${units.kb}`;
    }
    const mb = kb / 1024;
    if (mb < 1024) {
      return `${this.formatSize(roundTo(mb, 1))} ${units.mb}`;
    }
    const gb = mb / 1024;
    if (gb < 1024) {
      return `${this.formatSize(roundTo(gb, 2))} ${units.gb}`;
    }
    const tb = gb / 1024;
    return `${this.formatSize(roundTo(tb, 2))} ${units.tb}`;
  }

  private formatSize(size: number): string {
    return formatGroupedNumber(
      size,
      this.i18n.locale(),
      this.i18n.messages().numberFormat,
      {
        maximumFractionDigits: 2,
      },
    );
  }

  protected iconKey(
    file: File,
  ): 'image' | 'film' | 'music' | 'archive' | 'text' | 'file' {
    return iconForFile(file);
  }

  protected progressFor(file: File): number | undefined {
    return this.progress()?.get(file);
  }

  /** Stable track key for the `@for` over `value()`. */
  protected trackFile(_index: number, file: File): string {
    return `${file.name}|${file.size}|${file.lastModified}`;
  }
}

const ARCHIVE_MIMES = new Set([
  'application/zip',
  'application/x-zip-compressed',
  'application/x-tar',
  'application/x-7z-compressed',
  'application/x-rar-compressed',
  'application/x-rar',
  'application/gzip',
  'application/x-gzip',
]);

const ARCHIVE_EXTS = new Set(['zip', 'tar', '7z', 'rar', 'gz', 'tgz', 'bz2']);

function iconForFile(
  file: File,
): 'image' | 'film' | 'music' | 'archive' | 'text' | 'file' {
  const type = file.type;
  if (type.startsWith('image/')) {
    return 'image';
  }
  if (type.startsWith('video/')) {
    return 'film';
  }
  if (type.startsWith('audio/')) {
    return 'music';
  }
  if (ARCHIVE_MIMES.has(type)) {
    return 'archive';
  }
  if (type === 'application/pdf' || type.startsWith('text/')) {
    return 'text';
  }
  const ext = file.name.split('.').pop()?.toLowerCase();
  if (ext && ARCHIVE_EXTS.has(ext)) {
    return 'archive';
  }
  return 'file';
}

/**
 * Returns true if the file matches the `accept` attribute syntax: a
 * comma-separated list of MIME ranges (`image/*`), full MIMEs (`image/png`),
 * or extensions (`.pdf`).
 */
function matchesAccept(file: File, accept: string): boolean {
  const tokens = accept
    .split(',')
    .map(t => t.trim().toLowerCase())
    .filter(Boolean);
  if (tokens.length === 0) {
    return true;
  }

  const type = file.type.toLowerCase();
  const name = file.name.toLowerCase();

  return tokens.some(token => {
    if (token.startsWith('.')) {
      return name.endsWith(token);
    }
    if (token.endsWith('/*')) {
      return type.startsWith(token.slice(0, -1));
    }
    return type === token;
  });
}

function roundTo(value: number, digits: number): number {
  const factor = 10 ** digits;
  return Math.round(value * factor) / factor;
}
