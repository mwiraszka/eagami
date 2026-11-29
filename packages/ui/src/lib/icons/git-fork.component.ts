import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-git-fork',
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
        cx="6"
        cy="5"
        r="3" />
      <circle
        cx="18"
        cy="5"
        r="3" />
      <circle
        cx="12"
        cy="19"
        r="3" />
      <path d="M6 8v1a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3V8" />
      <path d="M12 12v4" />
    </svg>
  `,
})
export class GitForkIconComponent extends IconComponentBase {
  static readonly slug = 'git-fork';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'git-fork',
    'fork',
    'git',
    'branch',
    'repository',
    'version control',
    // ar
    'تفرع',
    'مستودع',
    // de
    'fork',
    'repository',
    // el
    'διακλάδωση',
    'αποθετήριο',
    // es-ES
    'bifurcación',
    'repositorio',
    // fr-FR
    'dupliquer',
    'dépôt',
    // he
    'פיצול',
    'מאגר',
    // hi
    'फ़ोर्क',
    'रिपॉज़िटरी',
    // is
    'kvísl',
    'geymsla',
    // nl
    'fork',
    'repository',
    // pl
    'rozwidlenie',
    'repozytorium',
    // pt-BR
    'fork',
    'repositório',
    // ru
    'форк',
    'репозиторий',
    // uk
    'форк',
    'репозиторій',
    // zh-CN
    '分叉',
    '仓库',
  ];
}
