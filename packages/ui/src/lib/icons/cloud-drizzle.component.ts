import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-cloud-drizzle',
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
      <line
        x1="8"
        y1="19"
        x2="8"
        y2="21" />
      <line
        x1="8"
        y1="13"
        x2="8"
        y2="15" />
      <line
        x1="16"
        y1="19"
        x2="16"
        y2="21" />
      <line
        x1="16"
        y1="13"
        x2="16"
        y2="15" />
      <line
        x1="12"
        y1="21"
        x2="12"
        y2="23" />
      <line
        x1="12"
        y1="15"
        x2="12"
        y2="17" />
      <path d="M20 16.58A5 5 0 0 0 18 7h-1.26A8 8 0 1 0 4 15.25" />
    </svg>
  `,
})
export class CloudDrizzleIconComponent extends IconComponentBase {
  static readonly slug = 'cloud-drizzle';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'cloud-drizzle',
    'cloud',
    'drizzle',
    'rain',
    'weather',
    'shower',
    // ar
    'رذاذ',
    'مطر',
    // de
    'nieselregen',
    'regen',
    // el
    'ψιχάλισμα',
    'βροχή',
    // es-ES
    'llovizna',
    // fr-FR
    'bruine',
    'pluie',
    // he
    'טפטוף',
    'גשם',
    // hi
    'बूंदाबांदी',
    'बारिश',
    // is
    'úði',
    'rigning',
    // nl
    'motregen',
    'regen',
    // pl
    'mżawka',
    'deszcz',
    // pt-BR
    'garoa',
    'chuva',
    // ru
    'морось',
    'дождь',
    // uk
    'мряка',
    'дощ',
    // zh-CN
    '毛毛雨',
    '雨',
  ];
}
