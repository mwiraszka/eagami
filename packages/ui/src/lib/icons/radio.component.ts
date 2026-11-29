import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-radio',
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
        r="2" />
      <path
        d="M16.24 7.76a6 6 0 0 1 0 8.49m-8.48-.01a6 6 0 0 1 0-8.49m11.31-2.82a10 10 0 0 1 0 14.14m-14.14 0a10 10 0 0 1 0-14.14" />
    </svg>
  `,
})
export class RadioIconComponent extends IconComponentBase {
  static readonly slug = 'radio';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'radio',
    'broadcast',
    'wireless',
    'signal',
    'music',
    'audio',
    // ar
    'راديو',
    'إشارة',
    // de
    'radio',
    'signal',
    // el
    'ραδιόφωνο',
    'σήμα',
    // es-ES
    'radio',
    'señal',
    // fr-FR
    'radio',
    'signal',
    // he
    'רדיו',
    'אות',
    // hi
    'रेडियो',
    'सिग्नल',
    // is
    'útvarp',
    'merki',
    // nl
    'radio',
    'signaal',
    // pl
    'radio',
    'sygnał',
    // pt-BR
    'rádio',
    'sinal',
    // ru
    'радио',
    'сигнал',
    // uk
    'радіо',
    'сигнал',
    // zh-CN
    '收音机',
    '信号',
  ];
}
