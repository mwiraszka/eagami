import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-half-heart',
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
      <path d="M12 5.67 L10.94 4.61 a5.5 5.5 0 0 0 -7.78 7.78 L12 21.23 Z" />
    </svg>
  `,
})
export class HalfHeartIconComponent extends IconComponentBase {
  static readonly slug = 'half-heart';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'half-heart',
    'half',
    'left',
    'partial',
    'rating',
    'heart',
    'love',
    'shape',
    // ar
    'نصف قلب',
    'نصف',
    'يسار',
    // de
    'halbes herz',
    'halb',
    'links',
    // el
    'μισή-καρδιά',
    'μισό',
    'αριστερά',
    // es-ES
    'medio-corazón',
    'medio',
    'izquierda',
    // fr-FR
    'demi-cœur',
    'demi',
    'gauche',
    // he
    'חצי לב',
    'חצי',
    'שמאל',
    // hi
    'आधा दिल',
    'आधा',
    'बाएँ',
    // is
    'hálft hjarta',
    'hálfur',
    'vinstri',
    // nl
    'half hart',
    'half',
    'links',
    // pl
    'pół-serca',
    'pół',
    'lewa',
    // pt-BR
    'meio coração',
    'metade',
    'esquerda',
    // ru
    'половина сердца',
    'половина',
    'слева',
    // uk
    'половина серця',
    'половина',
    'ліворуч',
    // zh-CN
    '半颗心',
    '一半',
    '左',
  ];
}
