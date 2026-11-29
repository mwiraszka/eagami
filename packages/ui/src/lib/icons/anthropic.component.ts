import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-anthropic',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[style.color]': "brand() ? '#D97757' : null" },
  template: `
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      width="100%"
      height="100%">
      <path
        d="M17.3041 3.541h-3.6718l6.696 16.918H24Zm-10.6082 0L0 20.459h3.7442l1.3693-3.5527h7.0052l1.3693 3.5528h3.7442L10.5363 3.5409Zm-.3712 10.2232 2.2914-5.9456 2.2914 5.9456Z" />
    </svg>
  `,
})
export class AnthropicIconComponent extends IconComponentBase {
  static readonly slug = 'anthropic';
  static readonly category: IconCategory = 'eagami';
  static readonly isBrand = true;
  static readonly tags: ReadonlyArray<string> = [
    // en
    'anthropic',
    'claude',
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
