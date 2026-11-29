import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

/**
 * Figma icon (Feather outline).
 *
 * @remarks
 * The brand-filled Figma mark lives at `<ea-icon-figma-2>` /
 * `Figma2IconComponent`.
 */
@Component({
  selector: 'ea-icon-figma',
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
      <path d="M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5z" />
      <path d="M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2z" />
      <path d="M12 12.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 1 1-7 0z" />
      <path d="M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0z" />
      <path d="M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5z" />
    </svg>
  `,
})
export class FigmaIconComponent extends IconComponentBase {
  static readonly slug = 'figma';
  static readonly category: IconCategory = 'feather';
  static readonly isBrand = true;
  static readonly tags: ReadonlyArray<string> = [
    // en
    'figma',
    'design',
    'ui',
    'tool',
    // ar
    'تصميم',
    'أداة',
    // de
    'design',
    'werkzeug',
    // el
    'σχεδιασμός',
    'εργαλείο',
    // es-ES
    'diseño',
    'herramienta',
    // fr-FR
    'design',
    'outil',
    // he
    'עיצוב',
    'כלי',
    // hi
    'डिज़ाइन',
    'टूल',
    // is
    'hönnun',
    'verkfæri',
    // nl
    'ontwerp',
    'tool',
    // pl
    'projektowanie',
    'narzędzie',
    // pt-BR
    'design',
    'ferramenta',
    // ru
    'дизайн',
    'инструмент',
    // uk
    'дизайн',
    'інструмент',
    // zh-CN
    '设计',
    '工具',
  ];
}
