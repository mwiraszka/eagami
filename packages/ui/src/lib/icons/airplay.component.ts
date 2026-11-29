import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-airplay',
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
      <path
        d="M5 17H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-1" />
      <polygon points="12 15 17 21 7 21 12 15" />
    </svg>
  `,
})
export class AirplayIconComponent extends IconComponentBase {
  static readonly slug = 'airplay';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'airplay',
    'cast',
    'stream',
    'mirror',
    'screen',
    // ar
    'بث',
    // de
    'übertragung',
    // el
    'μετάδοση',
    // es-ES
    'transmisión',
    // fr-FR
    'diffusion',
    // he
    'שידור',
    // hi
    'प्रसारण',
    // is
    'útsending',
    // nl
    'uitzenden',
    // pl
    'transmisja',
    // pt-BR
    'transmissão',
    // ru
    'трансляция',
    // uk
    'трансляція',
    // zh-CN
    '投屏',
  ];
}
