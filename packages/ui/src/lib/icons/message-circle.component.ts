import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-message-circle',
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
      <path
        d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  `,
})
export class MessageCircleIconComponent extends IconComponentBase {
  static readonly slug = 'message-circle';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'message-circle',
    'message',
    'circle',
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
