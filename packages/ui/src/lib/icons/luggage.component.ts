import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-luggage',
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
        x="5"
        y="7"
        width="14"
        height="13"
        rx="2" />
      <path d="M9 7V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3" />
      <path d="M9.5 11v5" />
      <path d="M14.5 11v5" />
      <path d="M8 20v2" />
      <path d="M16 20v2" />
    </svg>
  `,
})
export class LuggageIconComponent extends IconComponentBase {
  static readonly slug = 'luggage';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'luggage',
    'suitcase',
    'baggage',
    'travel',
    'trip',
    // ar
    'أمتعة',
    // de
    'koffer',
    'gepäck',
    // el
    'αποσκευές',
    // es-ES
    'equipaje',
    'maleta',
    // fr-FR
    'bagages',
    'valise',
    // he
    'מזוודה',
    // hi
    'सामान',
    // is
    'farangur',
    // nl
    'bagage',
    'koffer',
    // pl
    'bagaż',
    'walizka',
    // pt-BR
    'bagagem',
    'mala',
    // ru
    'багаж',
    'чемодан',
    // uk
    'багаж',
    'валіза',
    // zh-CN
    '行李',
  ];
}
