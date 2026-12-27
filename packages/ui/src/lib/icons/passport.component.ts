import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-passport',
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
        x="4"
        y="2"
        width="16"
        height="20"
        rx="2" />
      <circle
        cx="12"
        cy="9.5"
        r="3.5" />
      <path d="M8.5 17.5h7" />
    </svg>
  `,
})
export class PassportIconComponent extends IconComponentBase {
  static readonly slug = 'passport';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'passport',
    'travel',
    'identity',
    'border',
    'document',
    // ar
    'جواز سفر',
    // de
    'reisepass',
    // el
    'διαβατήριο',
    // es-ES
    'pasaporte',
    // fr-FR
    'passeport',
    // he
    'דרכון',
    // hi
    'पासपोर्ट',
    // is
    'vegabréf',
    // nl
    'paspoort',
    // pl
    'paszport',
    // pt-BR
    'passaporte',
    // ru
    'паспорт',
    // uk
    'паспорт',
    // zh-CN
    '护照',
  ];
}
