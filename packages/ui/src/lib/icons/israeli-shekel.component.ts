import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-israeli-shekel',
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
      <path d="M5 20V4h5.5a4 4 0 0 1 4 4v7" />
      <path d="M19 4v12a4 4 0 0 1-4 4H9.5V9" />
    </svg>
  `,
})
export class IsraeliShekelIconComponent extends IconComponentBase {
  static readonly slug = 'israeli-shekel';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'israeli-shekel',
    'shekel',
    'israel',
    'ils',
    'nis',
    'currency',
    'money',
    // ar
    'شيكل',
    'عملة',
    // de
    'schekel',
    'währung',
    // el
    'σέκελ',
    'νόμισμα',
    // es-ES
    'séquel',
    'moneda',
    // fr-FR
    'shekel',
    'devise',
    // he
    'שקל',
    'מטבע',
    // hi
    'शेकेल',
    'मुद्रा',
    // is
    'sikill',
    'gjaldmiðill',
    // nl
    'shekel',
    'sjekel',
    'valuta',
    // pl
    'szekel',
    'waluta',
    // pt-BR
    'shekel',
    'moeda',
    // ru
    'шекель',
    'валюта',
    // uk
    'шекель',
    'валюта',
    // zh-CN
    '谢克尔',
    '货币',
  ];
}
