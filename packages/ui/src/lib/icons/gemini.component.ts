import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-gemini',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[style.color]': "brand() ? '#8E75B2' : null" },
  template: `
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      width="100%"
      height="100%">
      <path
        d="M11.04 19.32Q12 21.51 12 24q0-2.49.93-4.68.96-2.19 2.58-3.81t3.81-2.55Q21.51 12 24 12q-2.49 0-4.68-.93a12.3 12.3 0 0 1-3.81-2.58 12.3 12.3 0 0 1-2.58-3.81Q12 2.49 12 0q0 2.49-.96 4.68-.93 2.19-2.55 3.81a12.3 12.3 0 0 1-3.81 2.58Q2.49 12 0 12q2.49 0 4.68.96 2.19.93 3.81 2.55t2.55 3.81" />
    </svg>
  `,
})
export class GeminiIconComponent extends IconComponentBase {
  static readonly slug = 'gemini';
  static readonly category: IconCategory = 'eagami';
  static readonly isBrand = true;
  static readonly tags: ReadonlyArray<string> = [
    // en
    'gemini',
    'google',
    'ai',
    'llm',
    // ar
    'ذكاء اصطناعي',
    // de
    'ki',
    'künstliche intelligenz',
    // el
    'τεχνητή νοημοσύνη',
    // es-ES
    'ia',
    'inteligencia artificial',
    // fr-FR
    'ia',
    'intelligence artificielle',
    // he
    'בינה מלאכותית',
    // hi
    'कृत्रिम बुद्धिमत्ता',
    // is
    'gervigreind',
    // nl
    'ai',
    'kunstmatige intelligentie',
    // pl
    'si',
    'sztuczna inteligencja',
    // pt-BR
    'ia',
    'inteligência artificial',
    // ru
    'ии',
    'искусственный интеллект',
    // uk
    'ші',
    'штучний інтелект',
    // zh-CN
    '人工智能',
  ];
  readonly brand = input<boolean>(false);
}
