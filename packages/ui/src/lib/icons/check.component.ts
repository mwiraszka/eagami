import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-check',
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
      <polyline points="20 6 9 17 4 12" />
    </svg>
  `,
})
export class CheckIconComponent extends IconComponentBase {
  static readonly slug = 'check';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'check',
    'tick',
    'confirm',
    'done',
    'ok',
    'yes',
    // ar
    'علامة صح',
    'تأكيد',
    // de
    'häkchen',
    'bestätigung',
    // el
    'τσεκ',
    'επιβεβαίωση',
    // es-ES
    'marca',
    'confirmar',
    // fr-FR
    'coche',
    'valider',
    // he
    'וי',
    'אישור',
    // hi
    'सही का निशान',
    'पुष्टि',
    // is
    'hak',
    'staðfesting',
    // nl
    'vinkje',
    'bevestiging',
    // pl
    'zaznacz',
    'potwierdź',
    // pt-BR
    'visto',
    'confirmação',
    // ru
    'галочка',
    'подтверждение',
    // uk
    'галочка',
    'підтвердження',
    // zh-CN
    '勾选',
    '确认',
  ];
}
