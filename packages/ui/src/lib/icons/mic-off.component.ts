import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-mic-off',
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
        x1="1"
        y1="1"
        x2="23"
        y2="23" />
      <path d="M9 9v3a3 3 0 0 0 5.12 2.12M15 9.34V4a3 3 0 0 0-5.94-.6" />
      <path d="M17 16.95A7 7 0 0 1 5 12v-2m14 0v2a7 7 0 0 1-.11 1.23" />
      <line
        x1="12"
        y1="19"
        x2="12"
        y2="23" />
      <line
        x1="8"
        y1="23"
        x2="16"
        y2="23" />
    </svg>
  `,
})
export class MicOffIconComponent extends IconComponentBase {
  static readonly slug = 'mic-off';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'mic-off',
    'mic',
    'off',
    'mute',
    'microphone',
    'silent',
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
    'mikrofon',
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
