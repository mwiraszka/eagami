import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-watch',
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
        r="7" />
      <polyline points="12 9 12 12 13.5 13.5" />
      <path
        d="M16.51 17.35l-.35 3.83a2 2 0 0 1-2 1.82H9.83a2 2 0 0 1-2-1.82l-.35-3.83m.01-10.7l.35-3.83A2 2 0 0 1 9.83 1h4.35a2 2 0 0 1 2 1.82l.35 3.83" />
    </svg>
  `,
})
export class WatchIconComponent extends IconComponentBase {
  static readonly slug = 'watch';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'watch',
    'time',
    'clock',
    'wristwatch',
    'smartwatch',
    // ar
    'ساعة يد',
    'وقت',
    // de
    'uhr',
    'zeit',
    // el
    'ρολόι',
    'ώρα',
    // es-ES
    'reloj',
    // fr-FR
    'montre',
    // he
    'שעון',
    'זמן',
    // hi
    'घड़ी',
    'समय',
    // is
    'úr',
    'tími',
    // nl
    'horloge',
    'tijd',
    // pl
    'zegarek',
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
    '手表',
    '时间',
  ];
}
