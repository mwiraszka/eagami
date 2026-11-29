import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-user-circle',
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
        cy="12"
        r="10" />
      <circle
        cx="12"
        cy="9.5"
        r="3" />
      <path d="M6.8 18.5a5.6 5.6 0 0 1 10.4 0" />
    </svg>
  `,
})
export class UserCircleIconComponent extends IconComponentBase {
  static readonly slug = 'user-circle';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'user-circle',
    'user',
    'account',
    'profile',
    'avatar',
    'person',
    // ar
    'مستخدم',
    'حساب',
    // de
    'benutzer',
    'konto',
    // el
    'χρήστης',
    'λογαριασμός',
    // es-ES
    'usuario',
    'cuenta',
    // fr-FR
    'utilisateur',
    'compte',
    // he
    'משתמש',
    'חשבון',
    // hi
    'उपयोगकर्ता',
    'खाता',
    // is
    'notandi',
    'aðgangur',
    // nl
    'gebruiker',
    'account',
    // pl
    'użytkownik',
    'konto',
    // pt-BR
    'usuário',
    'conta',
    // ru
    'пользователь',
    'аккаунт',
    // uk
    'користувач',
    'обліковий запис',
    // zh-CN
    '用户',
    '账户',
  ];
}
