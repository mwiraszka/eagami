import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-flip-horizontal',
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
      <path d="M9 6v12H3z" />
      <path d="M15 6v12h6z" />
      <path d="M12 3v3" />
      <path d="M12 10.5v3" />
      <path d="M12 18v3" />
    </svg>
  `,
})
export class FlipHorizontalIconComponent extends IconComponentBase {
  static readonly slug = 'flip-horizontal';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'flip-horizontal',
    'flip',
    'mirror',
    'reflect',
    'image',
    // ar
    'قلب أفقي',
    // de
    'horizontal spiegeln',
    // el
    'οριζόντια αναστροφή',
    // es-ES
    'voltear horizontal',
    // fr-FR
    'retourner horizontalement',
    // he
    'היפוך אופקי',
    // hi
    'क्षैतिज पलटें',
    // is
    'spegla lárétt',
    // nl
    'horizontaal spiegelen',
    // pl
    'odbij poziomo',
    // pt-BR
    'virar na horizontal',
    // ru
    'отразить по горизонтали',
    // uk
    'віддзеркалити горизонтально',
    // zh-CN
    '水平翻转',
  ];
}
