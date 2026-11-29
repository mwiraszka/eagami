import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-arrow-down',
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
        x1="12"
        y1="5"
        x2="12"
        y2="19" />
      <polyline points="19 12 12 19 5 12" />
    </svg>
  `,
})
export class ArrowDownIconComponent extends IconComponentBase {
  static readonly slug = 'arrow-down';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'arrow-down',
    'arrow',
    'down',
    'south',
    'descend',
    // ar
    'سهم',
    'أسفل',
    // de
    'pfeil',
    'unten',
    // el
    'βέλος',
    'κάτω',
    // es-ES
    'flecha',
    'abajo',
    // fr-FR
    'flèche',
    'bas',
    // he
    'חץ',
    'למטה',
    // hi
    'तीर',
    'नीचे',
    // is
    'ör',
    'niður',
    // nl
    'pijl',
    'omlaag',
    // pl
    'strzałka',
    'dół',
    // pt-BR
    'seta',
    'baixo',
    // ru
    'стрелка',
    'вниз',
    // uk
    'стрілка',
    'вниз',
    // zh-CN
    '箭头',
    '向下',
  ];
}
