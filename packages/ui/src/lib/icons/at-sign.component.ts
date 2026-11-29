import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-at-sign',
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
        cx="12"
        cy="12"
        r="4" />
      <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94" />
    </svg>
  `,
})
export class AtSignIconComponent extends IconComponentBase {
  static readonly slug = 'at-sign';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'at-sign',
    'at',
    'sign',
    'email',
    'mention',
    // ar
    'علامة آت',
    'بريد',
    // de
    'at-zeichen',
    'e-mail',
    // el
    'παπάκι',
    // es-ES
    'arroba',
    // fr-FR
    'arobase',
    // he
    'שטרודל',
    'דואר',
    // hi
    'एट चिह्न',
    'ईमेल',
    // is
    'att-merki',
    'tölvupóstur',
    // nl
    'apenstaartje',
    'e-mail',
    // pl
    'małpa',
    // pt-BR
    'arroba',
    'e-mail',
    // ru
    'собака',
    'почта',
    // uk
    'равлик',
    'пошта',
    // zh-CN
    '艾特',
    '邮箱',
  ];
}
