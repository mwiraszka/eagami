import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-passkey',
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
        cx="9"
        cy="7"
        r="4" />
      <circle
        cx="18"
        cy="12.5"
        r="2.5" />
      <path d="M2 21v-1a6 6 0 0 1 6-6h4" />
      <path d="M18 15v7" />
      <path d="M18 19h2.5" />
    </svg>
  `,
})
export class PasskeyIconComponent extends IconComponentBase {
  static readonly slug = 'passkey';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'passkey',
    'login',
    'key',
    'passwordless',
    'account',
    // ar
    'مفتاح مرور',
    // de
    'passkey',
    'anmeldung',
    // el
    'κλειδί πρόσβασης',
    // es-ES
    'clave de acceso',
    // fr-FR
    'clé d’accès',
    // he
    'מפתח גישה',
    // hi
    'पासकी',
    // is
    'aðgangslykill',
    // nl
    'toegangssleutel',
    // pl
    'klucz dostępu',
    // pt-BR
    'chave de acesso',
    // ru
    'ключ доступа',
    // uk
    'ключ доступу',
    // zh-CN
    '通行密钥',
  ];
}
