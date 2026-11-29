import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-framer',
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
      <path d="M5 16V9h14V2H5l14 14h-7m-7 0l7 7v-7m-7 0h7" />
    </svg>
  `,
})
export class FramerIconComponent extends IconComponentBase {
  static readonly slug = 'framer';
  static readonly category: IconCategory = 'feather';
  static readonly isBrand = true;
  static readonly tags: ReadonlyArray<string> = [
    // en
    'framer',
    'design',
    'prototype',
    'ui',
    'tool',
    'animation',
    'motion',
    'web',
    // ar
    'نموذج أولي',
    'رسوم متحركة',
    // de
    'prototyp',
    'animation',
    // el
    'πρωτότυπο',
    'κίνηση',
    // es-ES
    'prototipo',
    'animación',
    // fr-FR
    'prototype',
    'animation',
    // he
    'אב טיפוס',
    'הנפשה',
    // hi
    'प्रोटोटाइप',
    'एनिमेशन',
    // is
    'frumgerð',
    'hreyfimynd',
    // nl
    'prototype',
    'animatie',
    // pl
    'prototyp',
    'animacja',
    // pt-BR
    'protótipo',
    'animação',
    // ru
    'прототип',
    'анимация',
    // uk
    'прототип',
    'анімація',
    // zh-CN
    '原型',
    '动画',
  ];
}
