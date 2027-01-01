import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-basketball',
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
      <path d="M2 12h20" />
      <path d="M12 2v20" />
      <path d="M4.93 4.93a10 10 0 0 1 0 14.14" />
      <path d="M19.07 4.93a10 10 0 0 0 0 14.14" />
    </svg>
  `,
})
export class BasketballIconComponent extends IconComponentBase {
  static readonly slug = 'basketball';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'basketball',
    'ball',
    'sport',
    'game',
    'court',
    // ar
    'كرة السلة',
    'رياضة',
    // de
    'basketball',
    'sport',
    // el
    'μπάσκετ',
    'άθλημα',
    // es-ES
    'baloncesto',
    'deporte',
    // fr-FR
    'basket-ball',
    'sport',
    // he
    'כדורסל',
    'ספורט',
    // hi
    'बास्केटबॉल',
    'खेल',
    // is
    'körfubolti',
    'íþrótt',
    // nl
    'basketbal',
    'sport',
    // pl
    'koszykówka',
    'sport',
    // pt-BR
    'basquete',
    'esporte',
    // ru
    'баскетбол',
    'спорт',
    // uk
    'баскетбол',
    'спорт',
    // zh-CN
    '篮球',
    '运动',
  ];
}
