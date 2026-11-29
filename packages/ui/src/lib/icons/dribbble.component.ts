import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-dribbble',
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
      <path
        d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32" />
    </svg>
  `,
})
export class DribbbleIconComponent extends IconComponentBase {
  static readonly slug = 'dribbble';
  static readonly category: IconCategory = 'feather';
  static readonly isBrand = true;
  static readonly tags: ReadonlyArray<string> = [
    // en
    'dribbble',
    'design',
    'designer',
    'portfolio',
    'community',
    'social',
    'creative',
    'basketball',
    'ball',
    // ar
    'تصميم',
    'كرة السلة',
    // de
    'design',
    'basketball',
    // el
    'σχέδιο',
    'μπάσκετ',
    // es-ES
    'diseño',
    'baloncesto',
    // fr-FR
    'design',
    'ballon de basket',
    // he
    'עיצוב',
    'כדורסל',
    // hi
    'डिज़ाइन',
    'बास्केटबॉल',
    // is
    'hönnun',
    'körfubolti',
    // nl
    'ontwerp',
    'basketbal',
    // pl
    'projektowanie',
    'koszykówka',
    // pt-BR
    'design',
    'basquete',
    // ru
    'дизайн',
    'баскетбол',
    // uk
    'дизайн',
    'баскетбол',
    // zh-CN
    '设计',
    '篮球',
  ];
}
