import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-corner-left-down',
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
      <polyline points="14 15 9 20 4 15" />
      <path d="M20 4h-7a4 4 0 0 0-4 4v12" />
    </svg>
  `,
})
export class CornerLeftDownIconComponent extends IconComponentBase {
  static readonly slug = 'corner-left-down';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'corner-left-down',
    'corner',
    'left',
    'down',
    'arrow',
    // ar
    'زاوية',
    'يسار',
    'أسفل',
    // de
    'ecke',
    'links',
    'unten',
    // el
    'γωνία',
    'αριστερά',
    'κάτω',
    // es-ES
    'esquina',
    'izquierda',
    'abajo',
    // fr-FR
    'coin',
    'gauche',
    'bas',
    // he
    'פינה',
    'שמאלה',
    'למטה',
    // hi
    'कोना',
    'बाएँ',
    'नीचे',
    // is
    'horn',
    'vinstri',
    'niður',
    // nl
    'hoek',
    'links',
    'omlaag',
    // pl
    'róg',
    'lewo',
    'dół',
    // pt-BR
    'canto',
    'esquerda',
    'baixo',
    // ru
    'угол',
    'влево',
    'вниз',
    // uk
    'кут',
    'ліворуч',
    'вниз',
    // zh-CN
    '拐角',
    '向左',
    '向下',
  ];
}
