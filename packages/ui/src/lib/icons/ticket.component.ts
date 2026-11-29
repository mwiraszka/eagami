import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-ticket',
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
        d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2z" />
      <path d="M15 5v2" />
      <path d="M15 11v2" />
      <path d="M15 17v2" />
    </svg>
  `,
})
export class TicketIconComponent extends IconComponentBase {
  static readonly slug = 'ticket';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'ticket',
    'event',
    'admission',
    'pass',
    'coupon',
    'support',
    // ar
    'تذكرة',
    'دخول',
    // de
    'ticket',
    'eintritt',
    // el
    'εισιτήριο',
    'είσοδος',
    // es-ES
    'entrada',
    'boleto',
    // fr-FR
    'billet',
    'entrée',
    // he
    'כרטיס',
    'כניסה',
    // hi
    'टिकट',
    'प्रवेश',
    // is
    'miði',
    'aðgangur',
    // nl
    'ticket',
    'toegang',
    // pl
    'bilet',
    'wstęp',
    // pt-BR
    'ingresso',
    'entrada',
    // ru
    'билет',
    'вход',
    // uk
    'квиток',
    'вхід',
    // zh-CN
    '门票',
    '入场',
  ];
}
