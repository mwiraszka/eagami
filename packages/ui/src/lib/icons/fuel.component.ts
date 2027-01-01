import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-fuel',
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
      <path d="M4 21.5v-17a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v17" />
      <path d="M2 21.5h14" />
      <path d="M4 10h10" />
      <path d="M14 13h1.5a2 2 0 0 1 2 2v2.5a2 2 0 0 0 4 0V9.5L17.5 5" />
    </svg>
  `,
})
export class FuelIconComponent extends IconComponentBase {
  static readonly slug = 'fuel';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'fuel',
    'gas',
    'petrol',
    'pump',
    'station',
    'diesel',
    // ar
    'وقود',
    'محطة وقود',
    // de
    'tankstelle',
    'kraftstoff',
    // el
    'καύσιμα',
    'βενζινάδικο',
    // es-ES
    'gasolina',
    'gasolinera',
    // fr-FR
    'carburant',
    'station-service',
    // he
    'דלק',
    'תחנת דלק',
    // hi
    'ईंधन',
    'पेट्रोल पंप',
    // is
    'eldsneyti',
    'bensínstöð',
    // nl
    'brandstof',
    'tankstation',
    // pl
    'paliwo',
    'stacja benzynowa',
    // pt-BR
    'combustível',
    'posto de gasolina',
    // ru
    'топливо',
    'заправка',
    // uk
    'пальне',
    'заправка',
    // zh-CN
    '燃料',
    '加油站',
  ];
}
