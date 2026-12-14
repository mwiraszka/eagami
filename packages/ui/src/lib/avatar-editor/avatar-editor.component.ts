import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  DestroyRef,
  type ElementRef,
  Injector,
  ViewEncapsulation,
  afterNextRender,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
  untracked,
  viewChild,
} from '@angular/core';

import { EagamiI18nService } from '../i18n/i18n.service';
import { AlertTriangleIconComponent } from '../icons/alert-triangle.component';
import { CameraIconComponent } from '../icons/camera.component';
import { MinusIconComponent } from '../icons/minus.component';
import { PlusIconComponent } from '../icons/plus.component';
import { RotateCcwIconComponent } from '../icons/rotate-ccw.component';
import { TrashIconComponent } from '../icons/trash.component';
import { SkeletonComponent } from '../skeleton/skeleton.component';
import { TooltipDirective } from '../tooltip/tooltip.directive';
import { uniqueId } from '../unique-id';

/** Crop mask shape applied to the exported image. */
export type AvatarEditorShape = 'circle' | 'square';

/** Result of a successful crop, providing both a `Blob` and a data URL. */
export interface AvatarEditorCropEvent {
  blob: Blob;
  dataUrl: string;
}

/** Persisted pan/zoom state, suitable for restoring an in-progress edit. */
export interface AvatarEditorCropState {
  zoom: number;
  offsetX: number;
  offsetY: number;
}

const ZOOM_TOLERANCE = 1e-3;
const OFFSET_TOLERANCE = 0.5;
// The zoom at which the image just fills the frame, the last one before a letterbox shows
const FILL_ZOOM = 1;
const FILL_SLIDER_SNAP = 0.03;
// Pixels of wheel travel spent at the fill zoom before zooming carries on past it
const FILL_WHEEL_HOLD = 240;
const WHEEL_LINE_PIXELS = 40;
const WHEEL_PAGE_PIXELS = 800;

/**
 * Canvas-based image editor for cropping avatars. Supports drag-and-drop
 * upload, mouse/touch panning, zoom via slider or scroll wheel, and exports
 * the cropped image as either a `Blob` or a data URL. With `letterbox` on, the
 * image can be zoomed out until it fits the frame whole, and
 * `--ea-avatar-editor-letterbox` fills the frame around it.
 */
