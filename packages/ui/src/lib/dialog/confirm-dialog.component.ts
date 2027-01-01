import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  forwardRef,
  inject,
  input,
  viewChild,
} from '@angular/core';

import { ButtonComponent, type ButtonVariant } from '../button/button.component';
import { EagamiI18nService } from '../i18n/i18n.service';
import { uniqueId } from '../unique-id';
import { ALERT_DIALOG, type AlertDialog } from './alert-dialog.token';
import { DialogRef } from './dialog-ref';
import { DialogComponent, type DialogWidth } from './dialog.component';

/** Visual style of the confirm button in a `DialogService.confirm` dialog. */
export type ConfirmVariant = Extract<ButtonVariant, 'primary' | 'danger'>;

/** Options for {@link DialogService.confirm}. */
export interface ConfirmOptions {
  /** The question, shown as the dialog's heading. */
  title: string;
  /** What answering yes will do, shown under the title and announced with it. */
  message?: string;
  /** Label of the button that answers `true`. Defaults to a localized "Confirm". */
  confirmLabel?: string;
  /** Label of the button that answers `false`. Defaults to a localized "Cancel". */
  cancelLabel?: string;
  /**
   * `danger` marks an answer that destroys something: the confirm button turns
   * red and focus starts on the cancel button instead. Defaults to `primary`.
   */
  variant?: ConfirmVariant;
  /** Width preset of the dialog panel. Defaults to `sm`. */
  width?: DialogWidth;
}

/** The dialog behind `DialogService.confirm`. */
@Component({
  selector: 'ea-confirm-dialog',
  imports: [ButtonComponent, DialogComponent],
  templateUrl: './confirm-dialog.component.html',
  styleUrl: './confirm-dialog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  providers: [
    { provide: ALERT_DIALOG, useExisting: forwardRef(() => ConfirmDialogComponent) },
  ],
})
export class ConfirmDialogComponent implements AlertDialog {
  private readonly cancelButton = viewChild.required<ButtonComponent>('cancelButton');
  private readonly confirmButton = viewChild.required<ButtonComponent>('confirmButton');
  protected readonly i18n = inject(EagamiI18nService);
  protected readonly ref = inject<DialogRef<boolean>>(DialogRef);
  protected readonly messageId = uniqueId('ea-confirm-dialog-message');

  readonly options = input.required<ConfirmOptions>();

  descriptionId(): string | null {
    return this.options().message ? this.messageId : null;
  }

  protected focusDefaultButton(): void {
    const button =
      this.options().variant === 'danger' ? this.cancelButton() : this.confirmButton();
    button.focus();
  }
}
