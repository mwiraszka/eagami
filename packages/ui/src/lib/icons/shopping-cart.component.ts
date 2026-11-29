import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-shopping-cart',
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
        cx="9"
        cy="21"
        r="1" />
      <circle
        cx="20"
        cy="21"
        r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
  `,
})
export class ShoppingCartIconComponent extends IconComponentBase {
  static readonly slug = 'shopping-cart';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'shopping-cart',
    'shopping',
    'cart',
    'store',
    'checkout',
    'buy',
    // ar
    'عربة تسوق',
    'تسوق',
    // de
    'warenkorb',
    'einkaufen',
    // el
    'καλάθι',
    'αγορές',
    // es-ES
    'carrito',
    'compras',
    // fr-FR
    'panier',
    'caddie',
    // he
    'עגלת קניות',
    'קניות',
    // hi
    'शॉपिंग कार्ट',
    'खरीदारी',
    // is
    'innkaupakerra',
    'innkaup',
    // nl
    'winkelwagen',
    'winkelen',
    // pl
    'koszyk',
    'zakupy',
    // pt-BR
    'carrinho',
    'compras',
    // ru
    'корзина',
    'покупки',
    // uk
    'кошик',
    'покупки',
    // zh-CN
    '购物车',
    '购物',
  ];
}
