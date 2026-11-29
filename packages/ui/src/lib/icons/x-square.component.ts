import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-x-square',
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
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="2"
        ry="2" />
      <line
        x1="9"
        y1="9"
        x2="15"
        y2="15" />
      <line
        x1="15"
        y1="9"
        x2="9"
        y2="15" />
    </svg>
  `,
})
export class XSquareIconComponent extends IconComponentBase {
  static readonly slug = 'x-square';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'x-square',
    'x',
    'square',
    'close',
    'cancel',
    'remove',
    // ar
    'إغلاق',
    'إلغاء',
    // de
    'schließen',
    'abbrechen',
    // el
    'κλείσιμο',
    'άκυρο',
    // es-ES
    'cerrar',
    'cancelar',
    // fr-FR
    'fermer',
    // he
    'סגירה',
    'ביטול',
    // hi
    'बंद करें',
    'रद्द करें',
    // is
    'loka',
    'hætta við',
    // nl
    'sluiten',
    'annuleren',
    // pl
    'zamknij',
    'anuluj',
    // pt-BR
    'fechar',
    'cancelar',
    // ru
    'закрыть',
    'отмена',
    // uk
    'закрити',
    'скасування',
    // zh-CN
    '关闭',
    '取消',
  ];
}
