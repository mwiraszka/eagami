import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-book',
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
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  `,
})
export class BookIconComponent extends IconComponentBase {
  static readonly slug = 'book';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'book',
    'read',
    'library',
    'literature',
    'study',
    // ar
    'كتاب',
    'قراءة',
    // de
    'buch',
    'lesen',
    // el
    'βιβλίο',
    'ανάγνωση',
    // es-ES
    'libro',
    'leer',
    // fr-FR
    'livre',
    'lecture',
    // he
    'ספר',
    'קריאה',
    // hi
    'किताब',
    'पढ़ना',
    // is
    'bók',
    'lestur',
    // nl
    'boek',
    'lezen',
    // pl
    'książka',
    'czytać',
    // pt-BR
    'livro',
    'leitura',
    // ru
    'книга',
    'чтение',
    // uk
    'книга',
    'читання',
    // zh-CN
    '书',
    '阅读',
  ];
}
