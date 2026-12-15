import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-area-chart',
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
      <path d="M7 17v-4l4-4 3 3 5-6v11z" />
    </svg>
  `,
})
export class AreaChartIconComponent extends IconComponentBase {
  static readonly slug = 'area-chart';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'area-chart',
    'area',
    'chart',
    'graph',
    'statistics',
    'analytics',
    // ar
    'مخطط مساحي',
    'إحصاءات',
    // de
    'flächendiagramm',
    'statistik',
    // el
    'γράφημα περιοχής',
    'στατιστικά',
    // es-ES
    'gráfico de áreas',
    'estadísticas',
    // fr-FR
    'graphique en aires',
    'statistiques',
    // he
    'תרשים שטח',
    'סטטיסטיקה',
    // hi
    'एरिया चार्ट',
    'आँकड़े',
    // is
    'svæðarit',
    'tölfræði',
    // nl
    'vlakdiagram',
    'statistieken',
    // pl
    'wykres warstwowy',
    'statystyki',
    // pt-BR
    'gráfico de área',
    'estatísticas',
    // ru
    'диаграмма с областями',
    'статистика',
    // uk
    'діаграма з областями',
    'статистика',
    // zh-CN
    '面积图',
    '统计',
  ];
}
