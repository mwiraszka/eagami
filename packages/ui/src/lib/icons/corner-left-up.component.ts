import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-corner-left-up',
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
      <polyline points="14 9 9 4 4 9" />
      <path d="M20 20h-7a4 4 0 0 1-4-4V4" />
    </svg>
  `,
})
export class CornerLeftUpIconComponent extends IconComponentBase {
  static readonly slug = 'corner-left-up';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'corner-left-up',
    'corner',
    'left',
    'up',
    'arrow',
    // ar
    'زاوية',
    'يسار',
    'أعلى',
    // de
    'ecke',
    'links',
    'oben',
    // el
    'γωνία',
    'αριστερά',
    'πάνω',
    // es-ES
    'esquina',
    'izquierda',
    'arriba',
    // fr-FR
    'coin',
    'gauche',
    'haut',
    // he
    'פינה',
    'שמאלה',
    'למעלה',
    // hi
    'कोना',
    'बाएँ',
    'ऊपर',
    // is
    'horn',
    'vinstri',
    'upp',
    // nl
    'hoek',
    'links',
    'omhoog',
    // pl
    'róg',
    'lewo',
    'góra',
    // pt-BR
    'canto',
    'esquerda',
    'cima',
    // ru
    'угол',
    'влево',
    'вверх',
    // uk
    'кут',
    'ліворуч',
    'вгору',
    // zh-CN
    '拐角',
    '向左',
    '向上',
  ];
}
