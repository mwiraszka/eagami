import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

/**
 * Solid alert circle (Eagami filled).
 *
 * @remarks
 * The Feather outline lives at `<ea-icon-alert-circle>` /
 * `AlertCircleIconComponent`.
 */
@Component({
  selector: 'ea-icon-alert-circle-2',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      width="100%"
      height="100%">
      <path
        d="M12 1.5a10.5 10.5 0 1 0 0 21A10.5 10.5 0 0 0 12 1.5zm-1.125 6a1.125 1.125 0 0 1 2.25 0v5.25a1.125 1.125 0 0 1-2.25 0V7.5zm1.125 9.75a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z" />
    </svg>
  `,
})
export class AlertCircle2IconComponent extends IconComponentBase {
  static readonly slug = 'alert-circle-2';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'alert-circle-2',
    'alert',
    'circle',
    'warning',
    'caution',
    'notification',
    'solid',
    'filled',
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
