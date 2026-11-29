import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-cloud-snow',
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
      <path d="M20 17.58A5 5 0 0 0 18 8h-1.26A8 8 0 1 0 4 16.25" />
      <line
        x1="8"
        y1="16"
        x2="8.01"
        y2="16" />
      <line
        x1="8"
        y1="20"
        x2="8.01"
        y2="20" />
      <line
        x1="12"
        y1="18"
        x2="12.01"
        y2="18" />
      <line
        x1="12"
        y1="22"
        x2="12.01"
        y2="22" />
      <line
        x1="16"
        y1="16"
        x2="16.01"
        y2="16" />
      <line
        x1="16"
        y1="20"
        x2="16.01"
        y2="20" />
    </svg>
  `,
})
export class CloudSnowIconComponent extends IconComponentBase {
  static readonly slug = 'cloud-snow';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'cloud-snow',
    'cloud',
    'snow',
    'weather',
    'winter',
    'blizzard',
    // ar
    'ثلج',
    'شتاء',
    // de
    'schnee',
    'winter',
    // el
    'χιόνι',
    'χειμώνας',
    // es-ES
    'nieve',
    'invierno',
    // fr-FR
    'neige',
    'hiver',
    // he
    'שלג',
    'חורף',
    // hi
    'बर्फ़',
    'सर्दी',
    // is
    'snjór',
    'vetur',
    // nl
    'sneeuw',
    'winter',
    // pl
    'śnieg',
    'zima',
    // pt-BR
    'neve',
    'inverno',
    // ru
    'снег',
    'зима',
    // uk
    'сніг',
    'зима',
    // zh-CN
    '雪',
    '冬天',
  ];
}
