import { isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  type ElementRef,
  PLATFORM_ID,
  afterRenderEffect,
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

import { LabelledFieldControlBase } from '../field/field-base.directive';
import { FieldLabelComponent } from '../field/field-label.component';
import { FieldMessagesComponent } from '../field/field-messages.component';
import { injectControlErrorState } from '../forms/control-error-state';
import { formatPercent } from '../i18n/format-number';
import { EagamiI18nService } from '../i18n/i18n.service';
import { DropletIconComponent } from '../icons/droplet.component';
import { XIconComponent } from '../icons/x.component';
import { PopoverComponent } from '../popover/popover.component';
import { type EaSize } from '../sizes';
import { uniqueId } from '../unique-id';

/** Visual size of the color picker trigger. */
export type ColorPickerSize = EaSize;
/** Output format. `all` (default) lets the user cycle hex/rgb/hsl from the popover; a specific value locks the picker to it. */
export type ColorPickerFormat = 'hex' | 'rgb' | 'hsl' | 'all';
/** A concrete format the popover can show inputs for and emit. */
export type ColorPickerInputMode = 'hex' | 'rgb' | 'hsl';
/** Value accepted via `writeValue`: any CSS color string or `null`. */
export type ColorPickerValue = string | null;

interface Rgb {
  r: number;
  g: number;
  b: number;
}

interface Hsv {
  h: number;
  s: number;
  v: number;
}

// Minimal EyeDropper API typing; not in lib.dom
interface EyeDropperResult {
  sRGBHex: string;
}
interface EyeDropperLike {
  open(): Promise<EyeDropperResult>;
}
type EyeDropperCtor = new () => EyeDropperLike;

/** `rrggbbaa`, the longest hex the input takes once its `#` is set aside. */
const HEX_DIGITS_MAX = 8;

const DEFAULT_PRESETS: readonly string[] = [
  '#ef4444',
  '#f97316',
  '#f59e0b',
  '#eab308',
  '#84cc16',
  '#22c55e',
  '#10b981',
  '#14b8a6',
  '#06b6d4',
  '#0ea5e9',
  '#3b82f6',
  '#6366f1',
  '#8b5cf6',
  '#a855f7',
  '#d946ef',
  '#ec4899',
  '#f43f5e',
  '#000000',
  '#6b7280',
  '#ffffff',
];

/**
 * Popover color picker with a saturation/value gradient area, hue slider,
 * optional alpha slider, hex + RGB inputs, a configurable preset palette,
 * and an eyedropper (Chromium browsers). Integrates with Angular forms via
 * `ControlValueAccessor`. Accepts any CSS color string in `writeValue`.
 */
@Component({
  selector: 'ea-color-picker',
  imports: [
    DropletIconComponent,
    FieldLabelComponent,
    FieldMessagesComponent,
    PopoverComponent,
    XIconComponent,
  ],
  templateUrl: './color-picker.component.html',
  styleUrl: './color-picker.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[attr.aria-label]': 'null',
    '[attr.aria-labelledby]': 'null',
  },
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ColorPickerComponent),
      multi: true,
    },
  ],
})
export class ColorPickerComponent
  extends LabelledFieldControlBase
  implements ControlValueAccessor
{
  protected readonly triggerEl = viewChild<ElementRef<HTMLButtonElement>>('triggerEl');
  private readonly svAreaEl = viewChild<ElementRef<HTMLDivElement>>('svAreaEl');
  private readonly valueInputEl = viewChild<ElementRef<HTMLInputElement>>('valueInputEl');
  private readonly hueTrackEl = viewChild<ElementRef<HTMLDivElement>>('hueTrackEl');
  private readonly alphaTrackEl = viewChild<ElementRef<HTMLDivElement>>('alphaTrackEl');
  private readonly popover = viewChild(PopoverComponent);
  protected readonly i18n = inject(EagamiI18nService);
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  readonly placeholder = input<string | undefined>(undefined);
  readonly size = input<ColorPickerSize>('md');
  readonly disabled = input<boolean>(false);
  readonly readonly = input<boolean>(false);
  /** Whether to show the alpha slider. When `false` the emitted value always has alpha = 1. */
  readonly showAlpha = input<boolean>(true);
  /** Whether to show the clear button when a value is set. */
  readonly clearable = input<boolean>(true);
  /**
   * Trigger as a bare square swatch instead of a field with the value beside
   * it, for a colour sitting in a dense row or a toolbar. The value text and
   * the clear button, which have nowhere to go at that size, are dropped.
   */
  readonly compact = input<boolean>(false);
  /** Output format. `all` lets the user cycle hex/rgb/hsl in the popover; a specific value locks it. */
  readonly format = input<ColorPickerFormat>('all');
  /** Preset swatches shown at the bottom of the popover. Pass an empty array to hide. */
  readonly presets = input<readonly string[]>(DEFAULT_PRESETS);
  readonly id = input<string>(uniqueId('ea-color-picker'));
  /** Accessible name for the color picker when no visible `label` is set. */
  readonly ariaLabel = input<string | undefined>(undefined, { alias: 'aria-label' });
  /** Space-separated ids of the elements whose text names the field, such as a label outside the component. */
  readonly ariaLabelledby = input<string | undefined>(undefined, {
    alias: 'aria-labelledby',
  });

  readonly value = model<string | null>(null);

  /** Fires with the new color string whenever the selection changes. */
  readonly changed = output<string | null>();

  readonly isOpen = signal(false);
  private readonly hue = signal(0);
  private readonly sat = signal(0);
  private readonly val = signal(0);
  private readonly alpha = signal(1);
  /** Tracks the active drag target so pointermove can route correctly. */
  private readonly dragging = signal<'sv' | 'hue' | 'alpha' | null>(null);
  /** The user's chosen format when `format` is `all`; the popover toggle cycles it. */
  readonly inputMode = signal<ColorPickerInputMode>('hex');
  /** Resolved format driving both the visible inputs and the emitted value. */
  readonly activeFormat = computed<ColorPickerInputMode>(() => {
    const f = this.format();
    return f === 'all' ? this.inputMode() : f;
  });
  /** Whether the in-popover format toggle is shown (only when `format` is `all`). */
  readonly canToggleFormat = computed(() => this.format() === 'all');
  /** What the hex input shows, without the `#` the field draws in front of it.
   * Kept separate from the canonical hex so the user can type a partial value
   * (`1`, `12`, `123`...) without each keystroke being expanded back into a
   * 6-digit canonical form. */
  readonly hexInputValue = signal('');
  private readonly _formDisabled = signal(false);
  /** Pointer type of the latest press on the trigger, read by the next `open()`. */
  private triggerPointerType = '';
  /** Where focus goes once the popover is on screen. A touch or pen open takes
   * the saturation area, so the on-screen keyboard does not rise over the
   * popover; any other open takes the value input. */
  private readonly pendingFocus = signal<'value' | 'sv-area' | null>(null);

  // The popover stays invisible until it has measured itself, and an invisible
  // element cannot take focus, so the focus call waits on that signal
  private readonly focusOnOpen = afterRenderEffect(() => {
    const target = this.pendingFocus();
    if (!target || !this.popover()?.isPositioned()) {
      return;
    }
    untracked(() => {
      this.pendingFocus.set(null);
      const valueInput = this.valueInputEl()?.nativeElement;
      // `preventScroll: true`: see the matching note in `ea-menu` for why:
      // focusing inside a `position: fixed` popover nested under a sticky/scrolled
      // ancestor otherwise nudges the document scroll position toward the trigger.
      if (target === 'value' && valueInput) {
        valueInput.focus({ preventScroll: true });
        // Selected, so typing replaces the current value straight away
        valueInput.select();
      } else {
        this.svAreaEl()?.nativeElement.focus({ preventScroll: true });
      }
    });
  });

  /** The last value this component emitted, so the value-sync effect can tell an
   * external `[(value)]` / reset change from its own commit and skip the echo. */
  private lastCommitted: string | null = null;

  // Sync internal HSV when `value` is set from outside (an input binding), which
  // otherwise only happens through the forms `writeValue` path. Without this a
  // `[(value)]`-bound initial color renders on the swatch as black.
  private readonly valueSync = effect(() => {
    const v = this.value();
    if (v === null || v === this.lastCommitted) {
      return;
    }
    const parsed = parseColor(v, this.document);
    if (parsed) {
      this.applyRgba(parsed.r, parsed.g, parsed.b, parsed.a, false);
    }
  });

  private onChange: (value: string | null) => void = () => {};
  private onTouched: () => void = () => {};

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

  readonly rgb = computed<Rgb>(() => hsvToRgb(this.hue(), this.sat(), this.val()));

  /**
   * Presets whose colour matches the current one. Comparing the parsed colour
   * rather than the emitted string keeps the pressed state working in every
   * output format, not only when the value happens to be canonical hex.
   */
  protected readonly activePresets = computed(() => {
    const { r, g, b } = this.rgb();
    const a = this.showAlpha() ? this.alpha() : 1;
    return new Set(
      this.presets().filter(preset => {
        const parsed = parseColor(preset, this.document);
        return (
          !!parsed &&
          parsed.r === r &&
          parsed.g === g &&
          parsed.b === b &&
          Math.abs(parsed.a - a) < 0.005
        );
      }),
    );
  });

  readonly displayColor = computed(() => {
    const { r, g, b } = this.rgb();
    // With the alpha slider off the emitted value is always opaque, so the
    // swatch must not preview a transparency the consumer never receives
    const a = this.showAlpha() ? this.alpha() : 1;
    return `rgba(${r}, ${g}, ${b}, ${a})`;
  });

  /** Opaque version of the current color, used as the hue/SV reference. */
  readonly opaqueColor = computed(() => {
    const { r, g, b } = this.rgb();
    return `rgb(${r}, ${g}, ${b})`;
  });

  readonly hueColor = computed(() => {
    const { r, g, b } = hsvToRgb(this.hue(), 1, 1);
    return `rgb(${r}, ${g}, ${b})`;
  });

  readonly hexDisplay = computed(() =>
    rgbaToHex(this.rgb(), this.alpha(), this.showAlpha()),
  );

  /** Rounded HSL channels (h in degrees, s/l as percentages) for the HSL inputs. */
  readonly hslDisplay = computed(() => {
    const { h, s, l } = rgbToHsl(this.rgb());
    return { h: Math.round(h), s: Math.round(s * 100), l: Math.round(l * 100) };
  });

  /** Uppercase label for the format toggle, e.g. `HEX`. */
  readonly formatLabel = computed(() => this.activeFormat().toUpperCase());

  /** Accessible name for the format toggle; includes the visible format text. */
  readonly formatToggleLabel = computed(
    () => `${this.i18n.messages().colorPicker.toggleFormat}: ${this.formatLabel()}`,
  );

  readonly displayValue = computed(() => {
    if (this.value() === null) {
      return '';
    }
    return formatColor(this.rgb(), this.alpha(), this.activeFormat(), this.showAlpha());
  });

  readonly resolvedPlaceholder = computed(
    () => this.placeholder() ?? this.i18n.messages().colorPicker.placeholder,
  );

  readonly popoverId = computed(() => `${this.id()}-popover`);

  // The trigger's own id comes last so the current colour is part of its name
  readonly triggerLabelledBy = computed(() => {
    const labelledBy =
      this.ariaLabelledby() || (this.label() ? `${this.id()}-label` : null);
    return labelledBy ? `${labelledBy} ${this.id()}` : null;
  });
  protected readonly triggerAriaLabel = computed(() =>
    this.label() || this.ariaLabelledby() ? null : this.ariaLabel() || null,
  );

  readonly triggerClasses = computed(() => ({
    [`ea-color-picker__trigger--${this.size()}`]: true,
    'ea-color-picker__trigger--compact': this.compact(),
    'ea-color-picker__trigger--error': this.hasError(),
    'ea-color-picker__trigger--open': this.isOpen(),
    'ea-color-picker__trigger--disabled': this.isDisabled(),
    'ea-color-picker__trigger--readonly': this.readonly() && !this.isDisabled(),
  }));

  readonly wrapperClasses = computed(() => ({
    [`ea-color-picker__trigger-wrapper--${this.size()}`]: true,
  }));

  // The popover is portaled to the document body, so it cannot inherit the
  // trigger's font-size; this size class carries the scale over to it.
  readonly popoverClasses = computed(() => ({
    [`ea-color-picker__popover--${this.size()}`]: true,
  }));

  /**
   * True when the browser supports the EyeDropper API. Not a `computed`:
   * `window.EyeDropper` isn't a signal, so a memoized computed would cache the
   * first read (typically `false`, since the popover content's bindings
   * evaluate at parent-view creation time via content projection, before any
   * polyfill / test setup runs). A plain method re-checks on every call.
   */
  hasEyeDropper(): boolean {
    const view = this.document.defaultView;
    if (!this.isBrowser || !view) {
      return false;
    }
    return (
      typeof (view as unknown as { EyeDropper?: EyeDropperCtor }).EyeDropper ===
      'function'
    );
  }

  writeValue(val: ColorPickerValue): void {
    if (!val) {
      this.value.set(null);
      this.hue.set(0);
      this.sat.set(0);
      this.val.set(0);
      this.alpha.set(1);
      this.hexInputValue.set('');
      return;
    }
    const parsed = parseColor(val, this.document);
    if (!parsed) {
      return;
    }
    this.applyRgba(parsed.r, parsed.g, parsed.b, parsed.a, false);
  }

  registerOnChange(fn: (value: string | null) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this._formDisabled.set(isDisabled);
  }

  toggle(): void {
    if (this.isDisabled() || this.readonly()) {
      return;
    }
    if (this.isOpen()) {
      this.close();
    } else {
      this.open();
    }
  }

  open(): void {
    if (this.isDisabled() || this.readonly()) {
      return;
    }
    this.isOpen.set(true);
    const openedByTouch =
      this.triggerPointerType === 'touch' || this.triggerPointerType === 'pen';
    this.triggerPointerType = '';
    this.pendingFocus.set(openedByTouch ? 'sv-area' : 'value');
  }

  close(): void {
    this.triggerPointerType = '';
    if (!this.isOpen()) {
      return;
    }
    this.isOpen.set(false);
    this.pendingFocus.set(null);
    this.dragging.set(null);
    this.onTouched();
  }

  /** Moves keyboard focus to the button that opens the color picker. */
  override focus(): void {
    this.triggerEl()?.nativeElement.focus();
  }

  clear(event: Event): void {
    event.stopPropagation();
    if (this.isDisabled() || this.readonly()) {
      return;
    }
    this.value.set(null);
    this.hue.set(0);
    this.sat.set(0);
    this.val.set(0);
    this.alpha.set(1);
    this.hexInputValue.set('');
    this.onChange(null);
    this.onTouched();
    this.changed.emit(null);
  }

  readonly svPointerLeft = computed(() => `${this.sat() * 100}%`);
  readonly svPointerTop = computed(() => `${(1 - this.val()) * 100}%`);
  readonly huePointerLeft = computed(() => `${(this.hue() / 360) * 100}%`);
  readonly alphaPointerLeft = computed(() => `${this.alpha() * 100}%`);
  readonly hueRounded = computed(() => Math.round(this.hue()));
  readonly alphaPercentRounded = computed(() => Math.round(this.alpha() * 100));
  protected readonly alphaPercentText = computed(() =>
    formatPercent(
      this.alphaPercentRounded(),
      this.i18n.locale(),
      this.i18n.messages().numberFormat,
    ),
  );
  readonly satPercent = computed(() => Math.round(this.sat() * 100));
  readonly valPercent = computed(() => Math.round(this.val() * 100));

  onSvPointerDown(event: PointerEvent): void {
    if (this.isDisabled() || this.readonly()) {
      return;
    }
    const target = event.target as HTMLElement;
    target.setPointerCapture?.(event.pointerId);
    this.dragging.set('sv');
    this.updateSvFromPointer(event);
  }

  onSvPointerMove(event: PointerEvent): void {
    if (this.dragging() !== 'sv') {
      return;
    }
    this.updateSvFromPointer(event);
  }

  onSvPointerUp(event: PointerEvent): void {
    if (this.dragging() !== 'sv') {
      return;
    }
    (event.target as HTMLElement).releasePointerCapture?.(event.pointerId);
    this.dragging.set(null);
  }

  onSvKeydown(event: KeyboardEvent): void {
    if (this.isDisabled() || this.readonly()) {
      return;
    }
    const step = event.shiftKey ? 0.1 : 0.01;
    let s = this.sat();
    let v = this.val();
    switch (event.key) {
      case 'ArrowLeft':
        s -= step;
        break;
      case 'ArrowRight':
        s += step;
        break;
      case 'ArrowUp':
        v += step;
        break;
      case 'ArrowDown':
        v -= step;
        break;
      case 'Home':
        s = 0;
        break;
      case 'End':
        s = 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    this.applyHsv(this.hue(), clamp01(s), clamp01(v));
  }

  private updateSvFromPointer(event: PointerEvent): void {
    const area = this.svAreaEl()?.nativeElement;
    if (!area) {
      return;
    }
    const rect = area.getBoundingClientRect();
    const x = clamp01((event.clientX - rect.left) / rect.width);
    const y = clamp01((event.clientY - rect.top) / rect.height);
    this.applyHsv(this.hue(), x, 1 - y);
  }

  onHuePointerDown(event: PointerEvent): void {
    if (this.isDisabled() || this.readonly()) {
      return;
    }
    (event.target as HTMLElement).setPointerCapture?.(event.pointerId);
    this.dragging.set('hue');
    this.updateHueFromPointer(event);
  }

  onHuePointerMove(event: PointerEvent): void {
    if (this.dragging() !== 'hue') {
      return;
    }
    this.updateHueFromPointer(event);
  }

  onHuePointerUp(event: PointerEvent): void {
    if (this.dragging() !== 'hue') {
      return;
    }
    (event.target as HTMLElement).releasePointerCapture?.(event.pointerId);
    this.dragging.set(null);
  }

  onHueKeydown(event: KeyboardEvent): void {
    if (this.isDisabled() || this.readonly()) {
      return;
    }
    const step = event.shiftKey ? 10 : 1;
    let h = this.hue();
    switch (event.key) {
      case 'ArrowDown':
        h -= step;
        break;
      case 'ArrowUp':
        h += step;
        break;
      case 'ArrowLeft':
        h -= step;
        break;
      case 'ArrowRight':
        h += step;
        break;
      case 'Home':
        this.applyHsv(0, this.sat(), this.val());
        event.preventDefault();
        return;
      case 'End':
        // The pointer path reaches 360 at the right edge, so End must too;
        // wrapping it would send the thumb to the opposite end
        this.applyHsv(360, this.sat(), this.val());
        event.preventDefault();
        return;
      default:
        return;
    }
    event.preventDefault();
    this.applyHsv(((h % 360) + 360) % 360, this.sat(), this.val());
  }

  private updateHueFromPointer(event: PointerEvent): void {
    const track = this.hueTrackEl()?.nativeElement;
    if (!track) {
      return;
    }
    const rect = track.getBoundingClientRect();
    const ratio = clamp01((event.clientX - rect.left) / rect.width);
    this.applyHsv(ratio * 360, this.sat(), this.val());
  }

  onAlphaPointerDown(event: PointerEvent): void {
    if (this.isDisabled() || this.readonly()) {
      return;
    }
    (event.target as HTMLElement).setPointerCapture?.(event.pointerId);
    this.dragging.set('alpha');
    this.updateAlphaFromPointer(event);
  }

  onAlphaPointerMove(event: PointerEvent): void {
    if (this.dragging() !== 'alpha') {
      return;
    }
    this.updateAlphaFromPointer(event);
  }

  onAlphaPointerUp(event: PointerEvent): void {
    if (this.dragging() !== 'alpha') {
      return;
    }
    (event.target as HTMLElement).releasePointerCapture?.(event.pointerId);
    this.dragging.set(null);
  }

  onAlphaKeydown(event: KeyboardEvent): void {
    if (this.isDisabled() || this.readonly()) {
      return;
    }
    const step = event.shiftKey ? 0.1 : 0.01;
    let a = this.alpha();
    switch (event.key) {
      case 'ArrowDown':
        a -= step;
        break;
      case 'ArrowUp':
        a += step;
        break;
      case 'ArrowLeft':
        a -= step;
        break;
      case 'ArrowRight':
        a += step;
        break;
      case 'Home':
        a = 0;
        break;
      case 'End':
        a = 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    this.alpha.set(clamp01(a));
    this.commit();
  }

  private updateAlphaFromPointer(event: PointerEvent): void {
    const track = this.alphaTrackEl()?.nativeElement;
    if (!track) {
      return;
    }
    const rect = track.getBoundingClientRect();
    const ratio = clamp01((event.clientX - rect.left) / rect.width);
    this.alpha.set(ratio);
    this.commit();
  }

  /**
   * Mirrors the user's literal text into `hexInputValue` and (if the text
   * parses) applies the new color silently, without rewriting the input.
   * Without `refreshHex: false`, typing `123` would parse, commit, and then
   * snap the input back to `112233` mid-keystroke, fighting the user's caret.
   * Canonicalization happens only on blur via {@link onHexBlur}.
   */
  onHexInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    const raw = input.value;
    const caret = input.selectionStart ?? raw.length;
    // The field draws its own `#`, so a typed or pasted one is absorbed
    let digits = raw.replaceAll('#', '');
    let digitCaret = caret - (raw.slice(0, caret).split('#').length - 1);
    // Trims the end of what was just inserted, as `maxlength` would, but counts
    // only the digits, so a pasted `#rrggbbaa` still fits whole
    const excess = digits.length - HEX_DIGITS_MAX;
    if (excess > 0) {
      digits = digits.slice(0, digitCaret - excess) + digits.slice(digitCaret);
      digitCaret -= excess;
    }
    if (digits !== raw) {
      input.value = digits;
      input.setSelectionRange(digitCaret, digitCaret);
    }
    this.hexInputValue.set(digits);
    const parsed = parseColor(`#${digits}`, this.document);
    if (parsed) {
      this.applyRgba(parsed.r, parsed.g, parsed.b, parsed.a, true, false);
    }
  }

  onHexBlur(): void {
    // Reset the partial text to the canonical hex of the current color
    this.refreshHexInput();
    this.onTouched();
  }

  onRgbInput(channel: 'r' | 'g' | 'b', event: Event): void {
    const input = event.target as HTMLInputElement;
    // Truncate to 3 digits, matching `maxlength`. type="text" doesn't enforce
    // maxlength on programmatic value sets, so re-clamp here defensively.
    if (input.value.length > 3) {
      input.value = input.value.slice(0, 3);
    }
    const raw = parseInt(input.value, 10);
    if (Number.isNaN(raw)) {
      return;
    }
    const v = Math.max(0, Math.min(255, raw));
    const next = { ...this.rgb(), [channel]: v };
    this.applyRgba(next.r, next.g, next.b, this.alpha(), true);
  }

  onHslInput(channel: 'h' | 's' | 'l', event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.value.length > 3) {
      input.value = input.value.slice(0, 3);
    }
    const raw = parseInt(input.value, 10);
    if (Number.isNaN(raw)) {
      return;
    }
    const max = channel === 'h' ? 360 : 100;
    const next = { ...this.hslDisplay(), [channel]: Math.max(0, Math.min(max, raw)) };
    const rgb = hslToRgb(next.h, next.s / 100, next.l / 100);
    this.applyRgba(rgb.r, rgb.g, rgb.b, this.alpha(), true);
  }

  /** Cycles the format through hex, rgb, and hsl (only used when `format` is `all`). */
  cycleInputMode(): void {
    this.inputMode.update(m => (m === 'hex' ? 'rgb' : m === 'rgb' ? 'hsl' : 'hex'));
    // The toggle picks the notation the consumer receives, so re-emit straight
    // away rather than leaving the value in the old format until the next edit
    if (this.value() !== null) {
      this.commit();
    }
  }

  onAlphaInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.value.length > 3) {
      input.value = input.value.slice(0, 3);
    }
    const raw = parseInt(input.value, 10);
    if (Number.isNaN(raw)) {
      return;
    }
    const next = Math.max(0, Math.min(100, raw)) / 100;
    this.alpha.set(next);
    this.commit();
  }

  async pickFromScreen(): Promise<void> {
    if (this.isDisabled() || this.readonly() || !this.hasEyeDropper()) {
      return;
    }
    const Ctor = (this.document.defaultView as unknown as { EyeDropper: EyeDropperCtor })
      .EyeDropper;
    const dropper = new Ctor();
    try {
      const result = await dropper.open();
      const parsed = parseColor(result.sRGBHex, this.document);
      if (parsed) {
        this.applyRgba(parsed.r, parsed.g, parsed.b, this.alpha(), true);
      }
    } catch {
      // User cancelled the eyedropper; intentional no-op
    }
  }

  selectPreset(hex: string): void {
    if (this.isDisabled() || this.readonly()) {
      return;
    }
    const parsed = parseColor(hex, this.document);
    if (!parsed) {
      return;
    }
    this.applyRgba(parsed.r, parsed.g, parsed.b, parsed.a, true);
  }

  onTriggerPointerDown(event: PointerEvent): void {
    this.triggerPointerType = event.pointerType;
  }

  onTriggerKeydown(event: KeyboardEvent): void {
    if (this.isDisabled()) {
      return;
    }
    switch (event.key) {
      case 'Enter':
      case ' ':
      case 'ArrowDown':
        event.preventDefault();
        this.open();
        break;
    }
  }

  onPopoverKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      event.preventDefault();
      this.close();
      this.triggerEl()?.nativeElement.focus({ preventScroll: true });
    }
  }

  /** Called by `<ea-popover>` when the user clicks outside the picker. */
  onPopoverCloseRequested(): void {
    this.close();
  }

  private applyHsv(h: number, s: number, v: number): void {
    this.hue.set(h);
    this.sat.set(s);
    this.val.set(v);
    this.commit();
  }

  private applyRgba(
    r: number,
    g: number,
    b: number,
    a: number,
    commit: boolean,
    refreshHex = true,
  ): void {
    const hsv = rgbToHsv(r, g, b);
    // Preserve current hue when the new color is achromatic (sat = 0)
    this.hue.set(hsv.s === 0 ? this.hue() : hsv.h);
    this.sat.set(hsv.s);
    this.val.set(hsv.v);
    this.alpha.set(a);
    if (commit) {
      this.commit(refreshHex);
    } else if (refreshHex) {
      this.refreshHexInput();
    }
  }

  private commit(refreshHex = true): void {
    const out = formatColor(
      this.rgb(),
      this.alpha(),
      this.activeFormat(),
      this.showAlpha(),
    );
    if (refreshHex) {
      this.refreshHexInput();
    }
    if (out === this.value()) {
      return;
    }
    this.lastCommitted = out;
    this.value.set(out);
    this.onChange(out);
    this.changed.emit(out);
  }

  private refreshHexInput(): void {
    this.hexInputValue.set(this.hexDisplay().slice(1));
  }
}

