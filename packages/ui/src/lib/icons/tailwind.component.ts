import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-tailwind',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[style.color]': "brand() ? '#06B6D4' : null" },
  template: `
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      width="100%"
      height="100%">
      <path
        d="M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z" />
    </svg>
  `,
})
export class TailwindIconComponent extends IconComponentBase {
  static readonly slug = 'tailwind';
  static readonly category: IconCategory = 'eagami';
  static readonly isBrand = true;
  static readonly tags: ReadonlyArray<string> = [
    // en
    'tailwind',
    'tailwindcss',
    'css',
    'framework',
    'styling',
    // ar
    'أوراق الأنماط',
    'تنسيق',
    // de
    'stylesheets',
    'styling',
    // el
    'φύλλα στυλ',
    'μορφοποίηση',
    // es-ES
    'hojas de estilo',
    'estilos',
    // fr-FR
    'feuilles de style',
    'mise en forme',
    // he
    'גיליונות סגנון',
    'עיצוב',
    // hi
    'स्टाइलशीट',
    'स्टाइलिंग',
    // is
    'stílsnið',
    'útlit',
    // nl
    'stylesheets',
    'opmaak',
    // pl
    'arkusze stylów',
    'style',
    // pt-BR
    'folhas de estilo',
    'estilização',
    // ru
    'таблицы стилей',
    'стили',
    // uk
    'таблиці стилів',
    'стилі',
    // zh-CN
    '样式表',
    '样式',
  ];
  readonly brand = input<boolean>(false);
}
