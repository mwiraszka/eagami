import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-dice-6',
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
        x="3"
        y="3"
        width="18"
        height="18"
        rx="2" />
      <path d="M8.5 8.5h.01" />
      <path d="M15.5 8.5h.01" />
      <path d="M8.5 12h.01" />
      <path d="M15.5 12h.01" />
      <path d="M8.5 15.5h.01" />
      <path d="M15.5 15.5h.01" />
    </svg>
  `,
})
export class Dice6IconComponent extends IconComponentBase {
  static readonly slug = 'dice-6';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'dice',
    'die',
    'six',
    'random',
    'chance',
    'game',
    // ar
    'نرد',
    // de
    'würfel',
    // el
    'ζάρι',
    // es-ES
    'dado',
    // fr-FR
    'dé',
    // he
    'קובייה',
    // hi
    'पासा',
    // is
    'teningur',
    // nl
    'dobbelsteen',
    // pl
    'kostka',
    // pt-BR
    'dado',
    // ru
    'кубик',
    // uk
    'кубик',
    // zh-CN
    '骰子',
  ];
}
