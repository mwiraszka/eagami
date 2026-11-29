import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-search',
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
      <circle
        cx="11"
        cy="11"
        r="8" />
      <path d="m21 21-4.35-4.35" />
    </svg>
  `,
})
export class SearchIconComponent extends IconComponentBase {
  static readonly slug = 'search';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'search',
    'find',
    'magnify',
    'lookup',
    'query',
    // ar
    'بحث',
    'اعثر',
    // de
    'suche',
    'finden',
    // el
    'αναζήτηση',
    'βρες',
    // es-ES
    'buscar',
    'búsqueda',
    // fr-FR
    'recherche',
    'chercher',
    // he
    'חיפוש',
    'מצא',
    // hi
    'खोज',
    'ढूँढें',
    // is
    'leit',
    'finna',
    // nl
    'zoeken',
    'vinden',
    // pl
    'szukaj',
    'wyszukaj',
    // pt-BR
    'pesquisar',
    'encontrar',
    // ru
    'поиск',
    'найти',
    // uk
    'пошук',
    'знайти',
    // zh-CN
    '搜索',
    '查找',
  ];
}
