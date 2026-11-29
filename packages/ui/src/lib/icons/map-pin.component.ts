import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-map-pin',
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
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle
        cx="12"
        cy="10"
        r="3" />
    </svg>
  `,
})
export class MapPinIconComponent extends IconComponentBase {
  static readonly slug = 'map-pin';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'map-pin',
    'map',
    'pin',
    'location',
    'marker',
    'place',
    // ar
    'دبوس',
    'موقع',
    // de
    'stecknadel',
    'standort',
    // el
    'καρφίτσα',
    'τοποθεσία',
    // es-ES
    'ubicación',
    'marcador',
    // fr-FR
    'épingle',
    'marqueur',
    // he
    'נעץ',
    'מיקום',
    // hi
    'पिन',
    'स्थान',
    // is
    'pinni',
    'staðsetning',
    // nl
    'speld',
    'locatie',
    // pl
    'pinezka',
    'lokalizacja',
    // pt-BR
    'alfinete',
    'localização',
    // ru
    'метка',
    'местоположение',
    // uk
    'мітка',
    'місцезнаходження',
    // zh-CN
    '图钉',
    '位置',
  ];
}
