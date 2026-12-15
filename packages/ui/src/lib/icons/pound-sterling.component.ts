import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-pound-sterling',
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
      <path d="M17 8a4 4 0 0 0-8 0v7.5c0 2-1 3.5-3 4.5h12" />
      <path d="M6 12.5h8" />
    </svg>
  `,
})
export class PoundSterlingIconComponent extends IconComponentBase {
  static readonly slug = 'pound-sterling';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'pound-sterling',
    'pound',
    'sterling',
    'gbp',
    'currency',
    'money',
    // ar
    'جنيه إسترليني',
    'عملة',
    // de
    'pfund',
    'währung',
    // el
    'λίρα στερλίνα',
    'νόμισμα',
    // es-ES
    'libra esterlina',
    'moneda',
    // fr-FR
    'livre sterling',
    'devise',
    // he
    'לירה שטרלינג',
    'מטבע',
    // hi
    'पाउंड',
    'मुद्रा',
    // is
    'sterlingspund',
    'gjaldmiðill',
    // nl
    'pond',
    'valuta',
    // pl
    'funt szterling',
    'waluta',
    // pt-BR
    'libra esterlina',
    'moeda',
    // ru
    'фунт стерлингов',
    'валюта',
    // uk
    'фунт стерлінгів',
    'валюта',
    // zh-CN
    '英镑',
    '货币',
  ];
}
