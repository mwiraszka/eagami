import {
  ButtonComponent,
  type ConfirmOptions,
  type ConfirmVariant,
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
  signal,
} from '@angular/core';

import { UI_API } from '@app/data/ui-api.generated';
import { WebI18nService } from '@app/i18n/web-i18n.service';

import { UiComponentDemoLayoutComponent } from '../_layout/ui-component-demo-layout.component';
import {
  ComponentPlaygroundComponent,
  type KnobChange,
} from '../_playground/component-playground.component';
import { injectKnobState } from '../_playground/demo-state';
import { type KnobValue, type PlaygroundKnob, buildKnobs } from '../_playground/knob';
import { literal } from '../_playground/snippet';
import { demoTextKnob } from '../_playground/text-knob';
import { DialogDemoContentComponent } from './dialog-demo-content.component';

type DialogOpenWith = 'template' | 'service' | 'confirm';

interface DialogKnobState {
  // Index signature lets this typed state satisfy the playground's generic
  // KnobState input; the explicit fields below still drive checked bindings.
  [key: string]: KnobValue;
  headerText: string;
  bodyText: string;
  cancelText: string;
  confirmText: string;
  openWith: DialogOpenWith;
  confirmVariant: ConfirmVariant;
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
  options: ['template', 'service', 'confirm'],
  default: 'template',
  demoOnly: true,
};

const CONFIRM_VARIANT_KNOB: PlaygroundKnob = {
  name: 'confirmVariant',
  control: 'select',
  options: ['primary', 'danger'],
  default: 'primary',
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

const CONFIRM_KNOBS = ['openWith', ...TEXT_KNOBS, 'confirmVariant', 'width'];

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
    CONFIRM_VARIANT_KNOB,
    ...buildKnobs(PLAYGROUND_KNOBS.dialog, UI_API[SLUG]),
  ];
  protected readonly state = injectKnobState<DialogKnobState>(
    SLUG,
    this.knobs,
    PLAYGROUND_KNOBS.dialog,
    ({ ui }) => ({
      headerText: ui.component.demos.dialog.title,
      bodyText: ui.component.demos.dialog.body,
      cancelText: ui.component.common.cancel,
      confirmText: ui.component.common.confirm,
    }),
  );

  protected readonly throughConfirm = computed(() => this.state().openWith === 'confirm');
  // confirm() lays its dialog out itself, so the rest of the inputs never apply to it
  protected readonly visibleKnobs = computed(() => {
    const confirm = this.throughConfirm();
    return this.knobs.filter(({ name }) =>
      confirm ? CONFIRM_KNOBS.includes(name) : name !== 'confirmVariant',
    );
  });
  private readonly confirmOptions = computed<ConfirmOptions>(() => {
    const { headerText, bodyText, cancelText, confirmText, confirmVariant, width } =
      this.state();
    return {
      title: headerText,
      message: bodyText || undefined,
      confirmLabel: confirmText || undefined,
      cancelLabel: cancelText || undefined,
      variant: confirmVariant === 'danger' ? confirmVariant : undefined,
      width: width === 'sm' ? undefined : width,
    };
  });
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
  protected readonly extraSnippet = computed(() => {
    if (this.throughConfirm()) {
      const members = Object.entries(this.confirmOptions())
        .filter(([, value]) => value !== undefined)
        .map(([name, value]) => `  ${name}: ${literal(value)},`);
      return ['const confirmed = await dialogService.confirm({', ...members, '});'].join(
        '\n',
      );
    }
    return this.throughService() ? SERVICE_SNIPPET : '';
  });

  protected onKnob({ name, value }: KnobChange): void {
    this.state.update(current => ({ ...current, [name]: value }) as DialogKnobState);
  }

  protected reset(): void {
    this.state.reset();
  }

  protected openDialog(): void {
    if (this.throughConfirm()) {
      void this.openThroughConfirm();
    } else if (this.throughService()) {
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

  private async openThroughConfirm(): Promise<void> {
    const confirmed = await this.dialogService.confirm(this.confirmOptions());
    const toast = this.messages().ui.component.demos.dialog.answeredToast(
      String(confirmed),
    );
    if (confirmed) {
      this.toastService.success(toast);
    } else {
      this.toastService.info(toast);
    }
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
}