@Component({
  selector: 'ea-avatar-editor',
  imports: [
    AlertTriangleIconComponent,
    CameraIconComponent,
    MinusIconComponent,
    PlusIconComponent,
    RotateCcwIconComponent,
    SkeletonComponent,
    TooltipDirective,
    TrashIconComponent,
  ],
  templateUrl: './avatar-editor.component.html',
  styleUrl: './avatar-editor.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class AvatarEditorComponent {
  readonly rootEl = viewChild<ElementRef<HTMLElement>>('rootEl');
  readonly canvasEl = viewChild<ElementRef<HTMLCanvasElement>>('canvasEl');
  readonly fileInputEl = viewChild<ElementRef<HTMLInputElement>>('fileInputEl');
  private readonly document = inject(DOCUMENT);
  protected readonly i18n = inject(EagamiI18nService);

  readonly shape = input<AvatarEditorShape>('circle');
  readonly canvasSize = input<number>(200);
  readonly aspectRatio = input<number>(1);
  readonly currentSrc = input<string | undefined>(undefined);
  readonly loading = input<boolean>(false);
  readonly accept = input<string>('image/*');
  readonly maxFileSize = input<number>(5 * 1024 * 1024); // 5 MB
  readonly minZoom = input<number>(1);
  readonly maxZoom = input<number>(3);
  readonly exportQuality = input<number>(0.92);
  readonly exportType = input<string>('image/png');
  readonly displayWidth = input<number | undefined>(undefined);
  readonly letterbox = input<boolean>(false);

  readonly cropState = input<AvatarEditorCropState | null | undefined>();

  /** Fires when the user finalises a crop via {@link exportCrop}; payload contains both `Blob` and data URL. */
  readonly cropped = output<AvatarEditorCropEvent>();
  /** Fires when a file is chosen from disk or dropped onto the editor. */
  readonly fileSelected = output<File>();
  /** Fires when the current image is cleared via the remove control. */
  readonly removed = output<void>();
  /** Fires with a human-readable message when validation fails (wrong type, oversized file, etc.). */
  readonly errored = output<string>();
  /** Fires whenever the user pans or zooms the image; useful for persisting in-progress crops. */
  readonly cropStateChanged = output<AvatarEditorCropState>();

  readonly instructionsId = uniqueId('ea-avatar-editor-instructions');

  readonly hasImage = signal(false);
  readonly lastError = signal<string | null>(null);
  readonly isDragOver = signal(false);
  readonly isAtOriginal = signal(false);
  readonly isLoading = computed(() => this.isFetching() || this.loading());
  readonly zoom = signal(1);
  readonly canRevert = computed(() => !this.isAtOriginal() && this.originalCaptured());
  /** Height of the crop frame, from `canvasSize` as its width and `aspectRatio`. */
  readonly frameHeight = computed(() =>
    Math.round(this.canvasSize() / this.aspectRatio()),
  );
  /** Lowest zoom the controls reach, down to the whole image fitting the frame when `letterbox` is on. */
  readonly lowestZoom = computed(() => {
    const imageSize = this.imageSize();
    if (!this.letterbox() || !imageSize) {
      return this.minZoom();
    }
    const fitScale = Math.min(
      this.canvasSize() / imageSize.width,
      this.frameHeight() / imageSize.height,
    );
    const fitZoom = fitScale / this.scaleFor(imageSize.width, imageSize.height, 1);
    return Math.min(this.minZoom(), fitZoom);
  });
  // Zooming stops at the fill zoom on its way through only when it can go below it
  private readonly hasFillStop = computed(() => this.lowestZoom() < FILL_ZOOM);
  /** True when the part of the image inside the frame is narrower than `displayWidth`, so the exported crop would be upscaled. */
  readonly isLowResolution = computed(() => {
    const displayWidth = this.displayWidth();
    const imageSize = this.imageSize();
    if (!displayWidth || !imageSize) {
      return false;
    }
    const scale = this.scaleFor(imageSize.width, imageSize.height, this.zoom());
    return this.canvasSize() / scale < displayWidth;
  });
  /** True when the visible crop is darker than mid-grey; drives the `--on-light` class on the overlay so the "Change photo" affordance stays readable. */
  readonly isImageDark = signal(true);

  private image: HTMLImageElement | null = null;
  private readonly imageSize = signal<{ width: number; height: number } | null>(null);
  private offsetX = 0;
  private offsetY = 0;
  private dragStartX = 0;
  private dragStartY = 0;
  private isDragging = false;
  private hasDragged = false;
  private initialOffsetX = 0;
  private initialOffsetY = 0;
  private _suppressCropStateEmit = false;
  private readonly isFetching = signal(false);
  private readonly originalCaptured = signal(false);
  private originalImage: HTMLImageElement | null = null;
  private originalCropState: { zoom: number; offsetX: number; offsetY: number } | null =
    null;
  private lastFrame: { width: number; ratio: number } | null = null;
  private fillWheelTravel = 0;

  readonly hostClasses = computed(() => ({
    [`ea-avatar-editor--${this.shape()}`]: true,
    'ea-avatar-editor--has-image': this.hasImage(),
    'ea-avatar-editor--drag-over': this.isDragOver(),
  }));

  private readonly destroyRef = inject(DestroyRef);
  private readonly injector = inject(Injector);
  private readonly boundWheel = (e: WheelEvent) => this.onWheel(e);

  constructor() {
    effect(() => {
      const src = this.currentSrc();
      if (!src) {
        this.isFetching.set(false);
        if (!this.originalCaptured()) {
          this.originalCaptured.set(true);
          this.originalImage = null;
          this.originalCropState = null;
          this.isAtOriginal.set(true);
        }
        return;
      }
      this.originalCaptured.set(false);
      this.originalImage = null;
      this.originalCropState = null;
      this.loadFromUrl(src, untracked(() => this.cropState()) ?? null, true);
    });

    effect(() => {
      const width = this.canvasSize();
      const ratio = this.aspectRatio();
      this.letterbox();
      const previous = this.lastFrame;
      this.lastFrame = { width, ratio };
      if (this.image) {
        // A frame resized to the same shape keeps showing the same part of the image
        if (previous && previous.ratio === ratio && previous.width !== width) {
          this.scaleOffsets(width / previous.width);
        }
        // Offsets were computed against the previous frame, so a shrink would
        // otherwise leave the image drawn outside it with a gap showing
        this.clampOffset();
        untracked(() => this.syncAtOriginal());
        this.draw();
      }
    });

    this.destroyRef.onDestroy(() => {
      const canvas = this.canvasEl()?.nativeElement;
      canvas?.removeEventListener('wheel', this.boundWheel);
      // A drag in flight owns document-level listeners; destroying mid-drag
      // (route change, dialog close) would otherwise leave them bound forever
      this.document.removeEventListener('mousemove', this.onMouseMoveBound);
      this.document.removeEventListener('mouseup', this.onMouseUpBound);
      this.document.removeEventListener('touchmove', this.onTouchMoveBound);
      this.document.removeEventListener('touchend', this.onTouchEndBound);
    });
  }

  // Handled alongside dragover so browsers that settle the drop target on
  // dragenter take one, and so a wrapping element listening for the pair is not
  // left with its own drag state stuck on
  onDragEnter(event: DragEvent): void {
    this.acceptDrag(event);
  }

  onDragOver(event: DragEvent): void {
    this.acceptDrag(event);
  }

  private acceptDrag(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    if (event.dataTransfer) {
      event.dataTransfer.dropEffect = 'copy';
    }
    this.isDragOver.set(true);
  }

  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    // dragleave also fires when the pointer crosses onto a child of the drop
    // target (the canvas, the hover overlay), where the drop is still on offer
    const target = event.currentTarget as HTMLElement | null;
    const next = event.relatedTarget as Node | null;
    if (target && next && target.contains(next)) {
      return;
    }
    this.isDragOver.set(false);
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragOver.set(false);

    const file = event.dataTransfer?.files[0];
    if (file) {
      this.loadFile(file);
    }
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (file) {
      this.loadFile(file);
    }
    input.value = '';
  }

  /** Opens the native file picker dialog. */
  openFilePicker(): void {
    this.fileInputEl()?.nativeElement.click();
  }

  onMouseDown(event: MouseEvent): void {
    if (!this.hasImage()) {
      return;
    }
    event.preventDefault();
    this.isDragging = true;
    this.hasDragged = false;
    this.dragStartX = event.clientX;
    this.dragStartY = event.clientY;
    this.initialOffsetX = this.offsetX;
    this.initialOffsetY = this.offsetY;

    this.document.addEventListener('mousemove', this.onMouseMoveBound);
    this.document.addEventListener('mouseup', this.onMouseUpBound);
  }

  onTouchStart(event: TouchEvent): void {
    if (!this.hasImage() || event.touches.length !== 1) {
      return;
    }
    const touch = event.touches[0];
    this.isDragging = true;
    this.hasDragged = false;
    this.dragStartX = touch.clientX;
    this.dragStartY = touch.clientY;
    this.initialOffsetX = this.offsetX;
    this.initialOffsetY = this.offsetY;

    this.document.addEventListener('touchmove', this.onTouchMoveBound, {
      passive: false,
    });
    this.document.addEventListener('touchend', this.onTouchEndBound);
  }

  private readonly onMouseMoveBound = (e: MouseEvent) => this.onMouseMove(e);
  private readonly onMouseUpBound = () => this.onMouseUp();
  private readonly onTouchMoveBound = (e: TouchEvent) => this.onTouchMove(e);
  private readonly onTouchEndBound = () => this.onTouchEnd();

  private onMouseMove(event: MouseEvent): void {
    if (!this.isDragging) {
      return;
    }
    const dx = event.clientX - this.dragStartX;
    const dy = event.clientY - this.dragStartY;
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
      this.hasDragged = true;
    }
    this.offsetX = this.initialOffsetX + dx;
    this.offsetY = this.initialOffsetY + dy;
    this.clampOffset();
    this.syncAtOriginal();
    this.draw();
    this.emitCropStateChange();
  }

  private onMouseUp(): void {
    if (!this.hasDragged) {
      this.openFilePicker();
    }
    this.isDragging = false;
    this.document.removeEventListener('mousemove', this.onMouseMoveBound);
    this.document.removeEventListener('mouseup', this.onMouseUpBound);
  }

  private onTouchMove(event: TouchEvent): void {
    if (!this.isDragging || event.touches.length !== 1) {
      return;
    }
    event.preventDefault();
    const touch = event.touches[0];
    const dx = touch.clientX - this.dragStartX;
    const dy = touch.clientY - this.dragStartY;
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
      this.hasDragged = true;
    }
    this.offsetX = this.initialOffsetX + dx;
    this.offsetY = this.initialOffsetY + dy;
    this.clampOffset();
    this.syncAtOriginal();
    this.draw();
    this.emitCropStateChange();
  }

  private onTouchEnd(): void {
    if (!this.hasDragged) {
      this.openFilePicker();
    }
    this.isDragging = false;
    this.document.removeEventListener('touchmove', this.onTouchMoveBound);
    this.document.removeEventListener('touchend', this.onTouchEndBound);
  }

  private onWheel(event: WheelEvent): void {
    if (!this.hasImage()) {
      return;
    }
    event.preventDefault();
    if (this.holdsAtFill(event)) {
      return;
    }
    const delta = event.deltaY > 0 ? -0.1 : 0.1;
    this.stepZoom(this.zoom() + delta);
  }

  // A fast scroll pauses where the image fills the frame, so it can be stopped there
  private holdsAtFill(event: WheelEvent): boolean {
    if (!this.hasFillStop() || this.zoom() !== FILL_ZOOM) {
      this.fillWheelTravel = 0;
      return false;
    }
    const pixels =
      event.deltaMode === WheelEvent.DOM_DELTA_LINE
        ? WHEEL_LINE_PIXELS
        : event.deltaMode === WheelEvent.DOM_DELTA_PAGE
          ? WHEEL_PAGE_PIXELS
          : 1;
    this.fillWheelTravel += Math.abs(event.deltaY) * pixels;
    if (this.fillWheelTravel < FILL_WHEEL_HOLD) {
      return true;
    }
    this.fillWheelTravel = 0;
    return false;
  }

  onCanvasKeydown(event: KeyboardEvent): void {
    if (!this.hasImage() || this.isLoading()) {
      return;
    }
    const step = event.shiftKey ? 20 : 5;
    let handled = false;

    switch (event.key) {
      case 'Enter':
      case ' ':
        this.openFilePicker();
        event.preventDefault();
        return;
      case 'ArrowLeft':
        this.offsetX += step;
        handled = true;
        break;
      case 'ArrowRight':
        this.offsetX -= step;
        handled = true;
        break;
      case 'ArrowUp':
        this.offsetY += step;
        handled = true;
        break;
      case 'ArrowDown':
        this.offsetY -= step;
        handled = true;
        break;
      case '+':
      case '=':
        this.stepZoom(this.zoom() + 0.1);
        event.preventDefault();
        return;
      case '-':
      case '_':
        this.stepZoom(this.zoom() - 0.1);
        event.preventDefault();
        return;
    }

    if (handled) {
      event.preventDefault();
      this.clampOffset();
      this.syncAtOriginal();
      this.draw();
      this.emitCropStateChange();
    }
  }

  /** Sets the zoom level, clamped to the configured `minZoom`/`maxZoom` range. */
  setZoom(value: number): void {
    this.applyZoom(value);
    this.clampOffset();
    this.syncAtOriginal();
    this.draw();
    this.emitCropStateChange();
  }

  // A step the user takes that would pass the fill zoom lands on it instead
  protected stepZoom(value: number): void {
    const current = this.zoom();
    const passesFill =
      this.hasFillStop() && (current - FILL_ZOOM) * (value - FILL_ZOOM) < 0;
    this.setZoom(passesFill ? FILL_ZOOM : value);
  }

  onZoomInput(event: Event): void {
    const value = parseFloat((event.target as HTMLInputElement).value);
    const nearFill =
      this.hasFillStop() && Math.abs(value - FILL_ZOOM) <= FILL_SLIDER_SNAP;
    this.stepZoom(nearFill ? FILL_ZOOM : value);
  }

  /** Clears the loaded image and resets pan/zoom to defaults. */
  removeImage(): void {
    this.setImage(null);
    this.hasImage.set(false);
    this.isFetching.set(false);
    this.zoom.set(1);
    this.offsetX = 0;
    this.offsetY = 0;
    this.clearCanvas();
    this.syncAtOriginal();
    this.removed.emit();
  }

  // Pan and zoom write to plain properties rather than signals, so the revert
  // control cannot derive its own state. Every handler that moves the crop calls
  // this instead, so returning to the committed values re-disables the control.
  // Offsets are recalculated on zoom and both values are floats, so the
  // comparison is a tolerance rather than equality
  private syncAtOriginal(): void {
    if (!this.originalCaptured() || this.image !== this.originalImage) {
      this.isAtOriginal.set(false);
      return;
    }
    const crop = this.originalCropState;
    if (!crop) {
      this.isAtOriginal.set(!this.image);
      return;
    }
    this.isAtOriginal.set(
      Math.abs(this.zoom() - crop.zoom) < ZOOM_TOLERANCE &&
        Math.abs(this.offsetX - crop.offsetX) < OFFSET_TOLERANCE &&
        Math.abs(this.offsetY - crop.offsetY) < OFFSET_TOLERANCE,
    );
  }

  /** Marks the current image and crop state as the baseline for {@link revertImage}. */
  captureOriginal(): void {
    this.originalCaptured.set(true);
    this.originalImage = this.image;
    this.originalCropState = this.image
      ? { zoom: this.zoom(), offsetX: this.offsetX, offsetY: this.offsetY }
      : null;
    this.isAtOriginal.set(true);
  }

  /** Restores the image and crop state captured by the most recent {@link captureOriginal}. */
  revertImage(): void {
    if (!this.originalCaptured()) {
      return;
    }

    if (this.originalImage) {
      this.setImage(this.originalImage);
      this.hasImage.set(true);

      const crop = this.originalCropState;
      if (crop) {
        this.applyZoom(crop.zoom);
        this.offsetX = crop.offsetX;
        this.offsetY = crop.offsetY;
        this.clampOffset();
      } else {
        this.zoom.set(1);
        this.centerImage();
      }

      this.isAtOriginal.set(true);
      this.scheduleDrawAfterRender();
    } else {
      this.setImage(null);
      this.hasImage.set(false);
      this.zoom.set(1);
      this.offsetX = 0;
      this.offsetY = 0;
      this.clearCanvas();
      this.isAtOriginal.set(true);
    }
  }

  /**
   * Renders the current crop to an offscreen canvas, emits `cropped`, and resolves with the resulting `Blob`.
   * Pass `width` to export at a different width than the frame, keeping its aspect ratio.
   */
  exportCrop(width: number = this.canvasSize()): Promise<Blob> {
    return new Promise((resolve, reject) => {
      if (!this.image) {
        reject(new Error('No image loaded'));
        return;
      }

      const factor = width / this.canvasSize();
      const exportWidth = Math.round(width);
      const exportHeight = Math.round(this.frameHeight() * factor);
      const offscreen = this.document.createElement('canvas');
      offscreen.width = exportWidth;
      offscreen.height = exportHeight;
      const ctx = offscreen.getContext('2d')!;
      ctx.imageSmoothingQuality = 'high';

      if (this.shape() === 'circle') {
        ctx.beginPath();
        this.traceEllipse(ctx, exportWidth, exportHeight);
        ctx.closePath();
        ctx.clip();
      }

      if (this.letterbox()) {
        ctx.fillStyle = this.letterboxColor();
        ctx.fillRect(0, 0, exportWidth, exportHeight);
      }

      const { drawX, drawY, drawW, drawH } = this.getDrawParams();
      ctx.drawImage(
        this.image,
        drawX * factor,
        drawY * factor,
        drawW * factor,
        drawH * factor,
      );

      offscreen.toBlob(
        blob => {
          if (blob) {
            const reader = new FileReader();
            reader.onloadend = () => {
              this.cropped.emit({ blob, dataUrl: reader.result as string });
              resolve(blob);
            };
            reader.readAsDataURL(blob);
          } else {
            reject(new Error('Canvas export failed'));
          }
        },
        this.exportType(),
        this.exportQuality(),
      );
    });
  }

  private loadFromUrl(
    url: string,
    cropState: AvatarEditorCropState | null = null,
    suppressEmit = false,
  ): void {
    this.isFetching.set(true);
    this._suppressCropStateEmit = suppressEmit;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onerror = () => {
      this.isFetching.set(false);
      this._suppressCropStateEmit = false;
    };
    img.onload = () => {
      this.setImage(img);
      this.hasImage.set(true);
      if (cropState) {
        this.applyZoom(cropState.zoom);
        this.offsetX = cropState.offsetX;
        this.offsetY = cropState.offsetY;
        this.clampOffset();
      } else {
        this.zoom.set(1);
        this.centerImage();
      }
      if (suppressEmit) {
        this.originalCaptured.set(true);
        this.originalImage = img;
        this.originalCropState = {
          zoom: this.zoom(),
          offsetX: this.offsetX,
          offsetY: this.offsetY,
        };
        this.isAtOriginal.set(true);
      }
      this.scheduleDrawAfterRender();
    };
    img.src = url;
  }

  private loadFile(file: File): void {
    if (!file.type.startsWith('image/')) {
      const message = this.i18n.messages().avatarEditor.invalidType;
      this.lastError.set(message);
      this.errored.emit(message);
      return;
    }
    if (file.size > this.maxFileSize()) {
      const maxMb = Math.round(this.maxFileSize() / (1024 * 1024));
      const message = this.i18n.messages().avatarEditor.tooLarge(maxMb);
      this.lastError.set(message);
      this.errored.emit(message);
      return;
    }

    this.lastError.set(null);
    this.isAtOriginal.set(false);
    this.fileSelected.emit(file);

    const reader = new FileReader();
    reader.onload = e => {
      const img = new Image();
      img.onload = () => {
        this.setImage(img);
        this.hasImage.set(true);
        this.zoom.set(1);
        this.centerImage();
        this.scheduleDrawAfterRender();
      };
      img.src = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  }

  // Replacing an image the editor already holds changes no signal the template
  // reads, so there is no render to defer to; a canvas that is already mounted
  // is drawn straight away
  private scheduleDrawAfterRender(): void {
    // An image can finish loading after the editor is gone, leaving no view to draw into
    if (this.destroyRef.destroyed) {
      return;
    }
    if (this.canvasEl()) {
      this.drawLoadedImage();
      return;
    }
    afterNextRender(() => this.drawLoadedImage(), { injector: this.injector });
  }

  private drawLoadedImage(): void {
    this.draw();
    this.isFetching.set(false);
    this._suppressCropStateEmit = false;
    const canvas = this.canvasEl()?.nativeElement;
    canvas?.removeEventListener('wheel', this.boundWheel);
    canvas?.addEventListener('wheel', this.boundWheel, { passive: false });
  }

  private centerImage(): void {
    if (!this.image) {
      return;
    }
    const scale = this.getScale();
    const drawW = this.image.width * scale;
    const drawH = this.image.height * scale;
    this.offsetX = (this.canvasSize() - drawW) / 2;
    this.offsetY = (this.frameHeight() - drawH) / 2;
  }

  private setImage(image: HTMLImageElement | null): void {
    this.image = image;
    this.imageSize.set(image ? { width: image.width, height: image.height } : null);
  }

  private getScale(): number {
    if (!this.image) {
      return 1;
    }
    return this.scaleFor(this.image.width, this.image.height, this.zoom());
  }

  private scaleFor(imageWidth: number, imageHeight: number, zoom: number): number {
    const baseScale = Math.max(
      this.canvasSize() / imageWidth,
      this.frameHeight() / imageHeight,
    );
    return baseScale * zoom;
  }

  private traceEllipse(
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number,
  ): void {
    ctx.ellipse(width / 2, height / 2, width / 2, height / 2, 0, 0, Math.PI * 2);
  }

  private getDrawParams(): {
    drawX: number;
    drawY: number;
    drawW: number;
    drawH: number;
  } {
    if (!this.image) {
      return { drawX: 0, drawY: 0, drawW: 0, drawH: 0 };
    }
    const scale = this.getScale();
    return {
      drawX: this.offsetX,
      drawY: this.offsetY,
      drawW: this.image.width * scale,
      drawH: this.image.height * scale,
    };
  }

  private applyZoom(value: number): void {
    const lowest = this.lowestZoom();
    const clamped = Math.min(this.maxZoom(), Math.max(lowest, value));
    // The floor stays unrounded, so an image zoomed fully out fits the frame exactly
    this.zoom.set(clamped === lowest ? lowest : Math.round(clamped * 100) / 100);
  }

  private scaleOffsets(scale: number): void {
    this.offsetX *= scale;
    this.offsetY *= scale;
    if (this.originalCropState) {
      this.originalCropState = {
        ...this.originalCropState,
        offsetX: this.originalCropState.offsetX * scale,
        offsetY: this.originalCropState.offsetY * scale,
      };
    }
  }

  private clampOffset(): void {
    if (!this.image) {
      return;
    }
    const { drawW, drawH } = this.getDrawParams();

    this.offsetX = this.clampAxis(this.offsetX, this.canvasSize(), drawW);
    this.offsetY = this.clampAxis(this.offsetY, this.frameHeight(), drawH);
  }

  // An image no wider (or taller) than the frame is centred on that axis instead of panned
  private clampAxis(offset: number, frame: number, drawn: number): number {
    if (drawn <= frame) {
      return (frame - drawn) / 2;
    }
    return Math.min(0, Math.max(frame - drawn, offset));
  }

  private letterboxColor(): string {
    const root = this.rootEl()?.nativeElement;
    return root
      ? getComputedStyle(root).getPropertyValue('--_ea-avatar-editor-letterbox').trim()
      : '';
  }

  private draw(): void {
    const canvas = this.canvasEl()?.nativeElement;
    if (!canvas || !this.image) {
      return;
    }

    const ctx = canvas.getContext('2d')!;
    const width = this.canvasSize();
    const height = this.frameHeight();
    canvas.width = width;
    canvas.height = height;

    ctx.clearRect(0, 0, width, height);

    const letterbox = this.letterbox() ? this.letterboxColor() : null;
    if (letterbox !== null) {
      ctx.fillStyle = letterbox;
      ctx.fillRect(0, 0, width, height);
    }

    const { drawX, drawY, drawW, drawH } = this.getDrawParams();
    ctx.drawImage(this.image, drawX, drawY, drawW, drawH);

    this.updateImageDarkness(ctx, width, height);

    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
    ctx.fillRect(0, 0, width, height);

    ctx.globalCompositeOperation = 'destination-out';
    if (this.shape() === 'circle') {
      ctx.beginPath();
      this.traceEllipse(ctx, width, height);
      ctx.fill();
    } else {
      ctx.fillRect(0, 0, width, height);
    }

    ctx.globalCompositeOperation = 'destination-over';
    ctx.drawImage(this.image, drawX, drawY, drawW, drawH);
    if (letterbox !== null) {
      ctx.fillStyle = letterbox;
      ctx.fillRect(0, 0, width, height);
    }
    ctx.globalCompositeOperation = 'source-over';
  }

  /**
   * Samples the visible crop region and stores whether it's darker than
   * mid-grey, so the hover overlay can flip its label and icon between
   * white (on dark photos) and black (on light photos).
   *
   * Restricts sampling to the inscribed ellipse for circle crops to ignore
   * the soon-to-be-masked corners. Uses Rec. 601 perceptual luminance
   * weights; transparent pixels and CORS-tainted canvases default to a
   * "dark" assumption (white ink).
   */
  private updateImageDarkness(
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number,
  ): void {
    let data: Uint8ClampedArray;
    try {
      data = ctx.getImageData(0, 0, width, height).data;
    } catch {
      this.isImageDark.set(true);
      return;
    }

    const isCircle = this.shape() === 'circle';
    const cx = width / 2;
    const cy = height / 2;

    let sum = 0;
    let count = 0;
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        if (isCircle) {
          const dx = (x - cx) / cx;
          const dy = (y - cy) / cy;
          if (dx * dx + dy * dy > 1) {
            continue;
          }
        }
        const i = (y * width + x) * 4;
        if (data[i + 3] === 0) {
          continue;
        }
        sum += 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
        count++;
      }
    }

    // Threshold biased above mid-grey (128) so images on the border between
    // light and dark still get the cleaner white ink; only clearly-bright
    // photos flip to black.
    if (count > 0) {
      this.isImageDark.set(sum / count < 170);
    }
  }

  private emitCropStateChange(): void {
    if (this._suppressCropStateEmit) {
      return;
    }
    this.cropStateChanged.emit({
      zoom: this.zoom(),
      offsetX: this.offsetX,
      offsetY: this.offsetY,
    });
  }

  private clearCanvas(): void {
    const canvas = this.canvasEl()?.nativeElement;
    if (!canvas) {
      return;
    }
    const ctx = canvas.getContext('2d')!;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}
