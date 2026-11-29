import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-right-half-star',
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
      <path d="M12 2 L15.09 8.26 L22 9.27 L17 14.14 L18.18 21.02 L12 17.77 Z" />
    </svg>
  `,
})
export class RightHalfStarIconComponent extends IconComponentBase {
  static readonly slug = 'right-half-star';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'right-half-star',
    'half-star',
    'half',
    'right',
    'partial',
    'rating',
    'star',
    'shape',
    // ar
    'نصف نجمة',
    'نصف',
    'يمين',
    // de
    'halber stern',
    'halb',
    'rechts',
    // el
    'μισό-αστέρι',
    'μισό',
    'δεξιά',
    // es-ES
    'media-estrella',
    'media',
    'derecha',
    // fr-FR
    'demi-étoile',
    'demi',
    'droite',
    // he
    'חצי כוכב',
    'חצי',
    'ימין',
    // hi
    'आधा तारा',
    'आधा',
    'दाएँ',
    // is
    'hálf stjarna',
    'hálfur',
    'hægri',
    // nl
    'halve ster',
    'half',
    'rechts',
    // pl
    'pół-gwiazdy',
    'pół',
    'prawa',
    // pt-BR
    'meia estrela',
    'metade',
    'direita',
    // ru
    'половина звезды',
    'половина',
    'справа',
    // uk
    'половина зірки',
    'половина',
    'праворуч',
    // zh-CN
    '半颗星',
    '一半',
    '右',
  ];
}
