import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-egg',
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
      <path d="M12 2.5c3.7 0 7 6 7 11.5a7 7 0 0 1-14 0c0-5.5 3.3-11.5 7-11.5z" />
      <path d="M8.8 13.5c0-1.7.5-3.3 1.3-4.7" />
    </svg>
  `,
})
export class EggIconComponent extends IconComponentBase {
  static readonly slug = 'egg';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'egg',
    'breakfast',
    'food',
    'protein',
    'farm',
    // ar
    'بيضة',
    'فطور',
    // de
    'ei',
    'frühstück',
    // el
    'αυγό',
    'πρωινό',
    // es-ES
    'huevo',
    'desayuno',
    // fr-FR
    'œuf',
    'petit-déjeuner',
    // he
    'ביצה',
    'ארוחת בוקר',
    // hi
    'अंडा',
    'नाश्ता',
    // is
    'egg',
    'morgunmatur',
    // nl
    'ei',
    'ontbijt',
    // pl
    'jajko',
    'śniadanie',
    // pt-BR
    'ovo',
    'café da manhã',
    // ru
    'яйцо',
    'завтрак',
    // uk
    'яйце',
    'сніданок',
    // zh-CN
    '鸡蛋',
    '早餐',
  ];
}
