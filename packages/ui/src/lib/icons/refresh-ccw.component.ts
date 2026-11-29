import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-refresh-ccw',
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
      <polyline points="1 4 1 10 7 10" />
      <polyline points="23 20 23 14 17 14" />
      <path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15" />
    </svg>
  `,
})
export class RefreshCcwIconComponent extends IconComponentBase {
  static readonly slug = 'refresh-ccw';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'refresh-ccw',
    'refresh',
    'ccw',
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
