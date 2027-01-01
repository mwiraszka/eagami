import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-chef-hat',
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
        d="M7 14.4a4.5 4.5 0 1 1 1.2-8.8 4.2 4.2 0 0 1 7.6 0A4.5 4.5 0 1 1 17 14.4V20a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1z" />
      <path d="M7 17.5h10" />
    </svg>
  `,
})
export class ChefHatIconComponent extends IconComponentBase {
  static readonly slug = 'chef-hat';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'chef',
    'hat',
    'cook',
    'cooking',
    'kitchen',
    'restaurant',
    'recipe',
    // ar
    'طاهٍ',
    'مطبخ',
    // de
    'kochmütze',
    'koch',
    // el
    'σκούφος σεφ',
    'μάγειρας',
    // es-ES
    'gorro de cocinero',
    'cocina',
    // fr-FR
    'toque',
    'cuisinier',
    // he
    'כובע שף',
    'טבח',
    // hi
    'शेफ़ की टोपी',
    'रसोइया',
    // is
    'kokkahúfa',
    'kokkur',
    // nl
    'koksmuts',
    'kok',
    // pl
    'czapka kucharska',
    'kucharz',
    // pt-BR
    'chapéu de chef',
    'cozinheiro',
    // ru
    'поварской колпак',
    'повар',
    // uk
    'кухарський ковпак',
    'кухар',
    // zh-CN
    '厨师帽',
    '厨师',
  ];
}
