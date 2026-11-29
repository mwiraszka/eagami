import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-cloud',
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
      <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
    </svg>
  `,
})
export class CloudIconComponent extends IconComponentBase {
  static readonly slug = 'cloud';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'cloud',
    'weather',
    'sky',
    'storage',
    // ar
    'سحابة',
    'طقس',
    // de
    'wolke',
    'wetter',
    // el
    'σύννεφο',
    'καιρός',
    // es-ES
    'nube',
    'tiempo',
    // fr-FR
    'nuage',
    'météo',
    // he
    'ענן',
    'מזג אוויר',
    // hi
    'बादल',
    'मौसम',
    // is
    'ský',
    'veður',
    // nl
    'wolk',
    'weer',
    // pl
    'chmura',
    'pogoda',
    // pt-BR
    'nuvem',
    'clima',
    // ru
    'облако',
    'погода',
    // uk
    'хмара',
    'погода',
    // zh-CN
    '云',
    '天气',
  ];
}
