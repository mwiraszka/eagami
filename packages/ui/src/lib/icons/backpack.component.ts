import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-backpack',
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
      <path d="M5 12a7 7 0 0 1 14 0v7.5a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z" />
      <path d="M9 5.7V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.7" />
      <path d="M8.5 21.5V17a1.5 1.5 0 0 1 1.5-1.5h4a1.5 1.5 0 0 1 1.5 1.5v4.5" />
      <path d="M9.5 11h5" />
    </svg>
  `,
})
export class BackpackIconComponent extends IconComponentBase {
  static readonly slug = 'backpack';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'backpack',
    'rucksack',
    'bag',
    'school',
    'hiking',
    'travel',
    // ar
    'حقيبة ظهر',
    'مدرسة',
    // de
    'rucksack',
    'wandern',
    // el
    'σακίδιο',
    'πεζοπορία',
    // es-ES
    'mochila',
    'senderismo',
    // fr-FR
    'sac à dos',
    'randonnée',
    // he
    'תרמיל',
    'טיול',
    // hi
    'बैकपैक',
    'बस्ता',
    // is
    'bakpoki',
    'gönguferð',
    // nl
    'rugzak',
    'wandelen',
    // pl
    'plecak',
    'wędrówka',
    // pt-BR
    'mochila',
    'trilha',
    // ru
    'рюкзак',
    'поход',
    // uk
    'рюкзак',
    'похід',
    // zh-CN
    '背包',
    '徒步',
  ];
}
