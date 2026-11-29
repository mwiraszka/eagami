import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-triangle',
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
        d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
    </svg>
  `,
})
export class TriangleIconComponent extends IconComponentBase {
  static readonly slug = 'triangle';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'triangle',
    'shape',
    'arrow',
    'play',
    'three',
    // ar
    'مثلث',
    'شكل',
    // de
    'dreieck',
    'form',
    // el
    'τρίγωνο',
    'σχήμα',
    // es-ES
    'triángulo',
    // fr-FR
    'triangle',
    // he
    'משולש',
    'צורה',
    // hi
    'त्रिभुज',
    'आकार',
    // is
    'þríhyrningur',
    'form',
    // nl
    'driehoek',
    'vorm',
    // pl
    'trójkąt',
    'kształt',
    // pt-BR
    'triângulo',
    'forma',
    // ru
    'треугольник',
    'фигура',
    // uk
    'трикутник',
    'фігура',
    // zh-CN
    '三角形',
    '形状',
  ];
}
