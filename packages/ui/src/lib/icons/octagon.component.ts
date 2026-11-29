import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-octagon',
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
      <polygon
        points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2" />
    </svg>
  `,
})
export class OctagonIconComponent extends IconComponentBase {
  static readonly slug = 'octagon';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'octagon',
    'shape',
    'stop',
    'sign',
    'eight',
    // ar
    'مثمن',
    'شكل',
    // de
    'achteck',
    'form',
    // el
    'οκτάγωνο',
    'σχήμα',
    // es-ES
    'octágono',
    // fr-FR
    'octogone',
    // he
    'מתומן',
    'צורה',
    // hi
    'अष्टभुज',
    'आकार',
    // is
    'átthyrningur',
    'form',
    // nl
    'achthoek',
    'vorm',
    // pl
    'ośmiokąt',
    'kształt',
    // pt-BR
    'octógono',
    'forma',
    // ru
    'восьмиугольник',
    'фигура',
    // uk
    'восьмикутник',
    'фігура',
    // zh-CN
    '八边形',
    '形状',
  ];
}
