import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-box',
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
        d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
      <line
        x1="12"
        y1="22.08"
        x2="12"
        y2="12" />
    </svg>
  `,
})
export class BoxIconComponent extends IconComponentBase {
  static readonly slug = 'box';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'box',
    'package',
    'parcel',
    'cube',
    'container',
    // ar
    'صندوق',
    'طرد',
    // de
    'kiste',
    'paket',
    // el
    'κουτί',
    'πακέτο',
    // es-ES
    'caja',
    'paquete',
    // fr-FR
    'boîte',
    'colis',
    // he
    'קופסה',
    'חבילה',
    // hi
    'डिब्बा',
    'पैकेज',
    // is
    'kassi',
    'pakki',
    // nl
    'doos',
    'pakket',
    // pl
    'pudełko',
    'paczka',
    // pt-BR
    'caixa',
    'pacote',
    // ru
    'коробка',
    'посылка',
    // uk
    'коробка',
    'посилка',
    // zh-CN
    '盒子',
    '包裹',
  ];
}
