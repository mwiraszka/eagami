import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-heatmap',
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
      <rect
        x="3"
        y="3"
        width="4"
        height="4"
        rx="1"
        fill="currentColor"
        opacity="0.3" />
      <rect
        x="10"
        y="3"
        width="4"
        height="4"
        rx="1"
        fill="currentColor"
        opacity="0.6" />
      <rect
        x="17"
        y="3"
        width="4"
        height="4"
        rx="1"
        fill="currentColor" />
      <rect
        x="3"
        y="10"
        width="4"
        height="4"
        rx="1"
        fill="currentColor"
        opacity="0.6" />
      <rect
        x="10"
        y="10"
        width="4"
        height="4"
        rx="1"
        fill="currentColor" />
      <rect
        x="17"
        y="10"
        width="4"
        height="4"
        rx="1"
        fill="currentColor"
        opacity="0.6" />
      <rect
        x="3"
        y="17"
        width="4"
        height="4"
        rx="1"
        fill="currentColor" />
      <rect
        x="10"
        y="17"
        width="4"
        height="4"
        rx="1"
        fill="currentColor"
        opacity="0.3" />
      <rect
        x="17"
        y="17"
        width="4"
        height="4"
        rx="1"
        fill="currentColor"
        opacity="0.3" />
    </svg>
  `,
})
export class HeatmapIconComponent extends IconComponentBase {
  static readonly slug = 'heatmap';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'heatmap',
    'heat',
    'map',
    'matrix',
    'density',
    'chart',
    'graph',
    'statistics',
    'analytics',
    // ar
    'خريطة حرارية',
    'إحصاءات',
    // de
    'heatmap',
    'statistik',
    // el
    'θερμικός χάρτης',
    'στατιστικά',
    // es-ES
    'mapa de calor',
    'estadísticas',
    // fr-FR
    'carte de chaleur',
    'statistiques',
    // he
    'מפת חום',
    'סטטיסטיקה',
    // hi
    'हीटमैप',
    'आँकड़े',
    // is
    'hitakort',
    'tölfræði',
    // nl
    'heatmap',
    'statistieken',
    // pl
    'mapa cieplna',
    'statystyki',
    // pt-BR
    'mapa de calor',
    'estatísticas',
    // ru
    'тепловая карта',
    'статистика',
    // uk
    'теплова карта',
    'статистика',
    // zh-CN
    '热力图',
    '统计',
  ];
}
