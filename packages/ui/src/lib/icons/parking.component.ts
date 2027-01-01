import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-parking',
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
        y="3"
        width="18"
        height="18"
        rx="2" />
      <path d="M9.5 17V7h3.5a3 3 0 0 1 0 6H9.5" />
    </svg>
  `,
})
export class ParkingIconComponent extends IconComponentBase {
  static readonly slug = 'parking';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'parking',
    'car park',
    'garage',
    'lot',
    'sign',
    // ar
    'موقف سيارات',
    'مواقف',
    // de
    'parkplatz',
    'parken',
    // el
    'πάρκινγκ',
    'στάθμευση',
    // es-ES
    'aparcamiento',
    'estacionamiento',
    // fr-FR
    'parking',
    'stationnement',
    // he
    'חניה',
    'חניון',
    // hi
    'पार्किंग',
    'गाड़ी खड़ी करना',
    // is
    'bílastæði',
    'bílageymsla',
    // nl
    'parkeren',
    'parkeerplaats',
    // pl
    'parking',
    'postój',
    // pt-BR
    'estacionamento',
    'vaga',
    // ru
    'парковка',
    'стоянка',
    // uk
    'паркування',
    'стоянка',
    // zh-CN
    '停车场',
    '停车',
  ];
}
