import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-carrot',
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
      <path d="M2.5 21.5 7.6 9.9a4.6 4.6 0 0 1 6.5 6.5z" />
      <path d="M14.2 9.8 20.5 3.5" />
      <path d="M14.2 9.8c-.7-2-.6-4.2.3-6.3" />
      <path d="M14.2 9.8c2 .7 4.2.6 6.3-.3" />
      <path d="m8.3 13 1.6 1.6" />
    </svg>
  `,
})
export class CarrotIconComponent extends IconComponentBase {
  static readonly slug = 'carrot';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'carrot',
    'vegetable',
    'food',
    'vegan',
    'vegetarian',
    'healthy',
    // ar
    'جزرة',
    'خضار',
    // de
    'karotte',
    'gemüse',
    // el
    'καρότο',
    'λαχανικό',
    // es-ES
    'zanahoria',
    'verdura',
    // fr-FR
    'carotte',
    'légume',
    // he
    'גזר',
    'ירק',
    // hi
    'गाजर',
    'सब्ज़ी',
    // is
    'gulrót',
    'grænmeti',
    // nl
    'wortel',
    'groente',
    // pl
    'marchewka',
    'warzywo',
    // pt-BR
    'cenoura',
    'legume',
    // ru
    'морковь',
    'овощ',
    // uk
    'морква',
    'овоч',
    // zh-CN
    '胡萝卜',
    '蔬菜',
  ];
}
