import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-anchor',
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
        cy="5"
        r="3" />
      <line
        x1="12"
        y1="22"
        x2="12"
        y2="8" />
      <path d="M5 12H2a10 10 0 0 0 20 0h-3" />
    </svg>
  `,
})
export class AnchorIconComponent extends IconComponentBase {
  static readonly slug = 'anchor';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'anchor',
    'ship',
    'boat',
    'marine',
    // ar
    'مرساة',
    'سفينة',
    // de
    'anker',
    'schiff',
    // el
    'άγκυρα',
    'πλοίο',
    // es-ES
    'ancla',
    'barco',
    // fr-FR
    'ancre',
    'bateau',
    // he
    'עוגן',
    'ספינה',
    // hi
    'लंगर',
    'जहाज़',
    // is
    'akkeri',
    'skip',
    // nl
    'anker',
    'schip',
    // pl
    'kotwica',
    'statek',
    // pt-BR
    'âncora',
    'navio',
    // ru
    'якорь',
    'корабль',
    // uk
    'якір',
    'корабель',
    // zh-CN
    '锚',
    '船',
  ];
}
