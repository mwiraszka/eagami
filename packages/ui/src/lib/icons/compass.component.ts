import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-compass',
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
      <circle
        cx="12"
        cy="12"
        r="10" />
      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
    </svg>
  `,
})
export class CompassIconComponent extends IconComponentBase {
  static readonly slug = 'compass';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'compass',
    'navigation',
    'direction',
    'map',
    'north',
    // ar
    'بوصلة',
    'ملاحة',
    // de
    'kompass',
    'navigation',
    // el
    'πυξίδα',
    'πλοήγηση',
    // es-ES
    'brújula',
    'navegación',
    // fr-FR
    'boussole',
    // he
    'מצפן',
    'ניווט',
    // hi
    'कम्पास',
    'नेविगेशन',
    // is
    'áttaviti',
    'leiðsögn',
    // nl
    'kompas',
    'navigatie',
    // pl
    'kompas',
    'nawigacja',
    // pt-BR
    'bússola',
    'navegação',
    // ru
    'компас',
    'навигация',
    // uk
    'компас',
    'навігація',
    // zh-CN
    '指南针',
    '导航',
  ];
}
