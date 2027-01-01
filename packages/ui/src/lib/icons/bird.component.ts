import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-bird',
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
      <path
        d="M21.5 7.5 18.8 6a4 4 0 0 0-7.3 2c0 4-3.5 6.5-9 8.5C5 18.5 8 19 10.5 19c5 0 8.5-3.8 8.5-8.5V8.5z" />
      <path d="M15 7.5h.01" />
      <path d="M9 15.5c2.4-.1 4.2-1.2 5.3-3.2" />
      <path d="M10 19v2.5" />
      <path d="M14 18.3v3.2" />
    </svg>
  `,
})
export class BirdIconComponent extends IconComponentBase {
  static readonly slug = 'bird';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'bird',
    'animal',
    'wildlife',
    'nature',
    'pet',
    // ar
    'طائر',
    'عصفور',
    // de
    'vogel',
    'tier',
    // el
    'πουλί',
    'ζώο',
    // es-ES
    'pájaro',
    'ave',
    // fr-FR
    'oiseau',
    'animal',
    // he
    'ציפור',
    'עוף',
    // hi
    'पक्षी',
    'चिड़िया',
    // is
    'fugl',
    'dýr',
    // nl
    'vogel',
    'dier',
    // pl
    'ptak',
    'zwierzę',
    // pt-BR
    'pássaro',
    'ave',
    // ru
    'птица',
    'животное',
    // uk
    'птах',
    'тварина',
    // zh-CN
    '鸟',
    '动物',
  ];
}
