import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-rows',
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
        height="7"
        rx="2" />
      <rect
        x="3"
        y="14"
        width="18"
        height="7"
        rx="2" />
    </svg>
  `,
})
export class RowsIconComponent extends IconComponentBase {
  static readonly slug = 'rows';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'rows',
    'layout',
    'stack',
    'split',
    'panels',
    'list view',
    // ar
    'صفوف',
    // de
    'zeilen',
    // el
    'σειρές',
    // es-ES
    'filas',
    // fr-FR
    'rangées',
    // he
    'שורות',
    // hi
    'पंक्तियाँ',
    // is
    'raðir',
    // nl
    'rijen',
    // pl
    'wiersze',
    // pt-BR
    'linhas',
    // ru
    'строки',
    // uk
    'рядки',
    // zh-CN
    '行',
  ];
}
