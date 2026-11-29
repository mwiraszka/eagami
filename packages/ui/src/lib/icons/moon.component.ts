import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-moon',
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
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  `,
})
export class MoonIconComponent extends IconComponentBase {
  static readonly slug = 'moon';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'moon',
    'night',
    'dark',
    'theme',
    'sleep',
    // ar
    'قمر',
    'ليل',
    // de
    'mond',
    'nacht',
    // el
    'φεγγάρι',
    'νύχτα',
    // es-ES
    'luna',
    'noche',
    // fr-FR
    'lune',
    'nuit',
    // he
    'ירח',
    'לילה',
    // hi
    'चाँद',
    'रात',
    // is
    'tungl',
    'nótt',
    // nl
    'maan',
    'nacht',
    // pl
    'księżyc',
    'noc',
    // pt-BR
    'lua',
    'noite',
    // ru
    'луна',
    'ночь',
    // uk
    'місяць',
    'ніч',
    // zh-CN
    '月亮',
    '夜晚',
  ];
}
