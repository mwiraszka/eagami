import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-basket',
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
      <path d="M3 10h18l-2 10H5z" />
      <path d="M7.5 10a4.5 4.5 0 0 1 9 0" />
      <path d="M8.5 13.5v3" />
      <path d="M12 13.5v3" />
      <path d="M15.5 13.5v3" />
    </svg>
  `,
})
export class BasketIconComponent extends IconComponentBase {
  static readonly slug = 'basket';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'basket',
    'shopping',
    'cart',
    'groceries',
    'store',
    'checkout',
    // ar
    'سلة',
    'تسوق',
    // de
    'korb',
    'einkaufen',
    // el
    'καλάθι',
    'αγορές',
    // es-ES
    'cesta',
    'compra',
    // fr-FR
    'panier',
    'courses',
    // he
    'סל',
    'קניות',
    // hi
    'टोकरी',
    'खरीदारी',
    // is
    'karfa',
    'innkaup',
    // nl
    'mand',
    'boodschappen',
    // pl
    'koszyk',
    'zakupy',
    // pt-BR
    'cesta',
    'compras',
    // ru
    'корзина',
    'покупки',
    // uk
    'кошик',
    'покупки',
    // zh-CN
    '篮子',
    '购物',
  ];
}
