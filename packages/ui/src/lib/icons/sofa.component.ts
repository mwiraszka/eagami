import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-sofa',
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
      <path d="M5 11V7.5A2.5 2.5 0 0 1 7.5 5h9A2.5 2.5 0 0 1 19 7.5V11" />
      <path
        d="M2 13a2 2 0 0 1 4 0v2h12v-2a2 2 0 0 1 4 0v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z" />
      <path d="M5 19v2" />
      <path d="M19 19v2" />
      <path d="M12 5v10" />
    </svg>
  `,
})
export class SofaIconComponent extends IconComponentBase {
  static readonly slug = 'sofa';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'sofa',
    'couch',
    'furniture',
    'living room',
    'lounge',
    // ar
    'أريكة',
    'أثاث',
    // de
    'sofa',
    'möbel',
    // el
    'καναπές',
    'έπιπλα',
    // es-ES
    'sofá',
    'muebles',
    // fr-FR
    'canapé',
    'meubles',
    // he
    'ספה',
    'רהיטים',
    // hi
    'सोफ़ा',
    'फ़र्नीचर',
    // is
    'sófi',
    'húsgögn',
    // nl
    'bank',
    'meubels',
    // pl
    'kanapa',
    'meble',
    // pt-BR
    'sofá',
    'móveis',
    // ru
    'диван',
    'мебель',
    // uk
    'диван',
    'меблі',
    // zh-CN
    '沙发',
    '家具',
  ];
}
