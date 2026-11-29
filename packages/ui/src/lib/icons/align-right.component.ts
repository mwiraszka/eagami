import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-align-right',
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
        x1="21"
        y1="10"
        x2="7"
        y2="10" />
      <line
        x1="21"
        y1="6"
        x2="3"
        y2="6" />
      <line
        x1="21"
        y1="14"
        x2="3"
        y2="14" />
      <line
        x1="21"
        y1="18"
        x2="7"
        y2="18" />
    </svg>
  `,
})
export class AlignRightIconComponent extends IconComponentBase {
  static readonly slug = 'align-right';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'align-right',
    'align',
    'right',
    'text',
    'format',
    'paragraph',
    // ar
    'يمين',
    'محاذاة',
    // de
    'rechts',
    'ausrichtung',
    // el
    'δεξιά',
    'στοίχιση',
    // es-ES
    'derecha',
    // fr-FR
    'droite',
    // he
    'ימין',
    'יישור',
    // hi
    'दाएँ',
    'संरेखण',
    // is
    'hægri',
    'jöfnun',
    // nl
    'rechts',
    'uitlijnen',
    // pl
    'prawo',
    'wyrównaj',
    // pt-BR
    'direita',
    'alinhar',
    // ru
    'справа',
    'выравнивание',
    // uk
    'праворуч',
    'вирівнювання',
    // zh-CN
    '右',
    '对齐',
  ];
}
