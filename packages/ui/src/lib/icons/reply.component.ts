import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-reply',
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
      <path d="m9 6-6 6 6 6" />
      <path d="M3 12h10a8 8 0 0 1 8 8" />
    </svg>
  `,
})
export class ReplyIconComponent extends IconComponentBase {
  static readonly slug = 'reply';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'reply',
    'respond',
    'answer',
    'message',
    'email',
    // ar
    'رد',
    // de
    'antworten',
    // el
    'απάντηση',
    // es-ES
    'responder',
    // fr-FR
    'répondre',
    // he
    'תשובה',
    // hi
    'जवाब',
    // is
    'svara',
    // nl
    'beantwoorden',
    // pl
    'odpowiedz',
    // pt-BR
    'responder',
    // ru
    'ответ',
    // uk
    'відповідь',
    // zh-CN
    '回复',
  ];
}
