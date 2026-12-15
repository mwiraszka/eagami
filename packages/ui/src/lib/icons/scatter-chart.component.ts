import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-scatter-chart',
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
      <circle
        cx="8"
        cy="16"
        r="1" />
      <circle
        cx="10.5"
        cy="10.5"
        r="1" />
      <circle
        cx="14.5"
        cy="14.5"
        r="1" />
      <circle
        cx="15.5"
        cy="7.5"
        r="1" />
      <circle
        cx="20"
        cy="10.5"
        r="1" />
    </svg>
  `,
})
export class ScatterChartIconComponent extends IconComponentBase {
  static readonly slug = 'scatter-chart';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'scatter-chart',
    'scatter',
    'plot',
    'bubble',
    'correlation',
    'chart',
    'graph',
    'statistics',
    'analytics',
    // ar
    'مخطط مبعثر',
    'إحصاءات',
    // de
    'streudiagramm',
    'statistik',
    // el
    'διάγραμμα διασποράς',
    'στατιστικά',
    // es-ES
    'gráfico de dispersión',
    'estadísticas',
    // fr-FR
    'nuage de points',
    'statistiques',
    // he
    'תרשים פיזור',
    'סטטיסטיקה',
    // hi
    'स्कैटर चार्ट',
    'आँकड़े',
    // is
    'dreifirit',
    'tölfræði',
    // nl
    'spreidingsdiagram',
    'statistieken',
    // pl
    'wykres punktowy',
    'statystyki',
    // pt-BR
    'gráfico de dispersão',
    'estatísticas',
    // ru
    'точечная диаграмма',
    'статистика',
    // uk
    'точкова діаграма',
    'статистика',
    // zh-CN
    '散点图',
    '统计',
  ];
}
