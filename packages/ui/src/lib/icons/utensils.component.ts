import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-utensils',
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
      <path d="M4 2v6a3 3 0 0 0 6 0V2" />
      <path d="M7 2v20" />
      <path d="M19 2c-2.5 1.5-4 4.5-4 8.5V13h4" />
      <path d="M19 2v20" />
    </svg>
  `,
})
export class UtensilsIconComponent extends IconComponentBase {
  static readonly slug = 'utensils';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'utensils',
    'restaurant',
    'food',
    'dining',
    'meal',
    'cutlery',
    // ar
    'مطعم',
    'أدوات المائدة',
    // de
    'restaurant',
    'besteck',
    // el
    'εστιατόριο',
    'μαχαιροπίρουνα',
    // es-ES
    'restaurante',
    'cubiertos',
    // fr-FR
    'couverts',
    'repas',
    // he
    'מסעדה',
    'סכו"ם',
    // hi
    'रेस्टोरेंट',
    'बर्तन',
    // is
    'veitingastaður',
    'hnífapör',
    // nl
    'restaurant',
    'bestek',
    // pl
    'restauracja',
    'sztućce',
    // pt-BR
    'restaurante',
    'talheres',
    // ru
    'ресторан',
    'столовые приборы',
    // uk
    'ресторан',
    'столові прибори',
    // zh-CN
    '餐厅',
    '餐具',
  ];
}
