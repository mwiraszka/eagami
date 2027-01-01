import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-apple',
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
        d="M12 8.3c-1.5-1.1-3-1.4-4.5-1.1-2.7.6-4.2 2.9-4.2 5.8 0 4.3 2.7 8.7 5.6 8.7 1.3 0 2-.6 3.1-.6s1.8.6 3.1.6c2.9 0 5.6-4.4 5.6-8.7 0-2.9-1.5-5.2-4.2-5.8-1.5-.3-3 0-4.5 1.1z" />
      <path d="M12 8.3c0-3.6 1.6-6 4.8-6.3-.1 2.8-1.8 4.6-4.8 4.8" />
    </svg>
  `,
})
export class AppleIconComponent extends IconComponentBase {
  static readonly slug = 'apple';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'apple',
    'fruit',
    'food',
    'healthy',
    'snack',
    'orchard',
    // ar
    'تفاحة',
    'فاكهة',
    // de
    'apfel',
    'obst',
    // el
    'μήλο',
    'φρούτο',
    // es-ES
    'manzana',
    'fruta',
    // fr-FR
    'pomme',
    'fruit',
    // he
    'תפוח',
    'פרי',
    // hi
    'सेब',
    'फल',
    // is
    'epli',
    'ávöxtur',
    // nl
    'appel',
    'fruit',
    // pl
    'jabłko',
    'owoc',
    // pt-BR
    'maçã',
    'fruta',
    // ru
    'яблоко',
    'фрукт',
    // uk
    'яблуко',
    'фрукт',
    // zh-CN
    '苹果',
    '水果',
  ];
}
