import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-glasses',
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
        cy="15"
        r="4" />
      <circle
        cx="18"
        cy="15"
        r="4" />
      <path d="M10 14.5c1.2-.9 2.8-.9 4 0" />
      <path d="M2.3 13.5 5 6.2C5.4 5.3 6.3 4.9 7.2 5.2" />
      <path d="M21.7 13.5 19 6.2c-.4-.9-1.3-1.3-2.2-1" />
    </svg>
  `,
})
export class GlassesIconComponent extends IconComponentBase {
  static readonly slug = 'glasses';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'glasses',
    'spectacles',
    'eyewear',
    'reading',
    'vision',
    // ar
    'نظارات',
    // de
    'brille',
    // el
    'γυαλιά',
    // es-ES
    'gafas',
    // fr-FR
    'lunettes',
    // he
    'משקפיים',
    // hi
    'चश्मा',
    // is
    'gleraugu',
    // nl
    'bril',
    // pl
    'okulary',
    // pt-BR
    'óculos',
    // ru
    'очки',
    // uk
    'окуляри',
    // zh-CN
    '眼镜',
  ];
}
