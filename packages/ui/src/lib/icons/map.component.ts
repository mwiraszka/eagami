import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-map',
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
      <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" />
      <line
        x1="8"
        y1="2"
        x2="8"
        y2="18" />
      <line
        x1="16"
        y1="6"
        x2="16"
        y2="22" />
    </svg>
  `,
})
export class MapIconComponent extends IconComponentBase {
  static readonly slug = 'map';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'map',
    'location',
    'navigation',
    'directions',
    'geography',
    // ar
    'خريطة',
    'موقع',
    // de
    'karte',
    'standort',
    // el
    'χάρτης',
    'τοποθεσία',
    // es-ES
    'mapa',
    'ubicación',
    // fr-FR
    'carte',
    // he
    'מפה',
    'מיקום',
    // hi
    'नक्शा',
    'स्थान',
    // is
    'kort',
    'staðsetning',
    // nl
    'kaart',
    'locatie',
    // pl
    'mapa',
    'lokalizacja',
    // pt-BR
    'mapa',
    'localização',
    // ru
    'карта',
    'местоположение',
    // uk
    'мапа',
    'місцезнаходження',
    // zh-CN
    '地图',
    '位置',
  ];
}
