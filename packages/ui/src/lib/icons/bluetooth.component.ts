import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-bluetooth',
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
      <polyline points="6.5 6.5 17.5 17.5 12 23 12 1 17.5 6.5 6.5 17.5" />
    </svg>
  `,
})
export class BluetoothIconComponent extends IconComponentBase {
  static readonly slug = 'bluetooth';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'bluetooth',
    'wireless',
    'connection',
    'connect',
    // ar
    'لاسلكي',
    'اتصال',
    // de
    'kabellos',
    'verbindung',
    // el
    'ασύρματο',
    'σύνδεση',
    // es-ES
    'inalámbrico',
    // fr-FR
    'sans-fil',
    // he
    'אלחוטי',
    'חיבור',
    // hi
    'वायरलेस',
    'कनेक्शन',
    // is
    'þráðlaust',
    'tenging',
    // nl
    'draadloos',
    'verbinding',
    // pl
    'bezprzewodowy',
    // pt-BR
    'sem fio',
    'conexão',
    // ru
    'беспроводной',
    'подключение',
    // uk
    'бездротовий',
    'підключення',
    // zh-CN
    '无线',
    '连接',
  ];
}
