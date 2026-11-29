import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-bar-chart-2',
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
      <line
        x1="18"
        y1="20"
        x2="18"
        y2="10" />
      <line
        x1="12"
        y1="20"
        x2="12"
        y2="4" />
      <line
        x1="6"
        y1="20"
        x2="6"
        y2="14" />
    </svg>
  `,
})
export class BarChart2IconComponent extends IconComponentBase {
  static readonly slug = 'bar-chart-2';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'bar-chart-2',
    'bar',
    'chart',
    '2',
    'graph',
    'statistics',
    'analytics',
    // ar
    'رسم بياني',
    'إحصاءات',
    // de
    'diagramm',
    'statistik',
    // el
    'γράφημα',
    'στατιστικά',
    // es-ES
    'gráfico',
    'estadísticas',
    // fr-FR
    'graphique',
    // he
    'תרשים',
    'סטטיסטיקה',
    // hi
    'चार्ट',
    'आँकड़े',
    // is
    'graf',
    'tölfræði',
    // nl
    'grafiek',
    'statistieken',
    // pl
    'wykres',
    'statystyki',
    // pt-BR
    'gráfico',
    'estatísticas',
    // ru
    'график',
    'статистика',
    // uk
    'графік',
    'статистика',
    // zh-CN
    '图表',
    '统计',
  ];
}
