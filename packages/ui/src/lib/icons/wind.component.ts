import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-wind',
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
      <path
        d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2" />
    </svg>
  `,
})
export class WindIconComponent extends IconComponentBase {
  static readonly slug = 'wind';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'wind',
    'air',
    'weather',
    'breeze',
    'storm',
    // ar
    'رياح',
    'هواء',
    // de
    'wind',
    'luft',
    // el
    'άνεμος',
    'αέρας',
    // es-ES
    'viento',
    'aire',
    // fr-FR
    'vent',
    // he
    'רוח',
    'אוויר',
    // hi
    'हवा',
    'पवन',
    // is
    'vindur',
    'loft',
    // nl
    'wind',
    'lucht',
    // pl
    'wiatr',
    'powietrze',
    // pt-BR
    'vento',
    'ar',
    // ru
    'ветер',
    'воздух',
    // uk
    'вітер',
    'повітря',
    // zh-CN
    '风',
    '空气',
  ];
}
