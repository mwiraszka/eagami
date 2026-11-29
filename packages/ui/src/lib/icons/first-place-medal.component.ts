import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-first-place-medal',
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
      <path d="M10.5 12l2-2v8" />
    </svg>
  `,
})
export class FirstPlaceMedalIconComponent extends IconComponentBase {
  static readonly slug = 'first-place-medal';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'medal',
    'first place',
    'gold',
    'winner',
    'champion',
    'rank',
    'podium',
    'award',
    // ar
    'ميدالية',
    'ذهبية',
    'المركز الأول',
    // de
    'medaille',
    'gold',
    'erster platz',
    // el
    'μετάλλιο',
    'χρυσό',
    'πρώτη θέση',
    // es-ES
    'medalla',
    'oro',
    'primer lugar',
    // fr-FR
    'médaille',
    'première place',
    // he
    'מדליה',
    'זהב',
    'מקום ראשון',
    // hi
    'पदक',
    'स्वर्ण',
    'पहला स्थान',
    // is
    'medalía',
    'gull',
    'fyrsta sæti',
    // nl
    'medaille',
    'goud',
    'eerste plaats',
    // pl
    'medal',
    'złoto',
    'pierwsze miejsce',
    // pt-BR
    'medalha',
    'ouro',
    'primeiro lugar',
    // ru
    'медаль',
    'золото',
    'первое место',
    // uk
    'медаль',
    'золото',
    'перше місце',
    // zh-CN
    '奖牌',
    '金牌',
    '第一名',
  ];
}
