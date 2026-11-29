import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-refresh-cw',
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
      <polyline points="23 4 23 10 17 10" />
      <polyline points="1 20 1 14 7 14" />
      <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
    </svg>
  `,
})
export class RefreshCwIconComponent extends IconComponentBase {
  static readonly slug = 'refresh-cw';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'refresh-cw',
    'refresh',
    'cw',
    'reload',
    'sync',
    'update',
    'rotate',
    // ar
    'تحديث',
    // de
    'aktualisieren',
    // el
    'ανανέωση',
    // es-ES
    'actualizar',
    'recargar',
    // fr-FR
    'actualiser',
    // he
    'רענון',
    // hi
    'रीफ़्रेश',
    // is
    'endurnýja',
    // nl
    'vernieuwen',
    // pl
    'odśwież',
    'załaduj',
    // pt-BR
    'atualizar',
    // ru
    'обновить',
    // uk
    'оновити',
    // zh-CN
    '刷新',
  ];
}
