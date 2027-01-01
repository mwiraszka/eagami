import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-piano',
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
        y="4"
        width="18"
        height="16"
        rx="2" />
      <path d="M9 14v6" />
      <path d="M15 14v6" />
      <path d="M7.5 4v10h3V4" />
      <path d="M13.5 4v10h3V4" />
    </svg>
  `,
})
export class PianoIconComponent extends IconComponentBase {
  static readonly slug = 'piano';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'piano',
    'keys',
    'keyboard',
    'music',
    'instrument',
    // ar
    'بيانو',
    'موسيقى',
    // de
    'klavier',
    'musik',
    // el
    'πιάνο',
    'πλήκτρα',
    // es-ES
    'piano',
    'teclas',
    // fr-FR
    'piano',
    'touches',
    // he
    'פסנתר',
    'קלידים',
    // hi
    'पियानो',
    'संगीत',
    // is
    'píanó',
    'tónlist',
    // nl
    'piano',
    'toetsen',
    // pl
    'pianino',
    'fortepian',
    // pt-BR
    'piano',
    'teclas',
    // ru
    'пианино',
    'рояль',
    // uk
    'піаніно',
    'рояль',
    // zh-CN
    '钢琴',
    '琴键',
  ];
}
