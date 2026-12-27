import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-handshake',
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
      <path d="m2 7 3.5-2 3.5 1" />
      <path
        d="M22 7l-3.5-2L13 6.2 8.7 10.5a1.6 1.6 0 0 0 2.2 2.3L13.5 10.5l5.3 5a1.5 1.5 0 0 1-2.1 2.1" />
      <path d="m16.7 17.6-2-2" />
      <path d="m16.7 17.6a1.5 1.5 0 0 1-2.2 2l-2-1.9" />
      <path d="M14.5 19.6a1.5 1.5 0 0 1-2.2.1L4.5 14.5 2 14" />
      <path d="m18.8 15.5 3.2-1.5" />
    </svg>
  `,
})
export class HandshakeIconComponent extends IconComponentBase {
  static readonly slug = 'handshake';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'handshake',
    'agreement',
    'partnership',
    'deal',
    'welcome',
    // ar
    'مصافحة',
    // de
    'handschlag',
    'vereinbarung',
    // el
    'χειραψία',
    // es-ES
    'apretón de manos',
    // fr-FR
    'poignée de main',
    // he
    'לחיצת יד',
    // hi
    'हाथ मिलाना',
    // is
    'handaband',
    // nl
    'handdruk',
    // pl
    'uścisk dłoni',
    // pt-BR
    'aperto de mão',
    // ru
    'рукопожатие',
    // uk
    'рукостискання',
    // zh-CN
    '握手',
  ];
}
