import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-ice-cream',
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
      <path d="M6 11.5v-3a6 6 0 0 1 12 0v3" />
      <path d="M4.5 11.5h15" />
      <path d="M6.5 11.5 12 22l5.5-10.5" />
      <path d="M9.5 8.3a2.5 2.5 0 0 1 2.5-2.5" />
    </svg>
  `,
})
export class IceCreamIconComponent extends IconComponentBase {
  static readonly slug = 'ice-cream';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'ice cream',
    'cone',
    'dessert',
    'gelato',
    'sweet',
    'summer',
    // ar
    'مثلجات',
    'آيس كريم',
    // de
    'eis',
    'eiswaffel',
    // el
    'παγωτό',
    'χωνάκι',
    // es-ES
    'helado',
    'cucurucho',
    // fr-FR
    'glace',
    'cornet',
    // he
    'גלידה',
    'קינוח',
    // hi
    'आइसक्रीम',
    'मिठाई',
    // is
    'ís',
    'ísbúð',
    // nl
    'ijs',
    'ijsje',
    // pl
    'lody',
    'deser',
    // pt-BR
    'sorvete',
    'casquinha',
    // ru
    'мороженое',
    'рожок',
    // uk
    'морозиво',
    'ріжок',
    // zh-CN
    '冰淇淋',
    '甜点',
  ];
}
