import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-x-circle',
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
      <circle
        cx="12"
        cy="12"
        r="10" />
      <line
        x1="15"
        y1="9"
        x2="9"
        y2="15" />
      <line
        x1="9"
        y1="9"
        x2="15"
        y2="15" />
    </svg>
  `,
})
export class XCircleIconComponent extends IconComponentBase {
  static readonly slug = 'x-circle';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'x-circle',
    'x',
    'circle',
    'close',
    'cancel',
    'remove',
    'error',
    // ar
    'إغلاق',
    'خطأ',
    // de
    'schließen',
    'fehler',
    // el
    'κλείσιμο',
    'σφάλμα',
    // es-ES
    'cerrar',
    'cancelar',
    // fr-FR
    'fermer',
    // he
    'סגירה',
    'שגיאה',
    // hi
    'बंद करें',
    'त्रुटि',
    // is
    'loka',
    'villa',
    // nl
    'sluiten',
    'fout',
    // pl
    'zamknij',
    'błąd',
    // pt-BR
    'fechar',
    'erro',
    // ru
    'закрыть',
    'ошибка',
    // uk
    'закрити',
    'помилка',
    // zh-CN
    '关闭',
    '错误',
  ];
}
