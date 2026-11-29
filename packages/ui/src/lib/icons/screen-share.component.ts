import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-screen-share',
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
      <path d="M12 3H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-3" />
      <path d="M8 21h8" />
      <path d="M12 17v4" />
      <path d="m16 9 6-6" />
      <path d="M17 3h5v5" />
    </svg>
  `,
})
export class ScreenShareIconComponent extends IconComponentBase {
  static readonly slug = 'screen-share';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'screen-share',
    'screen',
    'share',
    'present',
    'cast',
    'meeting',
    'video',
    // ar
    'مشاركة الشاشة',
    // de
    'bildschirmfreigabe',
    // el
    'κοινή χρήση οθόνης',
    // es-ES
    'compartir pantalla',
    // fr-FR
    "partage d'écran",
    // he
    'שיתוף מסך',
    // hi
    'स्क्रीन शेयर',
    // is
    'skjádeiling',
    // nl
    'scherm delen',
    // pl
    'udostępnianie ekranu',
    // pt-BR
    'compartilhar tela',
    // ru
    'демонстрация экрана',
    // uk
    'демонстрація екрана',
    // zh-CN
    '屏幕共享',
  ];
}
