import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-instagram',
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
        x="2"
        y="2"
        width="20"
        height="20"
        rx="5"
        ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line
        x1="17.5"
        y1="6.5"
        x2="17.51"
        y2="6.5" />
    </svg>
  `,
})
export class InstagramIconComponent extends IconComponentBase {
  static readonly slug = 'instagram';
  static readonly category: IconCategory = 'feather';
  static readonly isBrand = true;
  static readonly tags: ReadonlyArray<string> = [
    // en
    'instagram',
    'social',
    'network',
    'meta',
    'photo',
    'camera',
    'story',
    'reels',
    // ar
    'شبكة اجتماعية',
    'صورة',
    // de
    'soziales netzwerk',
    'foto',
    // el
    'κοινωνικό δίκτυο',
    'φωτογραφία',
    // es-ES
    'red social',
    'foto',
    // fr-FR
    'réseau social',
    'photo',
    // he
    'רשת חברתית',
    'תמונה',
    // hi
    'सोशल नेटवर्क',
    'फ़ोटो',
    // is
    'samfélagsmiðill',
    'ljósmynd',
    // nl
    'sociaal netwerk',
    'foto',
    // pl
    'sieć społecznościowa',
    'zdjęcie',
    // pt-BR
    'rede social',
    'foto',
    // ru
    'социальная сеть',
    'фото',
    // uk
    'соціальна мережа',
    'фото',
    // zh-CN
    '社交网络',
    '照片',
  ];
}
