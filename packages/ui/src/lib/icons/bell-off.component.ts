import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-bell-off',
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
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
      <path d="M18.63 13A17.89 17.89 0 0 1 18 8" />
      <path d="M6.26 6.26A5.86 5.86 0 0 0 6 8c0 7-3 9-3 9h14" />
      <path d="M18 8a6 6 0 0 0-9.33-5" />
      <line
        x1="1"
        y1="1"
        x2="23"
        y2="23" />
    </svg>
  `,
})
export class BellOffIconComponent extends IconComponentBase {
  static readonly slug = 'bell-off';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'bell-off',
    'bell',
    'off',
    'mute',
    'silent',
    'notification',
    // ar
    'كتم الصوت',
    // de
    'stumm',
    // el
    'σίγαση',
    // es-ES
    'silencio',
    'mudo',
    // fr-FR
    'silence',
    // he
    'השתקה',
    // hi
    'म्यूट',
    // is
    'hljóðlaust',
    // nl
    'gedempt',
    // pl
    'wyciszony',
    'cisza',
    // pt-BR
    'silenciado',
    // ru
    'без звука',
    // uk
    'без звуку',
    // zh-CN
    '静音',
  ];
}
