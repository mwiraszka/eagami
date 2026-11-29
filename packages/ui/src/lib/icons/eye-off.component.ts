import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-eye-off',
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
        d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
      <line
        x1="1"
        y1="1"
        x2="23"
        y2="23" />
    </svg>
  `,
})
export class EyeOffIconComponent extends IconComponentBase {
  static readonly slug = 'eye-off';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'eye-off',
    'eye',
    'off',
    'hide',
    'hidden',
    'invisible',
    // ar
    'مخفي',
    'إخفاء',
    // de
    'versteckt',
    'ausblenden',
    // el
    'κρυφό',
    'απόκρυψη',
    // es-ES
    'oculto',
    'esconder',
    // fr-FR
    'caché',
    'masquer',
    // he
    'מוסתר',
    'הסתרה',
    // hi
    'छिपा',
    'छिपाएँ',
    // is
    'falið',
    'fela',
    // nl
    'verborgen',
    'verbergen',
    // pl
    'ukryj',
    'niewidoczne',
    // pt-BR
    'oculto',
    'ocultar',
    // ru
    'скрыто',
    'скрыть',
    // uk
    'приховано',
    'приховати',
    // zh-CN
    '隐藏',
    '不可见',
  ];
}
