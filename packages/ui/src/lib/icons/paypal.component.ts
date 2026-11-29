import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-paypal',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      width="100%"
      height="100%">
      <path
        d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944 1.186A.641.641 0 0 1 5.577.643h7.46c2.57 0 4.578.543 5.69 1.81 1.01 1.15 1.34 2.825.985 5.118-.027.17-.062.34-.103.518-.69 3.564-3.084 4.788-6.149 4.788H11.93c-.376 0-.696.273-.755.643l-.83 5.25-.302 1.909a.426.426 0 0 1-.42.358H7.076v-1.43Z"
        fill="#003087" />
      <path
        d="M19.612 7.572c-.027.17-.062.34-.103.518-.69 3.564-3.084 4.788-6.149 4.788H11.93c-.376 0-.696.273-.755.643L9.96 21.337l-.302 1.91a.426.426 0 0 0 .42.494h4.158a.561.561 0 0 0 .555-.473l.023-.119.783-4.954.05-.273a.561.561 0 0 1 .555-.473h.349c2.687 0 4.79-1.07 5.405-4.198.257-1.31.123-2.402-.55-3.171a2.628 2.628 0 0 0-.794-.508Z"
        fill="#0070BA" />
      <path
        d="M18.83 7.265a5.485 5.485 0 0 0-.677-.15 8.605 8.605 0 0 0-1.367-.1H10.94a.561.561 0 0 0-.555.474L9.1 15.665l-.038.235a.642.642 0 0 1 .633-.543h1.745c3.065 0 5.46-1.224 6.149-4.788.04-.178.075-.348.103-.518.146-.96.07-1.617-.862-2.286Z"
        fill="#001C64" />
    </svg>
  `,
})
export class PaypalIconComponent extends IconComponentBase {
  static readonly slug = 'paypal';
  static readonly category: IconCategory = 'eagami';
  static readonly isBrand = true;
  static readonly tags: ReadonlyArray<string> = [
    // en
    'paypal',
    'payment',
    'money',
    'checkout',
    // ar
    'دفع',
    'مال',
    // de
    'zahlung',
    'geld',
    // el
    'πληρωμή',
    'χρήματα',
    // es-ES
    'pago',
    'dinero',
    // fr-FR
    'paiement',
    'argent',
    // he
    'תשלום',
    'כסף',
    // hi
    'भुगतान',
    'पैसा',
    // is
    'greiðsla',
    'peningar',
    // nl
    'betaling',
    'geld',
    // pl
    'płatność',
    'pieniądze',
    // pt-BR
    'pagamento',
    'dinheiro',
    // ru
    'оплата',
    'деньги',
    // uk
    'оплата',
    'гроші',
    // zh-CN
    '支付',
    '钱',
  ];
}
