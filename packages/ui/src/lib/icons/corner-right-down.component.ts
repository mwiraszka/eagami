import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-corner-right-down',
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
      <polyline points="10 15 15 20 20 15" />
      <path d="M4 4h7a4 4 0 0 1 4 4v12" />
    </svg>
  `,
})
export class CornerRightDownIconComponent extends IconComponentBase {
  static readonly slug = 'corner-right-down';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'corner-right-down',
    'corner',
    'right',
    'down',
    'arrow',
    // ar
    'زاوية',
    'يمين',
    'أسفل',
    // de
    'ecke',
    'rechts',
    'unten',
    // el
    'γωνία',
    'δεξιά',
    'κάτω',
    // es-ES
    'esquina',
    'derecha',
    'abajo',
    // fr-FR
    'coin',
    'droite',
    'bas',
    // he
    'פינה',
    'ימינה',
    'למטה',
    // hi
    'कोना',
    'दाएँ',
    'नीचे',
    // is
    'horn',
    'hægri',
    'niður',
    // nl
    'hoek',
    'rechts',
    'omlaag',
    // pl
    'róg',
    'prawo',
    'dół',
    // pt-BR
    'canto',
    'direita',
    'baixo',
    // ru
    'угол',
    'вправо',
    'вниз',
    // uk
    'кут',
    'праворуч',
    'вниз',
    // zh-CN
    '拐角',
    '向右',
    '向下',
  ];
}
