import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-cloud-lightning',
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
      <path d="M19 16.9A5 5 0 0 0 18 7h-1.26a8 8 0 1 0-11.62 9" />
      <polyline points="13 11 9 17 15 17 11 23" />
    </svg>
  `,
})
export class CloudLightningIconComponent extends IconComponentBase {
  static readonly slug = 'cloud-lightning';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'cloud-lightning',
    'cloud',
    'lightning',
    'storm',
    'thunder',
    'weather',
    'bolt',
    // ar
    'برق',
    'عاصفة',
    // de
    'blitz',
    'gewitter',
    // el
    'αστραπή',
    'καταιγίδα',
    // es-ES
    'relámpago',
    'tormenta',
    // fr-FR
    'éclair',
    'orage',
    // he
    'ברק',
    'סערה',
    // hi
    'बिजली',
    'तूफ़ान',
    // is
    'elding',
    'þrumuveður',
    // nl
    'bliksem',
    'onweer',
    // pl
    'błyskawica',
    'burza',
    // pt-BR
    'relâmpago',
    'tempestade',
    // ru
    'молния',
    'гроза',
    // uk
    'блискавка',
    'гроза',
    // zh-CN
    '闪电',
    '雷暴',
  ];
}
