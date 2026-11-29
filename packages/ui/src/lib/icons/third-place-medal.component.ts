import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-third-place-medal',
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
      <polyline points="7.5 6.21 6.5 1 17.5 1 16.5 6.21" />
      <circle
        cx="12"
        cy="14"
        r="9" />
      <path d="M10 12a2 2 0 1 1 2 2a2 2 0 1 1-2 2" />
    </svg>
  `,
})
export class ThirdPlaceMedalIconComponent extends IconComponentBase {
  static readonly slug = 'third-place-medal';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'medal',
    'third place',
    'bronze',
    'rank',
    'podium',
    'award',
    // ar
    'ميدالية',
    'برونزية',
    'المركز الثالث',
    // de
    'medaille',
    'bronze',
    'dritter platz',
    // el
    'μετάλλιο',
    'χάλκινο',
    'τρίτη θέση',
    // es-ES
    'medalla',
    'bronce',
    'tercer lugar',
    // fr-FR
    'médaille',
    'troisième place',
    // he
    'מדליה',
    'ארד',
    'מקום שלישי',
    // hi
    'पदक',
    'कांस्य',
    'तीसरा स्थान',
    // is
    'medalía',
    'brons',
    'þriðja sæti',
    // nl
    'medaille',
    'brons',
    'derde plaats',
    // pl
    'medal',
    'brąz',
    'trzecie miejsce',
    // pt-BR
    'medalha',
    'bronze',
    'terceiro lugar',
    // ru
    'медаль',
    'бронза',
    'третье место',
    // uk
    'медаль',
    'бронза',
    'третє місце',
    // zh-CN
    '奖牌',
    '铜牌',
    '第三名',
  ];
}
