import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

/**
 * Alert circle icon (Feather outline).
 *
 * @remarks
 * The solid alert circle lives at `<ea-icon-alert-circle-2>` /
 * `AlertCircle2IconComponent`.
 */
@Component({
  selector: 'ea-icon-alert-circle',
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
        cx="12"
        cy="12"
        r="10" />
      <line
        x1="12"
        y1="8"
        x2="12"
        y2="12" />
      <line
        x1="12"
        y1="16"
        x2="12.01"
        y2="16" />
    </svg>
  `,
})
export class AlertCircleIconComponent extends IconComponentBase {
  static readonly slug = 'alert-circle';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'alert-circle',
    'alert',
    'circle',
    'warning',
    'caution',
    'notification',
    // ar
    'تنبيه',
    'انتباه',
    // de
    'warnung',
    'achtung',
    // el
    'ειδοποίηση',
    'προσοχή',
    // es-ES
    'alerta',
    'aviso',
    // fr-FR
    'alerte',
    'avertissement',
    // he
    'התראה',
    'זהירות',
    // hi
    'चेतावनी',
    'सावधान',
    // is
    'viðvörun',
    'athugið',
    // nl
    'waarschuwing',
    'let op',
    // pl
    'alarm',
    'ostrzeżenie',
    // pt-BR
    'alerta',
    'atenção',
    // ru
    'оповещение',
    'внимание',
    // uk
    'сповіщення',
    'увага',
    // zh-CN
    '提醒',
    '注意',
  ];
}
