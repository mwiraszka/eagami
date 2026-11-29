import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-tablet',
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
        x="4"
        y="2"
        width="16"
        height="20"
        rx="2"
        ry="2" />
      <line
        x1="12"
        y1="18"
        x2="12.01"
        y2="18" />
    </svg>
  `,
})
export class TabletIconComponent extends IconComponentBase {
  static readonly slug = 'tablet';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'tablet',
    'device',
    'ipad',
    'screen',
    'mobile',
    // ar
    'جهاز لوحي',
    'جهاز',
    // de
    'tablet',
    'gerät',
    // el
    'ταμπλέτα',
    'συσκευή',
    // es-ES
    'tableta',
    // fr-FR
    'tablette',
    // he
    'טאבלט',
    'מכשיר',
    // hi
    'टैबलेट',
    'डिवाइस',
    // is
    'spjaldtölva',
    'tæki',
    // nl
    'tablet',
    'apparaat',
    // pl
    'tablet',
    'urządzenie',
    // pt-BR
    'tablet',
    'dispositivo',
    // ru
    'планшет',
    'устройство',
    // uk
    'планшет',
    'пристрій',
    // zh-CN
    '平板电脑',
    '设备',
  ];
}
