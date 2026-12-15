import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-indian-rupee',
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
      <path d="M6 4h12" />
      <path d="M6 8.5h12" />
      <path d="M9.5 4a4.5 4.5 0 0 1 0 9H6l8.5 7" />
    </svg>
  `,
})
export class IndianRupeeIconComponent extends IconComponentBase {
  static readonly slug = 'indian-rupee';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'indian-rupee',
    'rupee',
    'india',
    'inr',
    'currency',
    'money',
    // ar
    'روبية',
    'عملة',
    // de
    'rupie',
    'währung',
    // el
    'ρουπία',
    'νόμισμα',
    // es-ES
    'rupia',
    'moneda',
    // fr-FR
    'roupie',
    'devise',
    // he
    'רופי',
    'מטבע',
    // hi
    'रुपया',
    'मुद्रा',
    // is
    'rúpía',
    'gjaldmiðill',
    // nl
    'roepie',
    'valuta',
    // pl
    'rupia',
    'waluta',
    // pt-BR
    'rupia',
    'moeda',
    // ru
    'рупия',
    'валюта',
    // uk
    'рупія',
    'валюта',
    // zh-CN
    '卢比',
    '货币',
  ];
}
