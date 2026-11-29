import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-shuffle',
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
      <polyline points="16 3 21 3 21 8" />
      <line
        x1="4"
        y1="20"
        x2="21"
        y2="3" />
      <polyline points="21 16 21 21 16 21" />
      <line
        x1="15"
        y1="15"
        x2="21"
        y2="21" />
      <line
        x1="4"
        y1="4"
        x2="9"
        y2="9" />
    </svg>
  `,
})
export class ShuffleIconComponent extends IconComponentBase {
  static readonly slug = 'shuffle';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'shuffle',
    'random',
    'mix',
    'media',
    'music',
    'audio',
    // ar
    'عشوائي',
    'خلط',
    // de
    'zufällig',
    'mischen',
    // el
    'τυχαία',
    'ανακάτεμα',
    // es-ES
    'aleatorio',
    'mezclar',
    // fr-FR
    'aléatoire',
    // he
    'אקראי',
    'ערבוב',
    // hi
    'यादृच्छिक',
    'फेरबदल',
    // is
    'handahófs',
    'stokka',
    // nl
    'willekeurig',
    'shuffle',
    // pl
    'losowo',
    'tasuj',
    // pt-BR
    'aleatório',
    'embaralhar',
    // ru
    'случайно',
    'перемешать',
    // uk
    'випадково',
    'перемішати',
    // zh-CN
    '随机',
    '随机播放',
  ];
}
