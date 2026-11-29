import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-stop-circle',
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
      <rect
        x="9"
        y="9"
        width="6"
        height="6" />
    </svg>
  `,
})
export class StopCircleIconComponent extends IconComponentBase {
  static readonly slug = 'stop-circle';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'stop-circle',
    'stop',
    'circle',
    'media',
    'player',
    'end',
    'music',
    'audio',
    // ar
    'إيقاف',
    'نهاية',
    // de
    'stopp',
    'ende',
    // el
    'σταμάτημα',
    'τέλος',
    // es-ES
    'detener',
    'parar',
    // fr-FR
    'arrêter',
    // he
    'עצירה',
    'סיום',
    // hi
    'रोकें',
    'अंत',
    // is
    'stöðva',
    'endir',
    // nl
    'stoppen',
    'einde',
    // pl
    'zatrzymaj',
    'stop',
    // pt-BR
    'parar',
    'fim',
    // ru
    'стоп',
    'конец',
    // uk
    'стоп',
    'кінець',
    // zh-CN
    '停止',
    '结束',
  ];
}
