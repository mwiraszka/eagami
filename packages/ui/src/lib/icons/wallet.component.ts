import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-wallet',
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
      <path d="M18 7V5a2 2 0 0 0-2-2H5.5a2 2 0 0 0 0 4H19a2 2 0 0 1 2 2v3" />
      <path d="M21 12h-3a2 2 0 0 0 0 4h3" />
      <path d="M3.5 5v13a3 3 0 0 0 3 3H19a2 2 0 0 0 2-2v-3" />
    </svg>
  `,
})
export class WalletIconComponent extends IconComponentBase {
  static readonly slug = 'wallet';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'wallet',
    'money',
    'payment',
    'cash',
    'finance',
    // ar
    'محفظة',
    // de
    'geldbörse',
    // el
    'πορτοφόλι',
    // es-ES
    'cartera',
    // fr-FR
    'portefeuille',
    // he
    'ארנק',
    // hi
    'बटुआ',
    // is
    'veski',
    // nl
    'portemonnee',
    // pl
    'portfel',
    // pt-BR
    'carteira',
    // ru
    'кошелек',
    // uk
    'гаманець',
    // zh-CN
    '钱包',
  ];
}
