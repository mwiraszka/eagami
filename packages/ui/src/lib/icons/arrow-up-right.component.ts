import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-arrow-up-right',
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
        y1="17"
        x2="17"
        y2="7" />
      <polyline points="7 7 17 7 17 17" />
    </svg>
  `,
})
export class ArrowUpRightIconComponent extends IconComponentBase {
  static readonly slug = 'arrow-up-right';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'arrow-up-right',
    'arrow',
    'up',
    'right',
    'northeast',
    // ar
    'سهم',
    'أعلى',
    'يمين',
    // de
    'pfeil',
    'oben',
    'rechts',
    // el
    'βέλος',
    'πάνω',
    'δεξιά',
    // es-ES
    'flecha',
    'arriba',
    'derecha',
    // fr-FR
    'flèche',
    'haut',
    'droite',
    // he
    'חץ',
    'למעלה',
    'ימינה',
    // hi
    'तीर',
    'ऊपर',
    'दाएँ',
    // is
    'ör',
    'upp',
    'hægri',
    // nl
    'pijl',
    'omhoog',
    'rechts',
    // pl
    'strzałka',
    'góra',
    'prawo',
    // pt-BR
    'seta',
    'cima',
    'direita',
    // ru
    'стрелка',
    'вверх',
    'вправо',
    // uk
    'стрілка',
    'вгору',
    'праворуч',
    // zh-CN
    '箭头',
    '向上',
    '向右',
  ];
}
