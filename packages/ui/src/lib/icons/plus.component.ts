import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-plus',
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
        x1="12"
        y1="5"
        x2="12"
        y2="19" />
      <line
        x1="5"
        y1="12"
        x2="19"
        y2="12" />
    </svg>
  `,
})
export class PlusIconComponent extends IconComponentBase {
  static readonly slug = 'plus';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'plus',
    'add',
    'new',
    'create',
    'positive',
    // ar
    'زائد',
    'إضافة',
    // de
    'plus',
    'hinzufügen',
    // el
    'συν',
    'προσθήκη',
    // es-ES
    'añadir',
    'agregar',
    // fr-FR
    'ajouter',
    // he
    'פלוס',
    'הוספה',
    // hi
    'धन',
    'जोड़ना',
    // is
    'plús',
    'bæta við',
    // nl
    'plus',
    'toevoegen',
    // pl
    'dodaj',
    'plus',
    // pt-BR
    'mais',
    'adicionar',
    // ru
    'плюс',
    'добавление',
    // uk
    'плюс',
    'додавання',
    // zh-CN
    '加号',
    '添加',
  ];
}
