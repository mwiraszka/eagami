import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-divide',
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
      <circle
        cx="12"
        cy="6"
        r="2" />
      <line
        x1="5"
        y1="12"
        x2="19"
        y2="12" />
      <circle
        cx="12"
        cy="18"
        r="2" />
    </svg>
  `,
})
export class DivideIconComponent extends IconComponentBase {
  static readonly slug = 'divide';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'divide',
    'division',
    'math',
    'split',
    // ar
    'قسمة',
    'رياضيات',
    // de
    'division',
    'mathematik',
    // el
    'διαίρεση',
    'μαθηματικά',
    // es-ES
    'dividir',
    'matemáticas',
    // fr-FR
    'diviser',
    'mathématiques',
    // he
    'חילוק',
    'מתמטיקה',
    // hi
    'भाग',
    'गणित',
    // is
    'deiling',
    'stærðfræði',
    // nl
    'delen',
    'wiskunde',
    // pl
    'dzielenie',
    'matematyka',
    // pt-BR
    'divisão',
    'matemática',
    // ru
    'деление',
    'математика',
    // uk
    'ділення',
    'математика',
    // zh-CN
    '除法',
    '数学',
  ];
}
