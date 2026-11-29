import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

/**
 * GitHub icon (Feather outline).
 *
 * @remarks
 * The brand-filled GitHub mark lives at `<ea-icon-github-2>` /
 * `Github2IconComponent`.
 */
@Component({
  selector: 'ea-icon-github',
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
        d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  `,
})
export class GithubIconComponent extends IconComponentBase {
  static readonly slug = 'github';
  static readonly category: IconCategory = 'feather';
  static readonly isBrand = true;
  static readonly tags: ReadonlyArray<string> = [
    // en
    'github',
    'git',
    'repository',
    'repo',
    'source code',
    'version control',
    // ar
    'مستودع',
    'شيفرة مصدرية',
    // de
    'repository',
    'quellcode',
    // el
    'αποθετήριο',
    'πηγαίος κώδικας',
    // es-ES
    'repositorio',
    'código fuente',
    // fr-FR
    'dépôt',
    'code source',
    // he
    'מאגר',
    'קוד מקור',
    // hi
    'रिपॉज़िटरी',
    'सोर्स कोड',
    // is
    'geymsla',
    'frumkóði',
    // nl
    'repository',
    'broncode',
    // pl
    'repozytorium',
    'kod źródłowy',
    // pt-BR
    'repositório',
    'código-fonte',
    // ru
    'репозиторий',
    'исходный код',
    // uk
    'репозиторій',
    'вихідний код',
    // zh-CN
    '代码仓库',
    '源代码',
  ];
}
