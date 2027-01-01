import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-guitar',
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
        d="M12.49 9.38 C11.01 7.19 9.03 8.18 8.04 9.88 C7.4 10.94 6.2 10.73 5.14 11.08 C1.53 12.28 0.33 16.88 3.73 20.27 C7.12 23.67 11.72 22.47 12.92 18.86 C13.27 17.8 13.06 16.6 14.12 15.96 C15.82 14.97 16.81 12.99 14.62 11.51 Z" />
      <path d="M9.88 14.12 L19.42 4.58" />
      <path d="M19.28 2.31 L21.69 4.72" />
      <path d="M4.93 15.96 L8.04 19.07" />
      <path d="M19.42 4.58 L21.9 2.1" />
    </svg>
  `,
})
export class GuitarIconComponent extends IconComponentBase {
  static readonly slug = 'guitar';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'guitar',
    'music',
    'instrument',
    'acoustic',
    'band',
    'concert',
    // ar
    'غيتار',
    'موسيقى',
    // de
    'gitarre',
    'musik',
    // el
    'κιθάρα',
    'μουσική',
    // es-ES
    'guitarra',
    'música',
    // fr-FR
    'guitare',
    'musique',
    // he
    'גיטרה',
    'מוזיקה',
    // hi
    'गिटार',
    'संगीत',
    // is
    'gítar',
    'tónlist',
    // nl
    'gitaar',
    'muziek',
    // pl
    'gitara',
    'muzyka',
    // pt-BR
    'violão',
    'música',
    // ru
    'гитара',
    'музыка',
    // uk
    'гітара',
    'музика',
    // zh-CN
    '吉他',
    '音乐',
  ];
}
