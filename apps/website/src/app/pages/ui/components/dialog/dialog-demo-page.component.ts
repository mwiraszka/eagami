import {
  ButtonComponent,
  DialogComponent,
  DialogService,
  type DialogWidth,
  ToastService,
} from '@eagami/ui';
import { PLAYGROUND_KNOBS } from '@eagami/ui-knobs';

import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  linkedSignal,
  signal,
} from '@angular/core';

import { UI_API } from '@app/data/ui-api.generated';
import { WebI18nService } from '@app/i18n/web-i18n.service';

import { UiComponentDemoLayoutComponent } from '../_layout/ui-component-demo-layout.component';
import {
  ComponentPlaygroundComponent,
  type KnobChange,
} from '../_playground/component-playground.component';
import {
  type KnobValue,
  type PlaygroundKnob,
  buildKnobs,
  initialKnobState,
} from '../_playground/knob';
import { demoTextKnob } from '../_playground/text-knob';
import { DialogDemoContentComponent } from './dialog-demo-content.component';

type DialogOpenWith = 'template' | 'service';

interface DialogKnobState {
  // Index signature lets this typed state satisfy the playground's generic
  // KnobState input; the explicit fields below still drive checked bindings.
  [key: string]: KnobValue;
  headerText: string;
  bodyText: string;
  cancelText: string;
  confirmText: string;
  openWith: DialogOpenWith;
  width: DialogWidth;
  modal: boolean;
  closeOnBackdrop: boolean;
  closeOnEscape: boolean;
  showClose: boolean;
  closeDisabled: boolean;
  manualClose: boolean;
}

const SLUG = 'dialog';

const OPEN_WITH_KNOB: PlaygroundKnob = {
  name: 'openWith',
  control: 'select',
  options: ['template', 'service'],
  default: 'template',
  demoOnly: true,
};

const SERVICE_SNIPPET = [
  '@Component({',
  "  selector: 'app-confirm-dialog',",
  '  imports: [ButtonComponent, DialogComponent],',
  "  templateUrl: './confirm-dialog.component.html',",
  '})',
  'export class ConfirmDialogComponent {',
  '  protected readonly ref = inject<DialogRef<boolean>>(DialogRef);',
  '}',
  '',
  'const confirmed = await dialogService.open<boolean>(ConfirmDialogComponent).result;',
].join('\n');

const TEXT_KNOBS = ['headerText', 'bodyText', 'cancelText', 'confirmText'];

@Component({
  selector: 'web-dialog-demo-page',
  templateUrl: './dialog-demo-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ButtonComponent,
    DialogComponent,
    UiComponentDemoLayoutComponent,
    ComponentPlaygroundComponent,
  ],
})
export class DialogDemoPageComponent {
  private readonly dialogService = inject(DialogService);
  private readonly toastService = inject(ToastService);
  protected readonly messages = inject(WebI18nService).messages;

  protected readonly slug = SLUG;
  protected readonly open = signal(false);

  protected readonly knobs = [
    OPEN_WITH_KNOB,
    ...TEXT_KNOBS.map(demoTextKnob),
    ...buildKnobs(PLAYGROUND_KNOBS.dialog, UI_API[SLUG]),
  ];
  protected readonly state = linkedSignal(() => this.initialState());

  private readonly throughService = computed(() => this.state().openWith === 'service');

  // A dialog opened through the service answers through its ref instead
  protected readonly childMarkup = computed(() => {
    const { headerText, bodyText, cancelText, confirmText } = this.state();
    const service = this.throughService();
    const cancel = service ? 'ref.close(false)' : 'open = false';
    const confirm = service ? 'ref.close(true)' : 'open = false';
    return [
      `<span slot="header">${headerText}</span>`,
      `<p>${bodyText}</p>`,
      '<span slot="footer">',
      `  <ea-button variant="secondary" (clicked)="${cancel}">${cancelText}</ea-button>`,
      `  <ea-button (clicked)="${confirm}">${confirmText}</ea-button>`,
      '</span>',
    ].join('\n');
  });
  protected readonly extraAttributes = computed(() => {
    if (!this.throughService()) {
      return ['[(open)]="open"'];
    }
    return this.state().manualClose ? ['(closeRequested)="ref.close()"'] : [];
  });
  protected readonly extraSnippet = computed(() =>
    this.throughService() ? SERVICE_SNIPPET : '',
  );

  protected onKnob({ name, value }: KnobChange): void {
    this.state.update(current => ({ ...current, [name]: value }) as DialogKnobState);
  }

  protected reset(): void {
    this.state.set(this.initialState());
  }

  protected openDialog(): void {
    if (this.throughService()) {
      void this.openThroughService();
    } else {
      this.open.set(true);
    }
  }

  // The template dialog's own Cancel and Confirm buttons
  protected choose(confirmed: boolean): void {
    this.open.set(false);
    this.announce(confirmed);
  }

  // Every other way out: the close button, the backdrop or Escape
  protected dismiss(): void {
    this.open.set(false);
    this.announce(undefined);
  }

  private async openThroughService(): Promise<void> {
    const state = this.state();
    const ref = this.dialogService.open<boolean>(DialogDemoContentComponent, {
      inputs: {
        width: state.width,
        modal: state.modal,
        closeOnBackdrop: state.closeOnBackdrop,
        closeOnEscape: state.closeOnEscape,
        showClose: state.showClose,
        closeDisabled: state.closeDisabled,
        manualClose: state.manualClose,
        headerText: state.headerText,
        bodyText: state.bodyText,
        cancelText: state.cancelText,
        confirmText: state.confirmText,
      },
    });
    this.announce(await ref.result);
  }

  private announce(confirmed: boolean | undefined): void {
    const messages = this.messages().ui.component.demos.dialog;
    const { cancelText, confirmText } = this.state();
    if (confirmed === undefined) {
      this.toastService.info(messages.dismissedToast);
    } else if (confirmed) {
      this.toastService.success(messages.pressedToast(confirmText));
    } else {
      this.toastService.info(messages.pressedToast(cancelText));
    }
  }

  private initialState(): DialogKnobState {
    const { common, demos } = this.messages().ui.component;
    return initialKnobState(this.knobs, PLAYGROUND_KNOBS.dialog, {
      headerText: demos.dialog.title,
      bodyText: demos.dialog.body,
      cancelText: common.cancel,
      confirmText: common.confirm,
    }) as DialogKnobState;
  }
}
