import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-star',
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
      <polygon
        points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  `,
})
export class StarIconComponent extends IconComponentBase {
  static readonly slug = 'star';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'star',
    'favorite',
    'rating',
    'bookmark',
    'like',
    'shape',
    // ar
    'نجمة',
    'المفضلة',
    // de
    'stern',
    'favorit',
    // el
    'αστέρι',
    'αγαπημένο',
    // es-ES
    'estrella',
    'favorito',
    // fr-FR
    'étoile',
    'favori',
    // he
    'כוכב',
    'מועדפים',
    // hi
    'तारा',
    'पसंदीदा',
    // is
    'stjarna',
    'eftirlæti',
    // nl
    'ster',
    'favoriet',
    // pl
    'gwiazda',
    'ulubione',
    // pt-BR
    'estrela',
    'favorito',
    // ru
    'звезда',
    'избранное',
    // uk
    'зірка',
    'обране',
    // zh-CN
    '星星',
    '收藏',
  ];
}
