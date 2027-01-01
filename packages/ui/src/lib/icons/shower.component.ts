import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-shower',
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
      <path d="M4 21.5V6.5a4.5 4.5 0 0 1 9 0V7" />
      <path d="M8 12a5 5 0 0 1 10 0z" />
      <path d="M9 15.5v1" />
      <path d="M13 15.5v1" />
      <path d="M17 15.5v1" />
      <path d="M9 20.5v1" />
      <path d="M13 20.5v1" />
      <path d="M17 20.5v1" />
    </svg>
  `,
})
export class ShowerIconComponent extends IconComponentBase {
  static readonly slug = 'shower';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'shower',
    'bathroom',
    'wash',
    'water',
    'amenities',
    // ar
    'دش',
    'حمام',
    // de
    'dusche',
    'badezimmer',
    // el
    'ντους',
    'μπάνιο',
    // es-ES
    'ducha',
    'baño',
    // fr-FR
    'douche',
    'salle de bain',
    // he
    'מקלחת',
    'אמבטיה',
    // hi
    'शॉवर',
    'स्नानघर',
    // is
    'sturta',
    'baðherbergi',
    // nl
    'douche',
    'badkamer',
    // pl
    'prysznic',
    'łazienka',
    // pt-BR
    'chuveiro',
    'banheiro',
    // ru
    'душ',
    'ванная',
    // uk
    'душ',
    'ванна',
    // zh-CN
    '淋浴',
    '浴室',
  ];
}
