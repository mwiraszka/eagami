import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-toggle-left',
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
        x="1"
        y="5"
        width="22"
        height="14"
        rx="7"
        ry="7" />
      <circle
        cx="8"
        cy="12"
        r="3" />
    </svg>
  `,
})
export class ToggleLeftIconComponent extends IconComponentBase {
  static readonly slug = 'toggle-left';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'toggle-left',
    'toggle',
    'left',
    'switch',
    'off',
    // ar
    'مفتاح تبديل',
    'يسار',
    // de
    'schalter',
    'links',
    // el
    'διακόπτης',
    'αριστερά',
    // es-ES
    'interruptor',
    'izquierda',
    // fr-FR
    'interrupteur',
    'gauche',
    // he
    'מתג',
    'שמאל',
    // hi
    'टॉगल',
    'बाएँ',
    // is
    'rofi',
    'vinstri',
    // nl
    'schakelaar',
    'links',
    // pl
    'przełącznik',
    'lewo',
    // pt-BR
    'interruptor',
    'esquerda',
    // ru
    'переключатель',
    'слева',
    // uk
    'перемикач',
    'ліворуч',
    // zh-CN
    '开关',
    '左',
  ];
}
