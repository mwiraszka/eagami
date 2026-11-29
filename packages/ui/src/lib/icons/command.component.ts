import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-command',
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
        d="M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3H6a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
    </svg>
  `,
})
export class CommandIconComponent extends IconComponentBase {
  static readonly slug = 'command';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'command',
    'keyboard',
    'shortcut',
    'cmd',
    'mac',
    // ar
    'أمر',
    'لوحة المفاتيح',
    // de
    'befehl',
    'tastatur',
    // el
    'εντολή',
    'πληκτρολόγιο',
    // es-ES
    'comando',
    // fr-FR
    'commande',
    // he
    'פקודה',
    'מקלדת',
    // hi
    'कमांड',
    'कीबोर्ड',
    // is
    'skipun',
    'lyklaborð',
    // nl
    'opdracht',
    'toetsenbord',
    // pl
    'komenda',
    'klawisz',
    // pt-BR
    'comando',
    'teclado',
    // ru
    'команда',
    'клавиатура',
    // uk
    'команда',
    'клавіатура',
    // zh-CN
    '命令',
    '键盘',
  ];
}
