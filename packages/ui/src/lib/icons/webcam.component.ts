import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-webcam',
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
        cy="9.5"
        r="7.5" />
      <circle
        cx="12"
        cy="9.5"
        r="2.5" />
      <path d="M9 16.5 7.5 21h9L15 16.5" />
    </svg>
  `,
})
export class WebcamIconComponent extends IconComponentBase {
  static readonly slug = 'webcam';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'webcam',
    'camera',
    'video call',
    'stream',
    'conference',
    'video',
    // ar
    'كاميرا ويب',
    // de
    'webcam',
    // el
    'κάμερα web',
    // es-ES
    'cámara web',
    // fr-FR
    'caméra web',
    // he
    'מצלמת רשת',
    // hi
    'वेबकैम',
    // is
    'vefmyndavél',
    // nl
    'webcam',
    // pl
    'kamera internetowa',
    // pt-BR
    'webcam',
    // ru
    'веб-камера',
    // uk
    'вебкамера',
    // zh-CN
    '网络摄像头',
  ];
}
