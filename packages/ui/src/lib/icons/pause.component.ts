import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-pause',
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
        x="6"
        y="4"
        width="4"
        height="16" />
      <rect
        x="14"
        y="4"
        width="4"
        height="16" />
    </svg>
  `,
})
export class PauseIconComponent extends IconComponentBase {
  static readonly slug = 'pause';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'pause',
    'stop',
    'media',
    'player',
    'wait',
    'music',
    'audio',
    // ar
    'إيقاف مؤقت',
    // de
    'pause',
    // el
    'παύση',
    // es-ES
    'pausa',
    // fr-FR
    'pause',
    // he
    'השהיה',
    // hi
    'विराम',
    // is
    'hlé',
    // nl
    'pauze',
    // pl
    'pauza',
    'wstrzymaj',
    // pt-BR
    'pausa',
    // ru
    'пауза',
    // uk
    'пауза',
    // zh-CN
    '暂停',
  ];
}
