import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-chevrons-down',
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
      <polyline points="7 13 12 18 17 13" />
      <polyline points="7 6 12 11 17 6" />
    </svg>
  `,
})
export class ChevronsDownIconComponent extends IconComponentBase {
  static readonly slug = 'chevrons-down';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'chevrons-down',
    'chevrons',
    'down',
    'arrow',
    'expand',
    'double',
    // ar
    'أسفل',
    // de
    'unten',
    // el
    'κάτω',
    // es-ES
    'abajo',
    // fr-FR
    'bas',
    // he
    'למטה',
    // hi
    'नीचे',
    // is
    'niður',
    // nl
    'omlaag',
    // pl
    'dół',
    // pt-BR
    'baixo',
    // ru
    'вниз',
    // uk
    'вниз',
    // zh-CN
    '向下',
  ];
}