function clamp01(n: number): number {
  return Math.min(1, Math.max(0, n));
}

function hsvToRgb(h: number, s: number, v: number): Rgb {
  const c = v * s;
  const hh = (h / 60) % 6;
  const x = c * (1 - Math.abs((hh % 2) - 1));
  const [r, g, b] = sectorToRgb(hh, c, x);
  const m = v - c;
  return {
    r: Math.round((r + m) * 255),
    g: Math.round((g + m) * 255),
    b: Math.round((b + m) * 255),
  };
}

function sectorToRgb(hh: number, c: number, x: number): [number, number, number] {
  if (hh < 1) {
    return [c, x, 0];
  }
  if (hh < 2) {
    return [x, c, 0];
  }
  if (hh < 3) {
    return [0, c, x];
  }
  if (hh < 4) {
    return [0, x, c];
  }
  if (hh < 5) {
    return [x, 0, c];
  }
  return [c, 0, x];
}

function rgbToHsv(r: number, g: number, b: number): Hsv {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const d = max - min;
  let h = 0;
  if (d !== 0) {
    if (max === rn) {
      h = ((gn - bn) / d) % 6;
    } else if (max === gn) {
      h = (bn - rn) / d + 2;
    } else {
      h = (rn - gn) / d + 4;
    }
    h *= 60;
    if (h < 0) {
      h += 360;
    }
  }
  const s = max === 0 ? 0 : d / max;
  return { h, s, v: max };
}

