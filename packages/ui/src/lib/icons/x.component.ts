import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-x',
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
      <line
        x1="18"
        y1="6"
        x2="6"
        y2="18" />
      <line
        x1="6"
        y1="6"
        x2="18"
        y2="18" />
    </svg>
  `,
})
export class XIconComponent extends IconComponentBase {
  static readonly slug = 'x';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'x',
    'close',
    'cancel',
    'cross',
    'remove',
    'exit',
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
