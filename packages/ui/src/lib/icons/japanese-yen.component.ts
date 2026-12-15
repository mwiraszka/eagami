import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-japanese-yen',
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
      <path d="m6 4 6 8 6-8" />
      <path d="M12 12v8" />
      <path d="M7 12h10" />
      <path d="M7 16h10" />
    </svg>
  `,
})
export class JapaneseYenIconComponent extends IconComponentBase {
  static readonly slug = 'japanese-yen';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'japanese-yen',
    'yen',
    'yuan',
    'renminbi',
    'jpy',
    'cny',
    'rmb',
    'currency',
    'money',
    // ar
    'ين',
    'يوان',
    'عملة',
    // de
    'yen',
    'yuan',
    'währung',
    // el
    'γιεν',
    'γουάν',
    'νόμισμα',
    // es-ES
    'yen',
    'yuan',
    'moneda',
    // fr-FR
    'yen',
    'yuan',
    'devise',
    // he
    'ין',
    'יואן',
    'מטבע',
    // hi
    'येन',
    'युआन',
    'मुद्रा',
    // is
    'jen',
    'júan',
    'gjaldmiðill',
    // nl
    'yen',
    'yuan',
    'valuta',
    // pl
    'jen',
    'juan',
    'waluta',
    // pt-BR
    'iene',
    'yuan',
    'moeda',
    // ru
    'иена',
    'юань',
    'валюта',
    // uk
    'єна',
    'юань',
    'валюта',
    // zh-CN
    '日元',
    '人民币',
    '元',
    '货币',
  ];
}
