import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-chevrons-right',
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
      <polyline points="13 17 18 12 13 7" />
      <polyline points="6 17 11 12 6 7" />
    </svg>
  `,
})
export class ChevronsRightIconComponent extends IconComponentBase {
  static readonly slug = 'chevrons-right';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'chevrons-right',
    'chevrons',
    'right',
    'arrow',
    'forward',
    'next',
    'double',
    // ar
    'يمين',
    // de
    'rechts',
    // el
    'δεξιά',
    // es-ES
    'derecha',
    // fr-FR
    'droite',
    // he
    'ימינה',
    // hi
    'दाएँ',
    // is
    'hægri',
    // nl
    'rechts',
    // pl
    'prawo',
    // pt-BR
    'direita',
    // ru
    'вправо',
    // uk
    'праворуч',
    // zh-CN
    '向右',
  ];
}
