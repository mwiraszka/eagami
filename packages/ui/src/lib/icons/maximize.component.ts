import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-maximize',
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
        d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
    </svg>
  `,
})
export class MaximizeIconComponent extends IconComponentBase {
  static readonly slug = 'maximize';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'maximize',
    'expand',
    'fullscreen',
    'enlarge',
    // ar
    'تكبير',
    'ملء الشاشة',
    // de
    'maximieren',
    'vollbild',
    // el
    'μεγιστοποίηση',
    'πλήρης οθόνη',
    // es-ES
    'maximizar',
    'pantalla completa',
    // fr-FR
    'agrandir',
    'plein écran',
    // he
    'הגדלה',
    'מסך מלא',
    // hi
    'बड़ा करें',
    'पूर्ण स्क्रीन',
    // is
    'hámarka',
    'allur skjárinn',
    // nl
    'maximaliseren',
    'volledig scherm',
    // pl
    'maksymalizuj',
    'pełny ekran',
    // pt-BR
    'maximizar',
    'tela cheia',
    // ru
    'развернуть',
    'полноэкранный режим',
    // uk
    'розгорнути',
    'повноекранний режим',
    // zh-CN
    '最大化',
    '全屏',
  ];
}
