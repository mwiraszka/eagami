import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-tent',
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
      <path d="M12 4 2.5 20h19z" />
      <path d="m10.5 2 1.5 2 1.5-2" />
      <path d="m12 11-4.5 9" />
      <path d="m12 11 4.5 9" />
    </svg>
  `,
})
export class TentIconComponent extends IconComponentBase {
  static readonly slug = 'tent';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'tent',
    'camping',
    'outdoors',
    'campsite',
    'shelter',
    // ar
    'خيمة',
    // de
    'zelt',
    'camping',
    // el
    'σκηνή',
    // es-ES
    'tienda de campaña',
    // fr-FR
    'tente',
    'camping',
    // he
    'אוהל',
    // hi
    'तंबू',
    // is
    'tjald',
    // nl
    'tent',
    'kamperen',
    // pl
    'namiot',
    // pt-BR
    'barraca',
    // ru
    'палатка',
    // uk
    'намет',
    // zh-CN
    '帐篷',
  ];
}
