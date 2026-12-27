import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-barcode',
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
      <path d="M3 5v14" />
      <path d="M7 5v14" />
      <path d="M10.5 5v14" />
      <path d="M15 5v14" />
      <path d="M18 5v14" />
      <path d="M21 5v14" />
    </svg>
  `,
})
export class BarcodeIconComponent extends IconComponentBase {
  static readonly slug = 'barcode';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'barcode',
    'scan',
    'product',
    'code',
    'inventory',
    // ar
    'رمز شريطي',
    // de
    'barcode',
    'strichcode',
    // el
    'γραμμωτός κώδικας',
    // es-ES
    'código de barras',
    // fr-FR
    'code-barres',
    // he
    'ברקוד',
    // hi
    'बारकोड',
    // is
    'strikamerki',
    // nl
    'streepjescode',
    // pl
    'kod kreskowy',
    // pt-BR
    'código de barras',
    // ru
    'штрихкод',
    // uk
    'штрихкод',
    // zh-CN
    '条形码',
  ];
}
