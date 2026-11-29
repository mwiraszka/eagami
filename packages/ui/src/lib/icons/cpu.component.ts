import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-cpu',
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
      <rect
        x="4"
        y="4"
        width="16"
        height="16"
        rx="2"
        ry="2" />
      <rect
        x="9"
        y="9"
        width="6"
        height="6" />
      <line
        x1="9"
        y1="1"
        x2="9"
        y2="4" />
      <line
        x1="15"
        y1="1"
        x2="15"
        y2="4" />
      <line
        x1="9"
        y1="20"
        x2="9"
        y2="23" />
      <line
        x1="15"
        y1="20"
        x2="15"
        y2="23" />
      <line
        x1="20"
        y1="9"
        x2="23"
        y2="9" />
      <line
        x1="20"
        y1="14"
        x2="23"
        y2="14" />
      <line
        x1="1"
        y1="9"
        x2="4"
        y2="9" />
      <line
        x1="1"
        y1="14"
        x2="4"
        y2="14" />
    </svg>
  `,
})
export class CpuIconComponent extends IconComponentBase {
  static readonly slug = 'cpu';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'cpu',
    'processor',
    'chip',
    'computer',
    'hardware',
    // ar
    'معالج',
    'شريحة',
    // de
    'prozessor',
    'chip',
    // el
    'επεξεργαστής',
    'τσιπ',
    // es-ES
    'procesador',
    'chip',
    // fr-FR
    'processeur',
    'puce',
    // he
    'מעבד',
    'שבב',
    // hi
    'प्रोसेसर',
    'चिप',
    // is
    'örgjörvi',
    'flaga',
    // nl
    'processor',
    'chip',
    // pl
    'procesor',
    'układ',
    // pt-BR
    'processador',
    'chip',
    // ru
    'процессор',
    'чип',
    // uk
    'процесор',
    'чип',
    // zh-CN
    '处理器',
    '芯片',
  ];
}
