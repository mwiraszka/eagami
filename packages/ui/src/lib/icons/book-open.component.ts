import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-book-open',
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
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  `,
})
export class BookOpenIconComponent extends IconComponentBase {
  static readonly slug = 'book-open';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'book-open',
    'book',
    'open',
    'read',
    'literature',
    'study',
    // ar
    'كتاب',
    'مفتوح',
    // de
    'buch',
    'offen',
    // el
    'βιβλίο',
    'ανοιχτό',
    // es-ES
    'libro',
    'abierto',
    // fr-FR
    'livre',
    'ouvert',
    // he
    'ספר',
    'פתוח',
    // hi
    'किताब',
    'खुली',
    // is
    'bók',
    'opin',
    // nl
    'boek',
    'open',
    // pl
    'książka',
    'otwarta',
    // pt-BR
    'livro',
    'aberto',
    // ru
    'книга',
    'открытая',
    // uk
    'книга',
    'відкрита',
    // zh-CN
    '书',
    '打开',
  ];
}
