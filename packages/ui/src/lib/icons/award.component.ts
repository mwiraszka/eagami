import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-award',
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
      <circle
        cx="12"
        cy="8"
        r="7" />
      <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
    </svg>
  `,
})
export class AwardIconComponent extends IconComponentBase {
  static readonly slug = 'award';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'award',
    'medal',
    'prize',
    'trophy',
    'achievement',
    'badge',
    // ar
    'جائزة',
    'ميدالية',
    // de
    'auszeichnung',
    'medaille',
    // el
    'βραβείο',
    'μετάλλιο',
    // es-ES
    'premio',
    'medalla',
    // fr-FR
    'récompense',
    'médaille',
    // he
    'פרס',
    'מדליה',
    // hi
    'पुरस्कार',
    'पदक',
    // is
    'verðlaun',
    'medalía',
    // nl
    'prijs',
    'medaille',
    // pl
    'nagroda',
    'medal',
    // pt-BR
    'prêmio',
    'medalha',
    // ru
    'награда',
    'медаль',
    // uk
    'нагорода',
    'медаль',
    // zh-CN
    '奖项',
    '奖牌',
  ];
}
