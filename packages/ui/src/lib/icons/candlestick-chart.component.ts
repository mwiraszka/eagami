import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-candlestick-chart',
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
      <path d="M3 3v18h18" />
      <path d="M9 6v3" />
      <rect
        x="7"
        y="9"
        width="4"
        height="5"
        rx="1" />
      <path d="M9 14v3" />
      <path d="M17 3v2" />
      <rect
        x="15"
        y="5"
        width="4"
        height="6"
        rx="1" />
      <path d="M17 11v4" />
    </svg>
  `,
})
export class CandlestickChartIconComponent extends IconComponentBase {
  static readonly slug = 'candlestick-chart';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'candlestick-chart',
    'candlestick',
    'stocks',
    'trading',
    'chart',
    'graph',
    'statistics',
    'analytics',
    // ar
    'مخطط الشموع',
    'إحصاءات',
    // de
    'kerzendiagramm',
    'statistik',
    // el
    'γράφημα κεριών',
    'στατιστικά',
    // es-ES
    'gráfico de velas',
    'estadísticas',
    // fr-FR
    'graphique en chandeliers',
    'statistiques',
    // he
    'תרשים נרות',
    'סטטיסטיקה',
    // hi
    'कैंडलस्टिक चार्ट',
    'आँकड़े',
    // is
    'kertarit',
    'tölfræði',
    // nl
    'candlestickgrafiek',
    'statistieken',
    // pl
    'wykres świecowy',
    'statystyki',
    // pt-BR
    'gráfico de velas',
    'estatísticas',
    // ru
    'свечной график',
    'статистика',
    // uk
    'свічковий графік',
    'статистика',
    // zh-CN
    'k线图',
    '蜡烛图',
    '统计',
  ];
}
