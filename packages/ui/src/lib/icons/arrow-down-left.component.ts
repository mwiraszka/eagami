import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-arrow-down-left',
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
        x1="17"
        y1="7"
        x2="7"
        y2="17" />
      <polyline points="17 17 7 17 7 7" />
    </svg>
  `,
})
export class ArrowDownLeftIconComponent extends IconComponentBase {
  static readonly slug = 'arrow-down-left';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'arrow-down-left',
    'arrow',
    'down',
    'left',
    'southwest',
    // ar
    'سهم',
    'أسفل',
    'يسار',
    // de
    'pfeil',
    'unten',
    'links',
    // el
    'βέλος',
    'κάτω',
    'αριστερά',
    // es-ES
    'flecha',
    'abajo',
    'izquierda',
    // fr-FR
    'flèche',
    'bas',
    'gauche',
    // he
    'חץ',
    'למטה',
    'שמאלה',
    // hi
    'तीर',
    'नीचे',
    'बाएँ',
    // is
    'ör',
    'niður',
    'vinstri',
    // nl
    'pijl',
    'omlaag',
    'links',
    // pl
    'strzałka',
    'dół',
    'lewo',
    // pt-BR
    'seta',
    'baixo',
    'esquerda',
    // ru
    'стрелка',
    'вниз',
    'влево',
    // uk
    'стрілка',
    'вниз',
    'ліворуч',
    // zh-CN
    '箭头',
    '向下',
    '向左',
  ];
}
