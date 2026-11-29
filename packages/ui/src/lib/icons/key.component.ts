import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-key',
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
      <path
        d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4" />
    </svg>
  `,
})
export class KeyIconComponent extends IconComponentBase {
  static readonly slug = 'key';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'key',
    'lock',
    'password',
    'security',
    'access',
    // ar
    'مفتاح',
    'كلمة مرور',
    // de
    'schlüssel',
    'passwort',
    // el
    'κλειδί',
    'κωδικός',
    // es-ES
    'llave',
    'clave',
    // fr-FR
    'clé',
    'mot de passe',
    // he
    'מפתח',
    'סיסמה',
    // hi
    'चाबी',
    'पासवर्ड',
    // is
    'lykill',
    'lykilorð',
    // nl
    'sleutel',
    'wachtwoord',
    // pl
    'klucz',
    'hasło',
    // pt-BR
    'chave',
    'senha',
    // ru
    'ключ',
    'пароль',
    // uk
    'ключ',
    'пароль',
    // zh-CN
    '钥匙',
    '密码',
  ];
}
