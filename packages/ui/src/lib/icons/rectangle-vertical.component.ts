import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-rectangle-vertical',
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
        x="5"
        y="2"
        width="14"
        height="20"
        rx="2" />
    </svg>
  `,
})
export class RectangleVerticalIconComponent extends IconComponentBase {
  static readonly slug = 'rectangle-vertical';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'rectangle-vertical',
    'rectangle',
    'vertical',
    'portrait',
    'shape',
    // ar
    'عمودي',
    'مستطيل',
    // de
    'vertikal',
    'rechteck',
    // el
    'κατακόρυφο',
    'ορθογώνιο',
    // es-ES
    'vertical',
    'retrato',
    // fr-FR
    'portrait',
    // he
    'אנכי',
    'מלבן',
    // hi
    'लंबवत',
    'आयत',
    // is
    'lóðrétt',
    'rétthyrningur',
    // nl
    'verticaal',
    'rechthoek',
    // pl
    'prostokąt',
    'pionowy',
    // pt-BR
    'vertical',
    'retângulo',
    // ru
    'вертикальный',
    'прямоугольник',
    // uk
    'вертикальний',
    'прямокутник',
    // zh-CN
    '纵向',
    '矩形',
  ];
}
