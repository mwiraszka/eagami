import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-picture-in-picture',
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
      <rect
        x="3"
        y="4"
        width="18"
        height="16"
        rx="2" />
      <rect
        x="12"
        y="12"
        width="6"
        height="5"
        rx="1" />
    </svg>
  `,
})
export class PictureInPictureIconComponent extends IconComponentBase {
  static readonly slug = 'picture-in-picture';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'picture in picture',
    'pip',
    'floating player',
    'overlay',
    'mini player',
    // ar
    'صورة داخل صورة',
    // de
    'bild im bild',
    // el
    'εικόνα σε εικόνα',
    // es-ES
    'imagen en imagen',
    // fr-FR
    'incrustation',
    // he
    'תמונה בתוך תמונה',
    // hi
    'चित्र में चित्र',
    // is
    'mynd í mynd',
    // nl
    'beeld-in-beeld',
    // pl
    'obraz w obrazie',
    // pt-BR
    'picture-in-picture',
    // ru
    'картинка в картинке',
    // uk
    'картинка в картинці',
    // zh-CN
    '画中画',
  ];
}
