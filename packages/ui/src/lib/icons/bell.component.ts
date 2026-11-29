import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-bell',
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
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  `,
})
export class BellIconComponent extends IconComponentBase {
  static readonly slug = 'bell';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'bell',
    'notification',
    'alert',
    'ring',
    'reminder',
    // ar
    'جرس',
    'إشعار',
    // de
    'glocke',
    'benachrichtigung',
    // el
    'καμπάνα',
    'ειδοποίηση',
    // es-ES
    'campana',
    'notificación',
    // fr-FR
    'cloche',
    'notification',
    // he
    'פעמון',
    'התראה',
    // hi
    'घंटी',
    'सूचना',
    // is
    'bjalla',
    'tilkynning',
    // nl
    'bel',
    'melding',
    // pl
    'dzwonek',
    'powiadomienie',
    // pt-BR
    'sino',
    'notificação',
    // ru
    'колокольчик',
    'уведомление',
    // uk
    'дзвоник',
    'сповіщення',
    // zh-CN
    '铃铛',
    '通知',
  ];
}
