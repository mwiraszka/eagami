import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-target',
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
      <circle
        cx="12"
        cy="12"
        r="6" />
      <circle
        cx="12"
        cy="12"
        r="2" />
    </svg>
  `,
})
export class TargetIconComponent extends IconComponentBase {
  static readonly slug = 'target';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'target',
    'aim',
    'goal',
    'focus',
    'bullseye',
    // ar
    'هدف',
    'غاية',
    // de
    'ziel',
    'zweck',
    // el
    'στόχος',
    'σκοπός',
    // es-ES
    'objetivo',
    'diana',
    // fr-FR
    'cible',
    'objectif',
    // he
    'מטרה',
    'יעד',
    // hi
    'लक्ष्य',
    'उद्देश्य',
    // is
    'markmið',
    'skotmark',
    // nl
    'doel',
    'doelwit',
    // pl
    'cel',
    'tarcza',
    // pt-BR
    'alvo',
    'objetivo',
    // ru
    'цель',
    'задача',
    // uk
    'ціль',
    'мета',
    // zh-CN
    '目标',
    '目的',
  ];
}
