import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-chevrons-up',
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
      <polyline points="17 11 12 6 7 11" />
      <polyline points="17 18 12 13 7 18" />
    </svg>
  `,
})
export class ChevronsUpIconComponent extends IconComponentBase {
  static readonly slug = 'chevrons-up';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'chevrons-up',
    'chevrons',
    'up',
    'arrow',
    'collapse',
    'double',
    // ar
    'أعلى',
    // de
    'oben',
    // el
    'πάνω',
    // es-ES
    'arriba',
    // fr-FR
    'haut',
    // he
    'למעלה',
    // hi
    'ऊपर',
    // is
    'upp',
    // nl
    'omhoog',
    // pl
    'góra',
    // pt-BR
    'cima',
    // ru
    'вверх',
    // uk
    'вгору',
    // zh-CN
    '向上',
  ];
}
