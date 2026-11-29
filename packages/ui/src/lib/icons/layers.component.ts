import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-layers',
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
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </svg>
  `,
})
export class LayersIconComponent extends IconComponentBase {
  static readonly slug = 'layers';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'layers',
    'stack',
    'levels',
    'design',
    'overlay',
    // ar
    'طبقات',
    'مستويات',
    // de
    'ebenen',
    'schichten',
    // el
    'στρώματα',
    'επίπεδα',
    // es-ES
    'capas',
    // fr-FR
    'calques',
    // he
    'שכבות',
    'רמות',
    // hi
    'परतें',
    'स्तर',
    // is
    'lög',
    'stig',
    // nl
    'lagen',
    'niveaus',
    // pl
    'warstwy',
    'stos',
    // pt-BR
    'camadas',
    'níveis',
    // ru
    'слои',
    'уровни',
    // uk
    'шари',
    'рівні',
    // zh-CN
    '图层',
    '层级',
  ];
}
