import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-half-circle',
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
      <path d="M12 2 A10 10 0 0 0 12 22 Z" />
    </svg>
  `,
})
export class HalfCircleIconComponent extends IconComponentBase {
  static readonly slug = 'half-circle';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'half-circle',
    'half',
    'left',
    'partial',
    'rating',
    'circle',
    'round',
    'shape',
    // ar
    'نصف دائرة',
    'نصف',
    'يسار',
    // de
    'halbkreis',
    'halb',
    'links',
    // el
    'μισός-κύκλος',
    'μισό',
    'αριστερά',
    // es-ES
    'medio-círculo',
    'medio',
    'izquierda',
    // fr-FR
    'demi-cercle',
    'demi',
    'gauche',
    // he
    'חצי עיגול',
    'חצי',
    'שמאל',
    // hi
    'अर्धवृत्त',
    'आधा',
    'बाएँ',
    // is
    'hálfhringur',
    'hálfur',
    'vinstri',
    // nl
    'halve cirkel',
    'half',
    'links',
    // pl
    'pół-koła',
    'pół',
    'lewa',
    // pt-BR
    'semicírculo',
    'metade',
    'esquerda',
    // ru
    'полукруг',
    'половина',
    'слева',
    // uk
    'півколо',
    'половина',
    'ліворуч',
    // zh-CN
    '半圆',
    '一半',
    '左',
  ];
}
