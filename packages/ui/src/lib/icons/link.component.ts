import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-link',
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
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  `,
})
export class LinkIconComponent extends IconComponentBase {
  static readonly slug = 'link';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'link',
    'chain',
    'url',
    'connect',
    'hyperlink',
    // ar
    'رابط',
    'سلسلة',
    // de
    'link',
    'kette',
    // el
    'σύνδεσμος',
    'αλυσίδα',
    // es-ES
    'enlace',
    'cadena',
    // fr-FR
    'lien',
    'chaîne',
    // he
    'קישור',
    'שרשרת',
    // hi
    'लिंक',
    'चेन',
    // is
    'tengill',
    'keðja',
    // nl
    'link',
    'ketting',
    // pl
    'link',
    'połączenie',
    // pt-BR
    'link',
    'corrente',
    // ru
    'ссылка',
    'цепь',
    // uk
    'посилання',
    'ланцюг',
    // zh-CN
    '链接',
    '链条',
  ];
}
