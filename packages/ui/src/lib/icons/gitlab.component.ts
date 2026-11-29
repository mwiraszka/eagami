import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-gitlab',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[style.color]': "brand() ? '#FC6D26' : null" },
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
        d="M22.65 14.39L12 22.13 1.35 14.39a.84.84 0 0 1-.3-.94l1.22-3.78 2.44-7.51A.42.42 0 0 1 4.82 2a.43.43 0 0 1 .58 0 .42.42 0 0 1 .11.18l2.44 7.49h8.1l2.44-7.51A.42.42 0 0 1 18.6 2a.43.43 0 0 1 .58 0 .42.42 0 0 1 .11.18l2.44 7.51L23 13.45a.84.84 0 0 1-.35.94z" />
    </svg>
  `,
})
export class GitlabIconComponent extends IconComponentBase {
  static readonly slug = 'gitlab';
  static readonly category: IconCategory = 'feather';
  static readonly isBrand = true;
  static readonly tags: ReadonlyArray<string> = [
    // en
    'gitlab',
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
  readonly brand = input<boolean>(false);
}
