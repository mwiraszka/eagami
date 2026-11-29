import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-users',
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
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle
        cx="9"
        cy="7"
        r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  `,
})
export class UsersIconComponent extends IconComponentBase {
  static readonly slug = 'users';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'users',
    'people',
    'group',
    'team',
    'community',
    // ar
    'مستخدمون',
    'أشخاص',
    'فريق',
    // de
    'benutzer',
    'personen',
    'team',
    // el
    'χρήστες',
    'άτομα',
    'ομάδα',
    // es-ES
    'usuarios',
    'personas',
    'grupo',
    // fr-FR
    'utilisateurs',
    'personnes',
    // he
    'משתמשים',
    'אנשים',
    'צוות',
    // hi
    'उपयोगकर्ता',
    'लोग',
    'टीम',
    // is
    'notendur',
    'fólk',
    'teymi',
    // nl
    'gebruikers',
    'mensen',
    'team',
    // pl
    'użytkownicy',
    'grupa',
    // pt-BR
    'usuários',
    'pessoas',
    'equipe',
    // ru
    'пользователи',
    'люди',
    'команда',
    // uk
    'користувачі',
    'люди',
    'команда',
    // zh-CN
    '用户',
    '人员',
    '团队',
  ];
}
