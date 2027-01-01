import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-fish',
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
        d="M2 12c2.4-3.7 5.6-5.5 8.8-5.5s5.8 1.8 7.2 5.5c-1.4 3.7-4 5.5-7.2 5.5S4.4 15.7 2 12z" />
      <path d="M18 12l4-4.5v9z" />
      <path d="M6.5 11.25h.01" />
      <path d="M10.5 9.5a5 5 0 0 1 0 5" />
    </svg>
  `,
})
export class FishIconComponent extends IconComponentBase {
  static readonly slug = 'fish';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'fish',
    'seafood',
    'food',
    'animal',
    'fishing',
    'aquarium',
    // ar
    'سمكة',
    'مأكولات بحرية',
    // de
    'fisch',
    'meeresfrüchte',
    // el
    'ψάρι',
    'θαλασσινά',
    // es-ES
    'pez',
    'pescado',
    // fr-FR
    'poisson',
    'fruits de mer',
    // he
    'דג',
    'פירות ים',
    // hi
    'मछली',
    'समुद्री भोजन',
    // is
    'fiskur',
    'sjávarfang',
    // nl
    'vis',
    'zeevruchten',
    // pl
    'ryba',
    'owoce morza',
    // pt-BR
    'peixe',
    'frutos do mar',
    // ru
    'рыба',
    'морепродукты',
    // uk
    'риба',
    'морепродукти',
    // zh-CN
    '鱼',
    '海鲜',
  ];
}
