import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-id-card',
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
      <rect
        x="2"
        y="5"
        width="20"
        height="14"
        rx="2" />
      <rect
        x="5.5"
        y="8.5"
        width="5"
        height="7"
        rx="1" />
      <path d="M14 8.5h4.5" />
      <path d="M14 12h4.5" />
      <path d="M14 15.5h2.5" />
    </svg>
  `,
})
export class IdCardIconComponent extends IconComponentBase {
  static readonly slug = 'id-card';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'id-card',
    'identity',
    'identification',
    'badge',
    'license',
    'profile',
    // ar
    'هوية',
    'بطاقة',
    // de
    'ausweis',
    'karte',
    // el
    'ταυτότητα',
    'κάρτα',
    // es-ES
    'documento de identidad',
    'identificación',
    // fr-FR
    'carte d’identité',
    'identité',
    // he
    'תעודת זהות',
    'כרטיס',
    // hi
    'पहचान पत्र',
    'कार्ड',
    // is
    'skilríki',
    'kort',
    // nl
    'identiteitskaart',
    'kaart',
    // pl
    'dowód osobisty',
    'tożsamość',
    // pt-BR
    'identidade',
    'cartão',
    // ru
    'удостоверение',
    'карта',
    // uk
    'посвідчення',
    'картка',
    // zh-CN
    '身份证',
    '卡片',
  ];
}
