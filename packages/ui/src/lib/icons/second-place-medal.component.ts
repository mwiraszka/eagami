import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-second-place-medal',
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
      <path d="M14 18h-4c0-2 4-4 4-6s-2-3-4-2" />
    </svg>
  `,
})
export class SecondPlaceMedalIconComponent extends IconComponentBase {
  static readonly slug = 'second-place-medal';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'medal',
    'second place',
    'silver',
    'runner-up',
    'rank',
    'podium',
    'award',
    // ar
    'ميدالية',
    'فضية',
    'المركز الثاني',
    // de
    'medaille',
    'silber',
    'zweiter platz',
    // el
    'μετάλλιο',
    'ασημένιο',
    'δεύτερη θέση',
    // es-ES
    'medalla',
    'plata',
    'segundo lugar',
    // fr-FR
    'médaille',
    'argent',
    'deuxième place',
    // he
    'מדליה',
    'כסף',
    'מקום שני',
    // hi
    'पदक',
    'रजत',
    'दूसरा स्थान',
    // is
    'medalía',
    'silfur',
    'annað sæti',
    // nl
    'medaille',
    'zilver',
    'tweede plaats',
    // pl
    'medal',
    'srebro',
    'drugie miejsce',
    // pt-BR
    'medalha',
    'prata',
    'segundo lugar',
    // ru
    'медаль',
    'серебро',
    'второе место',
    // uk
    'медаль',
    'срібло',
    'друге місце',
    // zh-CN
    '奖牌',
    '银牌',
    '第二名',
  ];
}
