import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-exclamation-question-mark',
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
      <path d="M7 6v7.5" />
      <path d="M7 17.5h.01" />
      <path d="M14.5 8.5a2.5 2.5 0 1 1 3.7 2.2c-.9.6-1.2 1.2-1.2 2.5" />
      <path d="M17 17.5h.01" />
    </svg>
  `,
})
export class ExclamationQuestionMarkIconComponent extends IconComponentBase {
  static readonly slug = 'exclamation-question-mark';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'exclamation question mark',
    'interrobang',
    'interesting',
    'surprise',
    'chess',
    // ar
    'علامة تعجب واستفهام',
    // de
    'ausrufe- und fragezeichen',
    // el
    'θαυμαστικό και ερωτηματικό',
    // es-ES
    'signos de exclamación e interrogación',
    // fr-FR
    'point d’exclamation et d’interrogation',
    // he
    'סימן קריאה ושאלה',
    // hi
    'विस्मय और प्रश्नचिह्न',
    // is
    'upphrópunar- og spurningarmerki',
    // nl
    'uitroep- en vraagteken',
    // pl
    'wykrzyknik i znak zapytania',
    // pt-BR
    'exclamação e interrogação',
    // ru
    'восклицательный и вопросительный знак',
    // uk
    'знак оклику і питання',
    // zh-CN
    '感叹问号',
  ];
}
