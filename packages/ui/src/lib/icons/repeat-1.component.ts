import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-repeat-1',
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
      <path d="m17 1 4 4-4 4" />
      <path d="M3 11V9a4 4 0 0 1 4-4h14" />
      <path d="m7 23-4-4 4-4" />
      <path d="M21 13v2a4 4 0 0 1-4 4H3" />
      <path d="M11.5 10h1v4" />
    </svg>
  `,
})
export class Repeat1IconComponent extends IconComponentBase {
  static readonly slug = 'repeat-1';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'repeat-1',
    'repeat',
    'loop',
    'once',
    'single',
    'track',
    'music',
    'audio',
    // ar
    'تكرار مرة واحدة',
    // de
    'einmal wiederholen',
    // el
    'επανάληψη μία φορά',
    // es-ES
    'repetir una vez',
    // fr-FR
    'répéter une fois',
    // he
    'חזרה פעם אחת',
    // hi
    'एक बार दोहराएँ',
    // is
    'endurtaka einu sinni',
    // nl
    'één keer herhalen',
    // pl
    'powtórz raz',
    // pt-BR
    'repetir uma vez',
    // ru
    'повторить один раз',
    // uk
    'повторити один раз',
    // zh-CN
    '单曲循环',
  ];
}
