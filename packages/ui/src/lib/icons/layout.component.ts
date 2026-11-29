import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-layout',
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
        y="3"
        width="18"
        height="18"
        rx="2"
        ry="2" />
      <line
        x1="3"
        y1="9"
        x2="21"
        y2="9" />
      <line
        x1="9"
        y1="21"
        x2="9"
        y2="9" />
    </svg>
  `,
})
export class LayoutIconComponent extends IconComponentBase {
  static readonly slug = 'layout';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'layout',
    'grid',
    'design',
    'structure',
    'template',
    // ar
    'تخطيط',
    'تصميم',
    // de
    'layout',
    'design',
    // el
    'διάταξη',
    'σχέδιο',
    // es-ES
    'diseño',
    'plantilla',
    // fr-FR
    'mise en page',
    // he
    'פריסה',
    'עיצוב',
    // hi
    'लेआउट',
    'डिज़ाइन',
    // is
    'uppsetning',
    'hönnun',
    // nl
    'indeling',
    'ontwerp',
    // pl
    'układ',
    'szablon',
    // pt-BR
    'layout',
    'design',
    // ru
    'макет',
    'дизайн',
    // uk
    'макет',
    'дизайн',
    // zh-CN
    '布局',
    '设计',
  ];
}
