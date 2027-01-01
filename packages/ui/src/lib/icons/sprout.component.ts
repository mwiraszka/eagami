import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-sprout',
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
      <path d="M12 21.5V11" />
      <path d="M12 11c0-5 3-8 8.5-8 0 5-3 8-8.5 8z" />
      <path d="M12 15c0-4-3-6.5-8.5-6.5 0 4 3 6.5 8.5 6.5z" />
      <path d="M7 21.5h10" />
    </svg>
  `,
})
export class SproutIconComponent extends IconComponentBase {
  static readonly slug = 'sprout';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'sprout',
    'seedling',
    'plant',
    'growth',
    'garden',
    'eco',
    // ar
    'نبتة',
    'برعم',
    // de
    'keimling',
    'pflanze',
    // el
    'βλαστάρι',
    'φυτό',
    // es-ES
    'brote',
    'planta',
    // fr-FR
    'pousse',
    'plante',
    // he
    'נבט',
    'צמח',
    // hi
    'अंकुर',
    'पौधा',
    // is
    'spíra',
    'planta',
    // nl
    'kiemplant',
    'plant',
    // pl
    'kiełek',
    'sadzonka',
    // pt-BR
    'broto',
    'planta',
    // ru
    'росток',
    'растение',
    // uk
    'паросток',
    'рослина',
    // zh-CN
    '幼苗',
    '植物',
  ];
}
