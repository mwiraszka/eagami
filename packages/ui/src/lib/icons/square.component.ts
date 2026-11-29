import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-square',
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
        x="3"
        y="3"
        width="18"
        height="18"
        rx="2"
        ry="2" />
    </svg>
  `,
})
export class SquareIconComponent extends IconComponentBase {
  static readonly slug = 'square';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'square',
    'shape',
    'box',
    'rectangle',
    // ar
    'مربع',
    'شكل',
    // de
    'quadrat',
    'form',
    // el
    'τετράγωνο',
    'σχήμα',
    // es-ES
    'cuadrado',
    // fr-FR
    'carré',
    // he
    'ריבוע',
    'צורה',
    // hi
    'वर्ग',
    'आकार',
    // is
    'ferningur',
    'form',
    // nl
    'vierkant',
    'vorm',
    // pl
    'kwadrat',
    'kształt',
    // pt-BR
    'quadrado',
    'forma',
    // ru
    'квадрат',
    'фигура',
    // uk
    'квадрат',
    'фігура',
    // zh-CN
    '正方形',
    '形状',
  ];
}
