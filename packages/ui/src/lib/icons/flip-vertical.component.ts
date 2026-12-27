import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-flip-vertical',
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
      <path d="M6 9h12V3z" />
      <path d="M6 15h12v6z" />
      <path d="M3 12h3" />
      <path d="M10.5 12h3" />
      <path d="M18 12h3" />
    </svg>
  `,
})
export class FlipVerticalIconComponent extends IconComponentBase {
  static readonly slug = 'flip-vertical';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'flip-vertical',
    'flip',
    'mirror',
    'reflect',
    'image',
    // ar
    'قلب عمودي',
    // de
    'vertikal spiegeln',
    // el
    'κατακόρυφη αναστροφή',
    // es-ES
    'voltear vertical',
    // fr-FR
    'retourner verticalement',
    // he
    'היפוך אנכי',
    // hi
    'लंबवत पलटें',
    // is
    'spegla lóðrétt',
    // nl
    'verticaal spiegelen',
    // pl
    'odbij pionowo',
    // pt-BR
    'virar na vertical',
    // ru
    'отразить по вертикали',
    // uk
    'віддзеркалити вертикально',
    // zh-CN
    '垂直翻转',
  ];
}
