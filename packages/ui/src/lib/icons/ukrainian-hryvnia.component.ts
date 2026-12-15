import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-ukrainian-hryvnia',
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
      <path
        d="M7.5 6.5C8.3 5 10 4 12 4c2.8 0 4.5 1.6 4.5 3.8 0 4.7-9 3.7-9 8.4 0 2.2 1.7 3.8 4.5 3.8 2 0 3.7-1 4.5-2.5" />
      <path d="M6 10h12" />
      <path d="M6 14h12" />
    </svg>
  `,
})
export class UkrainianHryvniaIconComponent extends IconComponentBase {
  static readonly slug = 'ukrainian-hryvnia';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'ukrainian-hryvnia',
    'hryvnia',
    'ukraine',
    'uah',
    'currency',
    'money',
    // ar
    'هريفنيا',
    'عملة',
    // de
    'hrywnja',
    'währung',
    // el
    'γρίβνα',
    'νόμισμα',
    // es-ES
    'grivna',
    'moneda',
    // fr-FR
    'hryvnia',
    'devise',
    // he
    'הריבנה',
    'מטבע',
    // hi
    'रिव्निया',
    'मुद्रा',
    // is
    'hrinja',
    'gjaldmiðill',
    // nl
    'hryvnia',
    'valuta',
    // pl
    'hrywna',
    'waluta',
    // pt-BR
    'hryvnia',
    'moeda',
    // ru
    'гривна',
    'валюта',
    // uk
    'гривня',
    'валюта',
    // zh-CN
    '格里夫纳',
    '货币',
  ];
}
