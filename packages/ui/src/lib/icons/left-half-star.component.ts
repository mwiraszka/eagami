import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-left-half-star',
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
      <path d="M12 2 L8.91 8.26 L2 9.27 L7 14.14 L5.82 21.02 L12 17.77 Z" />
    </svg>
  `,
})
export class LeftHalfStarIconComponent extends IconComponentBase {
  static readonly slug = 'left-half-star';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'left-half-star',
    'half-star',
    'half',
    'left',
    'partial',
    'rating',
    'star',
    'shape',
    // ar
    'نصف نجمة',
    'نصف',
    'يسار',
    // de
    'halber stern',
    'halb',
    'links',
    // el
    'μισό-αστέρι',
    'μισό',
    'αριστερά',
    // es-ES
    'media-estrella',
    'media',
    'izquierda',
    // fr-FR
    'demi-étoile',
    'demi',
    'gauche',
    // he
    'חצי כוכב',
    'חצי',
    'שמאל',
    // hi
    'आधा तारा',
    'आधा',
    'बाएँ',
    // is
    'hálf stjarna',
    'hálfur',
    'vinstri',
    // nl
    'halve ster',
    'half',
    'links',
    // pl
    'pół-gwiazdy',
    'pół',
    'lewa',
    // pt-BR
    'meia estrela',
    'metade',
    'esquerda',
    // ru
    'половина звезды',
    'половина',
    'слева',
    // uk
    'половина зірки',
    'половина',
    'ліворуч',
    // zh-CN
    '半颗星',
    '一半',
    '左',
  ];
}
