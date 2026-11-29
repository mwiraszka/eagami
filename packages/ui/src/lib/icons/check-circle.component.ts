import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-check-circle',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      [attr.stroke-width]="strokeWidth()"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      width="100%"
      height="100%">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  `,
})
export class CheckCircleIconComponent extends IconComponentBase {
  static readonly slug = 'check-circle';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'check-circle',
    'check',
    'circle',
    'tick',
    'confirm',
    'done',
    'success',
    // ar
    'نجاح',
    'تأكيد',
    // de
    'erfolg',
    'bestätigung',
    // el
    'επιτυχία',
    'επιβεβαίωση',
    // es-ES
    'confirmar',
    'éxito',
    // fr-FR
    'validé',
    'coche',
    // he
    'הצלחה',
    'אישור',
    // hi
    'सफलता',
    'पुष्टि',
    // is
    'árangur',
    'staðfesting',
    // nl
    'succes',
    'bevestiging',
    // pl
    'sukces',
    'potwierdzono',
    // pt-BR
    'sucesso',
    'confirmação',
    // ru
    'успех',
    'подтверждение',
    // uk
    'успіх',
    'підтвердження',
    // zh-CN
    '成功',
    '确认',
  ];
}
