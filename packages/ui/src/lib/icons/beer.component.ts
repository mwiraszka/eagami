import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-beer',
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
      <path d="M5 9.5v10a2 2 0 0 0 2 2h7a2 2 0 0 0 2-2v-10" />
      <path d="M16 12h1.5a3 3 0 0 1 3 3v.5a3 3 0 0 1-3 3H16" />
      <path
        d="M5 9.5a2.8 2.8 0 0 1 .4-5.5 3.7 3.7 0 0 1 6.1-.9A3 3 0 0 1 15.8 4.2 2.7 2.7 0 0 1 16 9.5z" />
      <path d="M8.75 13.5v4" />
      <path d="M12.25 13.5v4" />
    </svg>
  `,
})
export class BeerIconComponent extends IconComponentBase {
  static readonly slug = 'beer';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'beer',
    'mug',
    'pint',
    'drink',
    'alcohol',
    'pub',
    'brewery',
    // ar
    'بيرة',
    'حانة',
    // de
    'bier',
    'bierkrug',
    // el
    'μπύρα',
    'παμπ',
    // es-ES
    'cerveza',
    'jarra',
    // fr-FR
    'bière',
    'chope',
    // he
    'בירה',
    'פאב',
    // hi
    'बीयर',
    'पब',
    // is
    'bjór',
    'krá',
    // nl
    'bier',
    'bierpul',
    // pl
    'piwo',
    'kufel',
    // pt-BR
    'cerveja',
    'caneca',
    // ru
    'пиво',
    'паб',
    // uk
    'пиво',
    'паб',
    // zh-CN
    '啤酒',
    '酒吧',
  ];
}
