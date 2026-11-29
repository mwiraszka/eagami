import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-lamp',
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
      <path d="M8 2h8l3 10H5z" />
      <line
        x1="12"
        y1="12"
        x2="12"
        y2="22" />
      <line
        x1="7"
        y1="22"
        x2="17"
        y2="22" />
    </svg>
  `,
})
export class LampIconComponent extends IconComponentBase {
  static readonly slug = 'lamp';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'lamp',
    'light',
    'bulb',
    'lighting',
    // ar
    'مصباح',
    'ضوء',
    // de
    'lampe',
    'licht',
    // el
    'λάμπα',
    'φως',
    // es-ES
    'lámpara',
    'luz',
    // fr-FR
    'lampe',
    'lumière',
    // he
    'מנורה',
    'אור',
    // hi
    'लैंप',
    'रोशनी',
    // is
    'lampi',
    'ljós',
    // nl
    'lamp',
    'licht',
    // pl
    'lampa',
    'światło',
    // pt-BR
    'lâmpada',
    'luz',
    // ru
    'лампа',
    'свет',
    // uk
    'лампа',
    'світло',
    // zh-CN
    '台灯',
    '光',
  ];
}
