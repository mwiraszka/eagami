import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-cat',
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
        d="M12 5.5c.8 0 1.5.1 2.2.3C15.6 4.2 17.3 3.2 19 3c.7 2 .8 4.2.3 6.1.5 1 .7 2.2.7 3.4 0 4.9-3.6 8.5-8 8.5s-8-3.6-8-8.5c0-1.2.2-2.4.7-3.4C4.2 7.2 4.3 5 5 3c1.7.2 3.4 1.2 4.8 2.8.7-.2 1.4-.3 2.2-.3z" />
      <path d="M8.5 12v.01" />
      <path d="M15.5 12v.01" />
      <path d="m11 15.5 1 1 1-1" />
    </svg>
  `,
})
export class CatIconComponent extends IconComponentBase {
  static readonly slug = 'cat';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'cat',
    'kitten',
    'pet',
    'animal',
    // ar
    'قطة',
    // de
    'katze',
    'haustier',
    // el
    'γάτα',
    // es-ES
    'gato',
    // fr-FR
    'chat',
    // he
    'חתול',
    // hi
    'बिल्ली',
    // is
    'köttur',
    // nl
    'kat',
    // pl
    'kot',
    // pt-BR
    'gato',
    // ru
    'кошка',
    // uk
    'кіт',
    // zh-CN
    '猫',
  ];
}
