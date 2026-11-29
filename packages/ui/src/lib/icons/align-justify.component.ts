import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-align-justify',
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
      <line
        x1="21"
        y1="10"
        x2="3"
        y2="10" />
      <line
        x1="21"
        y1="6"
        x2="3"
        y2="6" />
      <line
        x1="21"
        y1="14"
        x2="3"
        y2="14" />
      <line
        x1="21"
        y1="18"
        x2="3"
        y2="18" />
    </svg>
  `,
})
export class AlignJustifyIconComponent extends IconComponentBase {
  static readonly slug = 'align-justify';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'align-justify',
    'align',
    'justify',
    'text',
    'format',
    'paragraph',
    // ar
    'ضبط النص',
    // de
    'blocksatz',
    // el
    'πλήρης στοίχιση',
    // es-ES
    'justificar',
    // fr-FR
    'justifier',
    // he
    'יישור לשני הצדדים',
    // hi
    'पूर्ण संरेखण',
    // is
    'jafna báðum megin',
    // nl
    'uitvullen',
    // pl
    'wyjustuj',
    'justowanie',
    // pt-BR
    'justificar',
    // ru
    'выравнивание по ширине',
    // uk
    'вирівнювання за шириною',
    // zh-CN
    '两端对齐',
  ];
}
