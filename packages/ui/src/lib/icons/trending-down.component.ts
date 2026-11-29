import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-trending-down',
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
      <polyline points="23 18 13.5 8.5 8.5 13.5 1 6" />
      <polyline points="17 18 23 18 23 12" />
    </svg>
  `,
})
export class TrendingDownIconComponent extends IconComponentBase {
  static readonly slug = 'trending-down';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'trending-down',
    'trending',
    'down',
    'decrease',
    'graph',
    'arrow',
    'statistics',
    // ar
    'اتجاه',
    'هبوط',
    // de
    'trend',
    'fallend',
    // el
    'τάση',
    'κάτω',
    // es-ES
    'tendencia',
    'bajada',
    // fr-FR
    'tendance',
    'baisse',
    // he
    'מגמה',
    'ירידה',
    // hi
    'रुझान',
    'गिरावट',
    // is
    'þróun',
    'lækkun',
    // nl
    'trend',
    'dalend',
    // pl
    'trend',
    'spadek',
    // pt-BR
    'tendência',
    'queda',
    // ru
    'тренд',
    'вниз',
    // uk
    'тренд',
    'вниз',
    // zh-CN
    '趋势',
    '下降',
  ];
}
