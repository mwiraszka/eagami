import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-crop',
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
      <path d="M6.13 1L6 16a2 2 0 0 0 2 2h15" />
      <path d="M1 6.13L16 6a2 2 0 0 1 2 2v15" />
    </svg>
  `,
})
export class CropIconComponent extends IconComponentBase {
  static readonly slug = 'crop';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'crop',
    'image',
    'cut',
    'trim',
    'edit',
    // ar
    'اقتصاص',
    'قص',
    // de
    'zuschneiden',
    'beschneiden',
    // el
    'περικοπή',
    'κόψιμο',
    // es-ES
    'recortar',
    // fr-FR
    'recadrer',
    'rogner',
    // he
    'חיתוך',
    'קיצוץ',
    // hi
    'क्रॉप',
    'काटें',
    // is
    'skera',
    'klippa',
    // nl
    'bijsnijden',
    'knippen',
    // pl
    'kadruj',
    'przytnij',
    // pt-BR
    'cortar',
    'recortar',
    // ru
    'обрезка',
    'кадрирование',
    // uk
    'обрізка',
    'кадрування',
    // zh-CN
    '裁剪',
    '剪切',
  ];
}
