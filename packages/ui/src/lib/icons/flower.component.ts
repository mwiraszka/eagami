import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-flower',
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
      <path d="m6 3 3 2.5L12 2l3 3.5L18 3v5a6 6 0 0 1-12 0z" />
      <path d="M12 14v8" />
      <path d="M12 22c0-3.3 2.2-5.5 6-5.5 0 3.3-2.2 5.5-6 5.5z" />
      <path d="M12 22c0-3.3-2.2-5.5-6-5.5 0 3.3 2.2 5.5 6 5.5z" />
    </svg>
  `,
})
export class FlowerIconComponent extends IconComponentBase {
  static readonly slug = 'flower';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'flower',
    'tulip',
    'plant',
    'garden',
    'spring',
    // ar
    'زهرة',
    // de
    'blume',
    'tulpe',
    // el
    'λουλούδι',
    // es-ES
    'flor',
    // fr-FR
    'fleur',
    // he
    'פרח',
    // hi
    'फूल',
    // is
    'blóm',
    // nl
    'bloem',
    // pl
    'kwiat',
    // pt-BR
    'flor',
    // ru
    'цветок',
    // uk
    'квітка',
    // zh-CN
    '花',
  ];
}
