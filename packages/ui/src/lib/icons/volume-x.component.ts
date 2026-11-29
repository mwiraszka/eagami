import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-volume-x',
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
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <line
        x1="23"
        y1="9"
        x2="17"
        y2="15" />
      <line
        x1="17"
        y1="9"
        x2="23"
        y2="15" />
    </svg>
  `,
})
export class VolumeXIconComponent extends IconComponentBase {
  static readonly slug = 'volume-x';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'volume-x',
    'volume',
    'x',
    'mute',
    'silent',
    'off',
    'sound',
    'music',
    'audio',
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
    'muet',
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
    'mudo',
    // ru
    'без звука',
    // uk
    'без звуку',
    // zh-CN
    '静音',
  ];
}
