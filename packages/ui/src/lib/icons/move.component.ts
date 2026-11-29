import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-move',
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
      <polyline points="5 9 2 12 5 15" />
      <polyline points="9 5 12 2 15 5" />
      <polyline points="15 19 12 22 9 19" />
      <polyline points="19 9 22 12 19 15" />
      <line
        x1="2"
        y1="12"
        x2="22"
        y2="12" />
      <line
        x1="12"
        y1="2"
        x2="12"
        y2="22" />
    </svg>
  `,
})
export class MoveIconComponent extends IconComponentBase {
  static readonly slug = 'move';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'move',
    'drag',
    'arrows',
    'reposition',
    'shift',
    // ar
    'نقل',
    // de
    'verschieben',
    // el
    'μετακίνηση',
    // es-ES
    'mover',
    // fr-FR
    'déplacer',
    // he
    'הזזה',
    // hi
    'खिसकाएँ',
    // is
    'færa',
    // nl
    'verplaatsen',
    // pl
    'przenieś',
    'przesuń',
    // pt-BR
    'mover',
    // ru
    'перемещение',
    // uk
    'переміщення',
    // zh-CN
    '移动',
  ];
}
