import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-clock',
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
        cx="12"
        cy="12"
        r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  `,
})
export class ClockIconComponent extends IconComponentBase {
  static readonly slug = 'clock';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'clock',
    'time',
    'watch',
    'hour',
    // ar
    'ساعة',
    'وقت',
    // de
    'uhr',
    'zeit',
    // el
    'ρολόι',
    'ώρα',
    // es-ES
    'reloj',
    'tiempo',
    // fr-FR
    'horloge',
    'temps',
    // he
    'שעון',
    'זמן',
    // hi
    'घड़ी',
    'समय',
    // is
    'klukka',
    'tími',
    // nl
    'klok',
    'tijd',
    // pl
    'zegar',
    'czas',
    // pt-BR
    'relógio',
    'tempo',
    // ru
    'часы',
    'время',
    // uk
    'годинник',
    'час',
    // zh-CN
    '时钟',
    '时间',
  ];
}
