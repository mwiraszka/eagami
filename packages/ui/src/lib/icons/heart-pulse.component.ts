import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-heart-pulse',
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
        d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      <path d="M7 12h2.5l1.5-2.5 2.5 5L15 12h2" />
    </svg>
  `,
})
export class HeartPulseIconComponent extends IconComponentBase {
  static readonly slug = 'heart-pulse';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'heart-pulse',
    'health',
    'heartbeat',
    'pulse',
    'medical',
    'vital signs',
    // ar
    'صحة',
    'نبض',
    // de
    'gesundheit',
    'puls',
    // el
    'υγεία',
    'παλμός',
    // es-ES
    'salud',
    'pulso',
    // fr-FR
    'santé',
    'pouls',
    // he
    'בריאות',
    'דופק',
    // hi
    'स्वास्थ्य',
    'नब्ज़',
    // is
    'heilsa',
    'púls',
    // nl
    'gezondheid',
    'hartslag',
    // pl
    'zdrowie',
    'puls',
    // pt-BR
    'saúde',
    'pulso',
    // ru
    'здоровье',
    'пульс',
    // uk
    "здоров'я",
    'пульс',
    // zh-CN
    '健康',
    '脉搏',
  ];
}
