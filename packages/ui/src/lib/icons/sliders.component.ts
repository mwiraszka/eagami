import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-sliders',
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
      <line
        x1="4"
        y1="21"
        x2="4"
        y2="14" />
      <line
        x1="4"
        y1="10"
        x2="4"
        y2="3" />
      <line
        x1="12"
        y1="21"
        x2="12"
        y2="12" />
      <line
        x1="12"
        y1="8"
        x2="12"
        y2="3" />
      <line
        x1="20"
        y1="21"
        x2="20"
        y2="16" />
      <line
        x1="20"
        y1="12"
        x2="20"
        y2="3" />
      <line
        x1="1"
        y1="14"
        x2="7"
        y2="14" />
      <line
        x1="9"
        y1="8"
        x2="15"
        y2="8" />
      <line
        x1="17"
        y1="16"
        x2="23"
        y2="16" />
    </svg>
  `,
})
export class SlidersIconComponent extends IconComponentBase {
  static readonly slug = 'sliders';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'sliders',
    'controls',
    'settings',
    'adjust',
    'mixer',
    'equalizer',
    // ar
    'منزلقات',
    'عناصر التحكم',
    // de
    'schieberegler',
    'steuerung',
    // el
    'ρυθμιστικά',
    'έλεγχοι',
    // es-ES
    'controles',
    'ajustes',
    // fr-FR
    'curseurs',
    'réglages',
    // he
    'מחוונים',
    'בקרות',
    // hi
    'स्लाइडर',
    'नियंत्रण',
    // is
    'sleðar',
    'stýringar',
    // nl
    'schuifregelaars',
    'bediening',
    // pl
    'suwaki',
    'regulacja',
    // pt-BR
    'controles deslizantes',
    'controles',
    // ru
    'ползунки',
    'управление',
    // uk
    'повзунки',
    'керування',
    // zh-CN
    '滑块',
    '控制',
  ];
}
