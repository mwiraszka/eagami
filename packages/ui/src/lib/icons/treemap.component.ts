import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-treemap',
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
        width="18"
        height="18"
        rx="2" />
      <path d="M11 3v18" />
      <path d="M11 11h10" />
      <path d="M16 11v10" />
    </svg>
  `,
})
export class TreemapIconComponent extends IconComponentBase {
  static readonly slug = 'treemap';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'treemap',
    'hierarchy',
    'allocation',
    'chart',
    'graph',
    'statistics',
    'analytics',
    // ar
    'خريطة شجرية',
    'إحصاءات',
    // de
    'treemap',
    'statistik',
    // el
    'χάρτης δέντρου',
    'στατιστικά',
    // es-ES
    'mapa de árbol',
    'estadísticas',
    // fr-FR
    'carte proportionnelle',
    'statistiques',
    // he
    'מפת עץ',
    'סטטיסטיקה',
    // hi
    'ट्रीमैप',
    'आँकड़े',
    // is
    'trjákort',
    'tölfræði',
    // nl
    'treemap',
    'statistieken',
    // pl
    'mapa drzewa',
    'statystyki',
    // pt-BR
    'mapa de árvore',
    'estatísticas',
    // ru
    'древовидная карта',
    'статистика',
    // uk
    'деревоподібна карта',
    'статистика',
    // zh-CN
    '矩形树图',
    '统计',
  ];
}
