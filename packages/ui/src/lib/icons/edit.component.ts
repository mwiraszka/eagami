import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-edit',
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
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
    </svg>
  `,
})
export class EditIconComponent extends IconComponentBase {
  static readonly slug = 'edit';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'edit',
    'pencil',
    'modify',
    'change',
    'write',
    // ar
    'تعديل',
    'تغيير',
    // de
    'bearbeiten',
    'ändern',
    // el
    'επεξεργασία',
    'τροποποίηση',
    // es-ES
    'editar',
    'modificar',
    // fr-FR
    'éditer',
    'modifier',
    // he
    'עריכה',
    'שינוי',
    // hi
    'संपादित करें',
    'बदलें',
    // is
    'breyta',
    'lagfæra',
    // nl
    'bewerken',
    'wijzigen',
    // pl
    'edytuj',
    'zmień',
    // pt-BR
    'editar',
    'modificar',
    // ru
    'редактировать',
    'изменить',
    // uk
    'редагувати',
    'змінити',
    // zh-CN
    '编辑',
    '修改',
  ];
}
