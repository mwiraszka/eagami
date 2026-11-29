import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-percent',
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
      <line
        x1="19"
        y1="5"
        x2="5"
        y2="19" />
      <circle
        cx="6.5"
        cy="6.5"
        r="2.5" />
      <circle
        cx="17.5"
        cy="17.5"
        r="2.5" />
    </svg>
  `,
})
export class PercentIconComponent extends IconComponentBase {
  static readonly slug = 'percent';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'percent',
    'percentage',
    'discount',
    'sale',
    'math',
    // ar
    'نسبة مئوية',
    'خصم',
    // de
    'prozent',
    'rabatt',
    // el
    'ποσοστό',
    'έκπτωση',
    // es-ES
    'porcentaje',
    'descuento',
    // fr-FR
    'pourcentage',
    // he
    'אחוז',
    'הנחה',
    // hi
    'प्रतिशत',
    'छूट',
    // is
    'prósenta',
    'afsláttur',
    // nl
    'procent',
    'korting',
    // pl
    'procent',
    'zniżka',
    // pt-BR
    'porcentagem',
    'desconto',
    // ru
    'процент',
    'скидка',
    // uk
    'відсоток',
    'знижка',
    // zh-CN
    '百分比',
    '折扣',
  ];
}
