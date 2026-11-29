import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-shield-alert',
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
      <path d="M12 7.5v5" />
      <path d="M12 16h.01" />
    </svg>
  `,
})
export class ShieldAlertIconComponent extends IconComponentBase {
  static readonly slug = 'shield-alert';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'shield-alert',
    'shield',
    'security',
    'warning',
    'risk',
    // ar
    'درع',
    'تحذير',
    // de
    'schild',
    'warnung',
    // el
    'ασπίδα',
    'προειδοποίηση',
    // es-ES
    'escudo',
    'alerta',
    // fr-FR
    'bouclier',
    'alerte',
    // he
    'מגן',
    'אזהרה',
    // hi
    'ढाल',
    'चेतावनी',
    // is
    'skjöldur',
    'viðvörun',
    // nl
    'schild',
    'waarschuwing',
    // pl
    'tarcza',
    'ostrzeżenie',
    // pt-BR
    'escudo',
    'aviso',
    // ru
    'щит',
    'предупреждение',
    // uk
    'щит',
    'попередження',
    // zh-CN
    '盾牌',
    '警告',
  ];
}
