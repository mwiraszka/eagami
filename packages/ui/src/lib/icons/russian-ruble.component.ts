import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-russian-ruble',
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
      <path d="M9 20V4h4.5a4.5 4.5 0 0 1 0 9H6" />
      <path d="M6 16.5h8" />
    </svg>
  `,
})
export class RussianRubleIconComponent extends IconComponentBase {
  static readonly slug = 'russian-ruble';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'russian-ruble',
    'ruble',
    'rouble',
    'russia',
    'rub',
    'currency',
    'money',
    // ar
    'روبل',
    'عملة',
    // de
    'rubel',
    'währung',
    // el
    'ρούβλι',
    'νόμισμα',
    // es-ES
    'rublo',
    'moneda',
    // fr-FR
    'rouble',
    'devise',
    // he
    'רובל',
    'מטבע',
    // hi
    'रूबल',
    'मुद्रा',
    // is
    'rúbla',
    'gjaldmiðill',
    // nl
    'roebel',
    'valuta',
    // pl
    'rubel',
    'waluta',
    // pt-BR
    'rublo',
    'moeda',
    // ru
    'рубль',
    'валюта',
    // uk
    'рубль',
    'валюта',
    // zh-CN
    '卢布',
    '货币',
  ];
}
