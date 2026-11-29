import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-bed',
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
      <path d="M3 6v13" />
      <path d="M3 16h18" />
      <path d="M21 19v-5a3 3 0 0 0-3-3h-6v5" />
      <circle
        cx="7.5"
        cy="11.5"
        r="2" />
    </svg>
  `,
})
export class BedIconComponent extends IconComponentBase {
  static readonly slug = 'bed';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'bed',
    'sleep',
    'hotel',
    'bedroom',
    'rest',
    'accommodation',
    // ar
    'سرير',
    'غرفة نوم',
    // de
    'bett',
    'schlafzimmer',
    // el
    'κρεβάτι',
    'υπνοδωμάτιο',
    // es-ES
    'cama',
    'dormitorio',
    // fr-FR
    'lit',
    'chambre',
    // he
    'מיטה',
    'חדר שינה',
    // hi
    'बिस्तर',
    'शयनकक्ष',
    // is
    'rúm',
    'svefnherbergi',
    // nl
    'bed',
    'slaapkamer',
    // pl
    'łóżko',
    'sypialnia',
    // pt-BR
    'cama',
    'quarto',
    // ru
    'кровать',
    'спальня',
    // uk
    'ліжко',
    'спальня',
    // zh-CN
    '床',
    '卧室',
  ];
}