function rgbToHsl({ r, g, b }: Rgb): { h: number; s: number; l: number } {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  const d = max - min;
  let h = 0;
  let s = 0;
  if (d !== 0) {
    s = d / (1 - Math.abs(2 * l - 1));
    if (max === rn) {
      h = ((gn - bn) / d) % 6;
    } else if (max === gn) {
      h = (bn - rn) / d + 2;
    } else {
      h = (rn - gn) / d + 4;
    }
    h *= 60;
    if (h < 0) {
      h += 360;
    }
  }
  return { h, s, l };
}

function rgbaToHex({ r, g, b }: Rgb, a: number, includeAlpha: boolean): string {
  const toHex = (n: number) => n.toString(16).padStart(2, '0');
  const base = `#${toHex(r)}${toHex(g)}${toHex(b)}`;
  if (!includeAlpha || a >= 1) {
    return base;
  }
  return `${base}${toHex(Math.round(a * 255))}`;
}

function formatColor(
  rgb: Rgb,
  alpha: number,
  format: ColorPickerInputMode,
  includeAlpha: boolean,
): string {
  switch (format) {
    case 'rgb':
      return includeAlpha && alpha < 1
        ? `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${Number(alpha.toFixed(2))})`
        : `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
    case 'hsl': {
      const { h, s, l } = rgbToHsl(rgb);
      const hh = Math.round(h);
      const ss = Math.round(s * 100);
      const ll = Math.round(l * 100);
      return includeAlpha && alpha < 1
        ? `hsla(${hh}, ${ss}%, ${ll}%, ${Number(alpha.toFixed(2))})`
        : `hsl(${hh}, ${ss}%, ${ll}%)`;
    }
    case 'hex':
    default:
      return rgbaToHex(rgb, alpha, includeAlpha);
  }
}

function parseColor(input: string, doc: Document): (Rgb & { a: number }) | null {
  const value = input.trim();
  if (!value) {
    return null;
  }
  const hex = parseHex(value);
  if (hex) {
    return hex;
  }
  const rgb = parseRgbFunc(value);
  if (rgb) {
    return rgb;
  }
  const hsl = parseHslFunc(value);
  if (hsl) {
    return hsl;
  }
  return parseViaCanvas(value, doc);
}

function parseHex(value: string): (Rgb & { a: number }) | null {
  const m = /^#?([0-9a-f]{3,8})$/i.exec(value);
  if (!m) {
    return null;
  }
  let h = m[1];
  if (h.length === 3 || h.length === 4) {
    h = h
      .split('')
      .map(c => c + c)
      .join('');
  }
  if (h.length !== 6 && h.length !== 8) {
    return null;
  }
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  const a = h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1;
  return { r, g, b, a };
}

function parseRgbFunc(value: string): (Rgb & { a: number }) | null {
  const m = /^rgba?\(([^)]+)\)$/i.exec(value);
  if (!m) {
    return null;
  }
  const parts = m[1].split(/[,\s/]+/).filter(Boolean);
  if (parts.length < 3) {
    return null;
  }
  const r = parseByte(parts[0]);
  const g = parseByte(parts[1]);
  const b = parseByte(parts[2]);
  const a = parts[3] !== undefined ? clampAlpha(parts[3]) : 1;
  if ([r, g, b].some(Number.isNaN)) {
    return null;
  }
  return { r, g, b, a };
}

function parseHslFunc(value: string): (Rgb & { a: number }) | null {
  const m = /^hsla?\(([^)]+)\)$/i.exec(value);
  if (!m) {
    return null;
  }
  const parts = m[1].split(/[,\s/]+/).filter(Boolean);
  if (parts.length < 3) {
    return null;
  }
  const h = parseFloat(parts[0]);
  const s = parseFloat(parts[1]) / 100;
  const l = parseFloat(parts[2]) / 100;
  const a = parts[3] !== undefined ? clampAlpha(parts[3]) : 1;
  if ([h, s, l].some(Number.isNaN)) {
    return null;
  }
  const rgb = hslToRgb(h, s, l);
  return { ...rgb, a };
}

function parseViaCanvas(value: string, doc: Document): (Rgb & { a: number }) | null {
  const canvas = doc.createElement('canvas');
  canvas.width = 1;
  canvas.height = 1;
  // A server-side DOM has no canvas to resolve named colours with
  const ctx = typeof canvas.getContext === 'function' ? canvas.getContext('2d') : null;
  if (!ctx) {
    return null;
  }
  ctx.fillStyle = '#000';
  const before = ctx.fillStyle;
  ctx.fillStyle = value;
  if (
    ctx.fillStyle === before &&
    value.toLowerCase() !== '#000000' &&
    value.toLowerCase() !== 'black'
  ) {
    return null;
  }
  ctx.fillRect(0, 0, 1, 1);
  const data = ctx.getImageData(0, 0, 1, 1).data;
  return { r: data[0], g: data[1], b: data[2], a: data[3] / 255 };
}

function hslToRgb(hue: number, sat: number, lum: number): Rgb {
  // `sectorToRgb` assumes a non-negative sector and in-range channels; an out-of-range
  // `hsl()` string would otherwise yield negative or >255 components
  const h = ((hue % 360) + 360) % 360;
  const s = clamp01(sat);
  const l = clamp01(lum);
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const hh = (h / 60) % 6;
  const x = c * (1 - Math.abs((hh % 2) - 1));
  const [r, g, b] = sectorToRgb(hh, c, x);
  const m = l - c / 2;
  return {
    r: Math.round((r + m) * 255),
    g: Math.round((g + m) * 255),
    b: Math.round((b + m) * 255),
  };
}

function parseByte(value: string): number {
  const n = parseFloat(value);
  return clampByte(value.endsWith('%') ? (n / 100) * 255 : n);
}

function clampByte(n: number): number {
  return Math.max(0, Math.min(255, Math.round(n)));
}

function clampAlpha(value: string): number {
  if (value.endsWith('%')) {
    return clamp01(parseFloat(value) / 100);
  }
  return clamp01(parseFloat(value));
}
