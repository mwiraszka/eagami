import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-mail',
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
        d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22 6 12 13 2 6" />
    </svg>
  `,
})
export class MailIconComponent extends IconComponentBase {
  static readonly slug = 'mail';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'mail',
    'email',
    'message',
    'envelope',
    'letter',
    // ar
    'بريد',
    'ظرف',
    // de
    'post',
    'umschlag',
    // el
    'αλληλογραφία',
    'φάκελος',
    // es-ES
    'correo',
    'mensaje',
    // fr-FR
    'courrier',
    'enveloppe',
    // he
    'דואר',
    'מעטפה',
    // hi
    'मेल',
    'लिफ़ाफ़ा',
    // is
    'póstur',
    'umslag',
    // nl
    'post',
    'envelop',
    // pl
    'poczta',
    'wiadomość',
    // pt-BR
    'correio',
    'envelope',
    // ru
    'почта',
    'конверт',
    // uk
    'пошта',
    'конверт',
    // zh-CN
    '邮件',
    '信封',
  ];
}
