import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-phone-off',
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
        d="M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.72 2v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.42 19.42 0 0 1-3.33-2.67m-2.67-3.34a19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91" />
      <line
        x1="23"
        y1="1"
        x2="1"
        y2="23" />
    </svg>
  `,
})
export class PhoneOffIconComponent extends IconComponentBase {
  static readonly slug = 'phone-off';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'phone-off',
    'phone',
    'off',
    'call',
    'hang up',
    'end',
    'disabled',
    // ar
    'هاتف',
    'إنهاء',
    // de
    'telefon',
    'auflegen',
    // el
    'τηλέφωνο',
    'τερματισμός',
    // es-ES
    'teléfono',
    'colgado',
    // fr-FR
    'téléphone',
    'raccroché',
    // he
    'טלפון',
    'ניתוק',
    // hi
    'फ़ोन',
    'समाप्त',
    // is
    'sími',
    'leggja á',
    // nl
    'telefoon',
    'ophangen',
    // pl
    'telefon',
    'rozłączony',
    // pt-BR
    'telefone',
    'desligar',
    // ru
    'телефон',
    'завершить',
    // uk
    'телефон',
    'завершити',
    // zh-CN
    '电话',
    '挂断',
  ];
}
