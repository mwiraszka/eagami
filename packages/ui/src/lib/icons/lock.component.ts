import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-lock',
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
      <rect
        x="3"
        y="11"
        width="18"
        height="11"
        rx="2"
        ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  `,
})
export class LockIconComponent extends IconComponentBase {
  static readonly slug = 'lock';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'lock',
    'secure',
    'password',
    'private',
    'closed',
    // ar
    'قفل',
    'آمن',
    // de
    'schloss',
    'sicher',
    // el
    'κλειδαριά',
    'ασφαλές',
    // es-ES
    'candado',
    'cerrado',
    // fr-FR
    'verrou',
    'cadenas',
    // he
    'מנעול',
    'מאובטח',
    // hi
    'ताला',
    'सुरक्षित',
    // is
    'lás',
    'öruggt',
    // nl
    'slot',
    'veilig',
    // pl
    'kłódka',
    'zamknij',
    // pt-BR
    'cadeado',
    'seguro',
    // ru
    'замок',
    'безопасно',
    // uk
    'замок',
    'безпечно',
    // zh-CN
    '锁',
    '安全',
  ];
}
