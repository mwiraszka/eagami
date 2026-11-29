import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-user-plus',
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
      <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle
        cx="8.5"
        cy="7"
        r="4" />
      <line
        x1="20"
        y1="8"
        x2="20"
        y2="14" />
      <line
        x1="23"
        y1="11"
        x2="17"
        y2="11" />
    </svg>
  `,
})
export class UserPlusIconComponent extends IconComponentBase {
  static readonly slug = 'user-plus';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'user-plus',
    'user',
    'plus',
    'add',
    'new',
    'invite',
    'follow',
    // ar
    'مستخدم',
    'إضافة',
    // de
    'benutzer',
    'hinzufügen',
    // el
    'χρήστης',
    'προσθήκη',
    // es-ES
    'usuario',
    'añadir',
    // fr-FR
    'utilisateur',
    // he
    'משתמש',
    'הוספה',
    // hi
    'उपयोगकर्ता',
    'जोड़ना',
    // is
    'notandi',
    'bæta við',
    // nl
    'gebruiker',
    'toevoegen',
    // pl
    'użytkownik',
    'dodaj',
    // pt-BR
    'usuário',
    'adicionar',
    // ru
    'пользователь',
    'добавление',
    // uk
    'користувач',
    'додавання',
    // zh-CN
    '用户',
    '添加',
  ];
}
