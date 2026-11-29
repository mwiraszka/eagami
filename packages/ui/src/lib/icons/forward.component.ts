import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-forward',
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
      <path d="m15 6 6 6-6 6" />
      <path d="M21 12H11a8 8 0 0 0-8 8" />
    </svg>
  `,
})
export class ForwardIconComponent extends IconComponentBase {
  static readonly slug = 'forward';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'forward',
    'send',
    'message',
    'email',
    'share',
    // ar
    'إعادة توجيه',
    // de
    'weiterleiten',
    // el
    'προώθηση',
    // es-ES
    'reenviar',
    // fr-FR
    'transférer',
    // he
    'העברה',
    // hi
    'आगे भेजें',
    // is
    'áframsenda',
    // nl
    'doorsturen',
    // pl
    'przekaż',
    // pt-BR
    'encaminhar',
    // ru
    'переслать',
    // uk
    'переслати',
    // zh-CN
    '转发',
  ];
}
