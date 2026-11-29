import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-globe',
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
      <circle
        cx="12"
        cy="12"
        r="10" />
      <line
        x1="2"
        y1="12"
        x2="22"
        y2="12" />
      <path
        d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  `,
})
export class GlobeIconComponent extends IconComponentBase {
  static readonly slug = 'globe';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'globe',
    'world',
    'earth',
    'international',
    'language',
    'web',
    // ar
    'عالم',
    'أرض',
    // de
    'welt',
    'erde',
    // el
    'κόσμος',
    'γη',
    // es-ES
    'mundo',
    'tierra',
    // fr-FR
    'monde',
    'terre',
    // he
    'עולם',
    'כדור הארץ',
    // hi
    'दुनिया',
    'पृथ्वी',
    // is
    'heimur',
    'jörð',
    // nl
    'wereld',
    'aarde',
    // pl
    'świat',
    'ziemia',
    // pt-BR
    'mundo',
    'terra',
    // ru
    'мир',
    'земля',
    // uk
    'світ',
    'земля',
    // zh-CN
    '世界',
    '地球',
  ];
}
