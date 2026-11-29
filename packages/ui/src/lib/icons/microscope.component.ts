import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-microscope',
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
        x="8"
        y="2"
        width="4"
        height="10"
        rx="1" />
      <path d="M10 12v2.5" />
      <path d="M6 17h8" />
      <path d="M12 5a8.5 8.5 0 0 1 4 16" />
      <path d="M4 21h16" />
    </svg>
  `,
})
export class MicroscopeIconComponent extends IconComponentBase {
  static readonly slug = 'microscope';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'microscope',
    'science',
    'lab',
    'biology',
    'research',
    'analysis',
    // ar
    'مجهر',
    // de
    'mikroskop',
    // el
    'μικροσκόπιο',
    // es-ES
    'microscopio',
    // fr-FR
    'microscope',
    // he
    'מיקרוסקופ',
    // hi
    'सूक्ष्मदर्शी',
    // is
    'smásjá',
    // nl
    'microscoop',
    // pl
    'mikroskop',
    // pt-BR
    'microscópio',
    // ru
    'микроскоп',
    // uk
    'мікроскоп',
    // zh-CN
    '显微镜',
  ];
}
