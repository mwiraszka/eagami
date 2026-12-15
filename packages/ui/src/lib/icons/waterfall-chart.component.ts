import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-waterfall-chart',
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
      <path d="M4.5 20v-4" />
      <path d="M9.5 14v-4" />
      <path d="M14.5 8V5" />
      <path d="M19.5 20V5" />
    </svg>
  `,
})
export class WaterfallChartIconComponent extends IconComponentBase {
  static readonly slug = 'waterfall-chart';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'waterfall-chart',
    'waterfall',
    'bridge',
    'cash flow',
    'chart',
    'graph',
    'statistics',
    'analytics',
    // ar
    'مخطط شلالي',
    'إحصاءات',
    // de
    'wasserfalldiagramm',
    'statistik',
    // el
    'γράφημα καταρράκτη',
    'στατιστικά',
    // es-ES
    'gráfico de cascada',
    'estadísticas',
    // fr-FR
    'graphique en cascade',
    'statistiques',
    // he
    'תרשים מפל',
    'סטטיסטיקה',
    // hi
    'वॉटरफ़ॉल चार्ट',
    'आँकड़े',
    // is
    'fossrit',
    'tölfræði',
    // nl
    'watervaldiagram',
    'statistieken',
    // pl
    'wykres kaskadowy',
    'statystyki',
    // pt-BR
    'gráfico de cascata',
    'estatísticas',
    // ru
    'каскадная диаграмма',
    'статистика',
    // uk
    'каскадна діаграма',
    'статистика',
    // zh-CN
    '瀑布图',
    '统计',
  ];
}
