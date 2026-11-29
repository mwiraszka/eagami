import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-message-square',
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
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  `,
})
export class MessageSquareIconComponent extends IconComponentBase {
  static readonly slug = 'message-square';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'message-square',
    'message',
    'square',
    'chat',
    'comment',
    'bubble',
    'talk',
    // ar
    'رسالة',
    'دردشة',
    // de
    'nachricht',
    'chat',
    // el
    'μήνυμα',
    'συνομιλία',
    // es-ES
    'mensaje',
    'comentario',
    // fr-FR
    'messagerie',
    // he
    'הודעה',
    "צ'אט",
    // hi
    'संदेश',
    'चैट',
    // is
    'skilaboð',
    'spjall',
    // nl
    'bericht',
    'chat',
    // pl
    'wiadomość',
    'czat',
    // pt-BR
    'mensagem',
    'bate-papo',
    // ru
    'сообщение',
    'чат',
    // uk
    'повідомлення',
    'чат',
    // zh-CN
    '消息',
    '聊天',
  ];
}
