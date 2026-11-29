import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-codesandbox',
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
        d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      <polyline points="7.5 4.21 12 6.81 16.5 4.21" />
      <polyline points="7.5 19.79 7.5 14.6 3 12" />
      <polyline points="21 12 16.5 14.6 16.5 19.79" />
      <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
      <line
        x1="12"
        y1="22.08"
        x2="12"
        y2="12" />
    </svg>
  `,
})
export class CodesandboxIconComponent extends IconComponentBase {
  static readonly slug = 'codesandbox';
  static readonly category: IconCategory = 'feather';
  static readonly isBrand = true;
  static readonly tags: ReadonlyArray<string> = [
    // en
    'codesandbox',
    'sandbox',
    'code',
    'editor',
    'frontend',
    // ar
    'كود',
    'بيئة تجريبية',
    // de
    'code',
    'sandbox',
    // el
    'κώδικας',
    'δοκιμαστικό περιβάλλον',
    // es-ES
    'código',
    'entorno de pruebas',
    // fr-FR
    'code',
    'bac à sable',
    // he
    'קוד',
    'ארגז חול',
    // hi
    'कोड',
    'सैंडबॉक्स',
    // is
    'kóði',
    'sandkassi',
    // nl
    'code',
    'sandbox',
    // pl
    'kod',
    'piaskownica',
    // pt-BR
    'código',
    'sandbox',
    // ru
    'код',
    'песочница',
    // uk
    'код',
    'пісочниця',
    // zh-CN
    '代码',
    '沙盒',
  ];
}
