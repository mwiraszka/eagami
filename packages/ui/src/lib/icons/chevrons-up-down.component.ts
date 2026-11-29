import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-chevrons-up-down',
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
      <path d="m8 9 4-4 4 4" />
      <path d="m8 15 4 4 4-4" />
    </svg>
  `,
})
export class ChevronsUpDownIconComponent extends IconComponentBase {
  static readonly slug = 'chevrons-up-down';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'chevrons-up-down',
    'chevrons',
    'up',
    'down',
    'sort',
    'expand',
    // ar
    'أعلى',
    'أسفل',
    // de
    'oben',
    'unten',
    // el
    'πάνω',
    'κάτω',
    // es-ES
    'arriba',
    'abajo',
    // fr-FR
    'haut',
    'bas',
    // he
    'למעלה',
    'למטה',
    // hi
    'ऊपर',
    'नीचे',
    // is
    'upp',
    'niður',
    // nl
    'omhoog',
    'omlaag',
    // pl
    'góra',
    'dół',
    // pt-BR
    'cima',
    'baixo',
    // ru
    'вверх',
    'вниз',
    // uk
    'вгору',
    'вниз',
    // zh-CN
    '向上',
    '向下',
  ];
}
