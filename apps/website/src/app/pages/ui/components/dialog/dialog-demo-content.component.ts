import {
  ButtonComponent,
  DialogComponent,
  DialogRef,
  type DialogWidth,
} from '@eagami/ui';

import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';

/** The playground dialog opened through DialogService, configured by the same knobs. */
@Component({
  selector: 'web-dialog-demo-content',
  templateUrl: './dialog-demo-content.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ButtonComponent, DialogComponent],
})
export class DialogDemoContentComponent {
  protected readonly ref = inject<DialogRef<boolean>>(DialogRef);

  readonly width = input<DialogWidth>('md');
  readonly modal = input<boolean>(true);
  readonly closeOnBackdrop = input<boolean>(true);
  readonly closeOnEscape = input<boolean>(true);
  readonly showClose = input<boolean>(true);
  readonly closeDisabled = input<boolean>(false);
  readonly manualClose = input<boolean>(false);
  readonly headerText = input<string>('');
  readonly bodyText = input<string>('');
  readonly cancelText = input<string>('');
  readonly confirmText = input<string>('');
}
