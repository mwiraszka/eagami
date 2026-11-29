import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-exclamation-mark',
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
      <path d="M12 5v9.5" />
      <path d="M12 19.5h.01" />
    </svg>
  `,
})
export class ExclamationMarkIconComponent extends IconComponentBase {
  static readonly slug = 'exclamation-mark';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'exclamation mark',
    'exclamation',
    'alert',
    'important',
    'good move',
    'chess',
    // ar
    'علامة تعجب',
    // de
    'ausrufezeichen',
    // el
    'θαυμαστικό',
    // es-ES
    'signo de exclamación',
    // fr-FR
    'point d’exclamation',
    // he
    'סימן קריאה',
    // hi
    'विस्मयादिबोधक चिह्न',
    // is
    'upphrópunarmerki',
    // nl
    'uitroepteken',
    // pl
    'wykrzyknik',
    // pt-BR
    'ponto de exclamação',
    // ru
    'восклицательный знак',
    // uk
    'знак оклику',
    // zh-CN
    '感叹号',
  ];
}
