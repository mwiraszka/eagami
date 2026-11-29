import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-rectangle-horizontal',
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
      <rect
        x="2"
        y="5"
        width="20"
        height="14"
        rx="2" />
    </svg>
  `,
})
export class RectangleHorizontalIconComponent extends IconComponentBase {
  static readonly slug = 'rectangle-horizontal';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'rectangle-horizontal',
    'rectangle',
    'horizontal',
    'landscape',
    'shape',
    // ar
    'أفقي',
    'مستطيل',
    // de
    'horizontal',
    'rechteck',
    // el
    'οριζόντιο',
    'ορθογώνιο',
    // es-ES
    'horizontal',
    'apaisado',
    // fr-FR
    'paysage',
    // he
    'אופקי',
    'מלבן',
    // hi
    'क्षैतिज',
    'आयत',
    // is
    'lárétt',
    'rétthyrningur',
    // nl
    'horizontaal',
    'rechthoek',
    // pl
    'prostokąt',
    'poziomy',
    // pt-BR
    'horizontal',
    'retângulo',
    // ru
    'горизонтальный',
    'прямоугольник',
    // uk
    'горизонтальний',
    'прямокутник',
    // zh-CN
    '横向',
    '矩形',
  ];
}
