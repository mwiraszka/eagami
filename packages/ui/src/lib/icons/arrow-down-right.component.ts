import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-arrow-down-right',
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
        x1="7"
        y1="7"
        x2="17"
        y2="17" />
      <polyline points="17 7 17 17 7 17" />
    </svg>
  `,
})
export class ArrowDownRightIconComponent extends IconComponentBase {
  static readonly slug = 'arrow-down-right';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'arrow-down-right',
    'arrow',
    'down',
    'right',
    'southeast',
    // ar
    'سهم',
    'أسفل',
    'يمين',
    // de
    'pfeil',
    'unten',
    'rechts',
    // el
    'βέλος',
    'κάτω',
    'δεξιά',
    // es-ES
    'flecha',
    'abajo',
    'derecha',
    // fr-FR
    'flèche',
    'bas',
    'droite',
    // he
    'חץ',
    'למטה',
    'ימינה',
    // hi
    'तीर',
    'नीचे',
    'दाएँ',
    // is
    'ör',
    'niður',
    'hægri',
    // nl
    'pijl',
    'omlaag',
    'rechts',
    // pl
    'strzałka',
    'dół',
    'prawo',
    // pt-BR
    'seta',
    'baixo',
    'direita',
    // ru
    'стрелка',
    'вниз',
    'вправо',
    // uk
    'стрілка',
    'вниз',
    'праворуч',
    // zh-CN
    '箭头',
    '向下',
    '向右',
  ];
}
