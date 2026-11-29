import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-phone-incoming',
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
      <polyline points="16 2 16 8 22 8" />
      <line
        x1="23"
        y1="1"
        x2="16"
        y2="8" />
      <path
        d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  `,
})
export class PhoneIncomingIconComponent extends IconComponentBase {
  static readonly slug = 'phone-incoming';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'phone-incoming',
    'phone',
    'incoming',
    'call',
    'inbound',
    'received',
    // ar
    'هاتف',
    'واردة',
    // de
    'telefon',
    'eingehend',
    // el
    'τηλέφωνο',
    'εισερχόμενη',
    // es-ES
    'teléfono',
    'entrante',
    // fr-FR
    'téléphone',
    'entrant',
    // he
    'טלפון',
    'נכנסת',
    // hi
    'फ़ोन',
    'आने वाली',
    // is
    'sími',
    'móttekið',
    // nl
    'telefoon',
    'inkomend',
    // pl
    'telefon',
    'przychodzące',
    // pt-BR
    'telefone',
    'recebida',
    // ru
    'телефон',
    'входящий',
    // uk
    'телефон',
    'вхідний',
    // zh-CN
    '电话',
    '来电',
  ];
}
