import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-shield',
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
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  `,
})
export class ShieldIconComponent extends IconComponentBase {
  static readonly slug = 'shield';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'shield',
    'security',
    'protect',
    'safe',
    'guard',
    // ar
    'درع',
    'حماية',
    // de
    'schild',
    'schutz',
    // el
    'ασπίδα',
    'προστασία',
    // es-ES
    'escudo',
    'seguridad',
    // fr-FR
    'bouclier',
    'protection',
    // he
    'מגן',
    'הגנה',
    // hi
    'ढाल',
    'सुरक्षा',
    // is
    'skjöldur',
    'vernd',
    // nl
    'schild',
    'bescherming',
    // pl
    'tarcza',
    'ochrona',
    // pt-BR
    'escudo',
    'proteção',
    // ru
    'щит',
    'защита',
    // uk
    'щит',
    'захист',
    // zh-CN
    '盾牌',
    '保护',
  ];
}
