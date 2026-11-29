import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-pentagon',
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
      <polygon points="12 2 21.51 8.91 17.88 20.09 6.12 20.09 2.49 8.91" />
    </svg>
  `,
})
export class PentagonIconComponent extends IconComponentBase {
  static readonly slug = 'pentagon';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'pentagon',
    'five-sided',
    'polygon',
    'shape',
    // ar
    'مخمس',
    // de
    'fünfeck',
    // el
    'πεντάγωνο',
    // es-ES
    'pentágono',
    // fr-FR
    'pentagone',
    // he
    'מחומש',
    // hi
    'पंचभुज',
    // is
    'fimmhyrningur',
    // nl
    'vijfhoek',
    // pl
    'pięciokąt',
    // pt-BR
    'pentágono',
    // ru
    'пятиугольник',
    // uk
    "п'ятикутник",
    // zh-CN
    '五边形',
  ];
}
