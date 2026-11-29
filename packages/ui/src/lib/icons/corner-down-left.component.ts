import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-corner-down-left',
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
      <polyline points="9 10 4 15 9 20" />
      <path d="M20 4v7a4 4 0 0 1-4 4H4" />
    </svg>
  `,
})
export class CornerDownLeftIconComponent extends IconComponentBase {
  static readonly slug = 'corner-down-left';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'corner-down-left',
    'corner',
    'down',
    'left',
    'arrow',
    'return',
    'enter',
    // ar
    'زاوية',
    'أسفل',
    'يسار',
    // de
    'ecke',
    'unten',
    'links',
    // el
    'γωνία',
    'κάτω',
    'αριστερά',
    // es-ES
    'esquina',
    'abajo',
    'izquierda',
    // fr-FR
    'coin',
    'bas',
    'gauche',
    // he
    'פינה',
    'למטה',
    'שמאלה',
    // hi
    'कोना',
    'नीचे',
    'बाएँ',
    // is
    'horn',
    'niður',
    'vinstri',
    // nl
    'hoek',
    'omlaag',
    'links',
    // pl
    'róg',
    'dół',
    'lewo',
    // pt-BR
    'canto',
    'baixo',
    'esquerda',
    // ru
    'угол',
    'вниз',
    'влево',
    // uk
    'кут',
    'вниз',
    'ліворуч',
    // zh-CN
    '拐角',
    '向下',
    '向左',
  ];
}
