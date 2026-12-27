import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-stethoscope',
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
        cx="19"
        cy="10"
        r="2" />
      <path d="M5.5 3H4v5.5a5 5 0 0 0 10 0V3h-1.5" />
      <path d="M9 13.5V16a5 5 0 0 0 10 0v-4" />
    </svg>
  `,
})
export class StethoscopeIconComponent extends IconComponentBase {
  static readonly slug = 'stethoscope';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'stethoscope',
    'doctor',
    'health',
    'medical',
    'clinic',
    // ar
    'سماعة طبيب',
    // de
    'stethoskop',
    'arzt',
    // el
    'στηθοσκόπιο',
    // es-ES
    'estetoscopio',
    // fr-FR
    'stéthoscope',
    // he
    'סטטוסקופ',
    // hi
    'स्टेथोस्कोप',
    // is
    'hlustunarpípa',
    // nl
    'stethoscoop',
    // pl
    'stetoskop',
    // pt-BR
    'estetoscópio',
    // ru
    'стетоскоп',
    // uk
    'стетоскоп',
    // zh-CN
    '听诊器',
  ];
}
