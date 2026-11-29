import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-minimize',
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
        d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3" />
    </svg>
  `,
})
export class MinimizeIconComponent extends IconComponentBase {
  static readonly slug = 'minimize';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'minimize',
    'shrink',
    'reduce',
    'collapse',
    // ar
    'تصغير',
    'تقليص',
    // de
    'minimieren',
    'verkleinern',
    // el
    'ελαχιστοποίηση',
    'σμίκρυνση',
    // es-ES
    'minimizar',
    'reducir',
    // fr-FR
    'réduire',
    // he
    'מזעור',
    'הקטנה',
    // hi
    'छोटा करें',
    'घटाएँ',
    // is
    'lágmarka',
    'minnka',
    // nl
    'minimaliseren',
    'verkleinen',
    // pl
    'minimalizuj',
    'zmniejsz',
    // pt-BR
    'minimizar',
    'reduzir',
    // ru
    'свернуть',
    'уменьшить',
    // uk
    'згорнути',
    'зменшити',
    // zh-CN
    '最小化',
    '缩小',
  ];
}
