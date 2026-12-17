import { NgComponentOutlet, NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  type ElementRef,
  Injector,
  ViewEncapsulation,
  afterNextRender,
  computed,
  inject,
  input,
  viewChild,
} from '@angular/core';

import { EagamiI18nService } from '../i18n/i18n.service';
import { AlertCircle2IconComponent } from '../icons/alert-circle-2.component';
import { AlertTriangleIconComponent } from '../icons/alert-triangle.component';
import { CheckCircleIconComponent } from '../icons/check-circle.component';
import { InfoIconComponent } from '../icons/info.component';
import { XIconComponent } from '../icons/x.component';
import { type EaSize } from '../sizes';
import {
  type Toast,
  type ToastSegment,
  ToastService,
  type ToastText,
  type ToastVariant,
} from './toast.service';

/** Corner or edge of the viewport the toast stack is pinned to. */
export type ToastPosition =
  'top-left' | 'top' | 'top-right' | 'bottom-left' | 'bottom' | 'bottom-right';

/** Visual size of every toast rendered by the outlet. */
export type ToastSize = EaSize;

/**
 * Outlet that renders the stack of active toasts produced by
 * {@link ToastService}. Place a single `<ea-toast />` once in the root
 * template so toasts created from anywhere in the app are surfaced.
 */
@Component({
  selector: 'ea-toast',
  imports: [
    NgComponentOutlet,
    NgTemplateOutlet,
    XIconComponent,
    CheckCircleIconComponent,
    InfoIconComponent,
    AlertTriangleIconComponent,
    AlertCircle2IconComponent,
  ],
  templateUrl: './toast.component.html',
  styleUrl: './toast.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class ToastComponent {
  protected readonly toastService = inject(ToastService);
  protected readonly i18n = inject(EagamiI18nService);
  private readonly injector = inject(Injector);
  private readonly containerEl = viewChild<ElementRef<HTMLElement>>('containerEl');

  private hovered = false;
  private focused = false;
  // What had focus before it moved onto the stack
  private focusOrigin: HTMLElement | null = null;

  /** Viewport corner or edge the toast stack is pinned to. */
  readonly position = input<ToastPosition>('bottom-right');
  /** Visual size applied to every toast in the stack. */
  readonly size = input<ToastSize>('sm');
  /** Show a dismiss button on each toast. */
  readonly dismissible = input<boolean>(true);

  protected readonly containerClass = computed(
    () => `ea-toast-container ea-toast-container--${this.position()}`,
  );

  protected readonly politeToasts = computed(() =>
    this.toastService.toasts().filter(toast => !this.isAssertive(toast.variant)),
  );
  protected readonly assertiveToasts = computed(() =>
    this.toastService.toasts().filter(toast => this.isAssertive(toast.variant)),
  );

  // Errors and warnings interrupt like `ea-alert`; the rest wait politely
  private isAssertive(variant: ToastVariant): boolean {
    return variant === 'error' || variant === 'warning';
  }

  protected plainText(text: ToastText): string {
    return typeof text === 'string' ? text : text.map(segment => segment.text).join('');
  }

  // null keeps plain text a bare text node rather than a wrapped segment
  protected segmentsOf(text: ToastText): readonly ToastSegment[] | null {
    return typeof text === 'string' ? null : text;
  }

  protected segmentClass(segment: ToastSegment): string {
    return segment.strong
      ? 'ea-toast__segment ea-toast__segment--strong'
      : 'ea-toast__segment';
  }

  protected onMouseEnter(): void {
    this.hovered = true;
    this.syncPause();
  }

  protected onMouseLeave(): void {
    this.hovered = false;
    this.syncPause();
  }

  protected onFocusIn({ relatedTarget }: FocusEvent): void {
    if (!this.focused) {
      this.focusOrigin = relatedTarget instanceof HTMLElement ? relatedTarget : null;
    }
    this.focused = true;
    this.syncPause();
  }

  protected onFocusOut(event: FocusEvent): void {
    const container = this.containerEl()?.nativeElement;
    this.focused = !!container && container.contains(event.relatedTarget as Node | null);
    this.syncPause();
  }

  protected runAction(toast: Toast): void {
    this.dismiss(toast);
    toast.action?.onClick();
  }

  protected dismiss(toast: Toast): void {
    this.toastService.dismiss(toast.id);
    if (this.focused) {
      afterNextRender(() => this.releaseFocus(), { injector: this.injector });
    }
  }

  // The pressed button leaves with its toast, dropping focus to the page, and not
  // every browser fires the `focusout` that would restart the other toasts
  private releaseFocus(): void {
    const container = this.containerEl()?.nativeElement;
    const active = container?.ownerDocument.activeElement;
    if (!active || active === container?.ownerDocument.body) {
      this.focusOrigin?.focus({ preventScroll: true });
    }
    this.focused = !!container?.contains(container.ownerDocument.activeElement);
    this.syncPause();
  }

  private syncPause(): void {
    if (this.hovered || this.focused) {
      this.toastService.pause();
    } else {
      this.toastService.resume();
    }
  }
}
