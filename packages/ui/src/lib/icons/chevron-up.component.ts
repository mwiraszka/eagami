import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-chevron-up',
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
      <polyline points="18 15 12 9 6 15" />
    </svg>
  `,
})
export class ChevronUpIconComponent extends IconComponentBase {
  static readonly slug = 'chevron-up';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'chevron-up',
    'chevron',
    'up',
    'arrow',
    'collapse',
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
