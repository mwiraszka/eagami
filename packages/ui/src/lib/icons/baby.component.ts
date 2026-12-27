import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-baby',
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
      <circle
        cx="12"
        cy="13"
        r="8" />
      <path d="M12 5c0-1.7 1-3 2.6-3" />
      <path d="M9 12v.01" />
      <path d="M15 12v.01" />
      <path d="M9.5 16c.7.7 1.6 1 2.5 1s1.8-.3 2.5-1" />
    </svg>
  `,
})
export class BabyIconComponent extends IconComponentBase {
  static readonly slug = 'baby';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'baby',
    'infant',
    'child',
    'newborn',
    'family',
    // ar
    'طفل رضيع',
    // de
    'baby',
    'säugling',
    // el
    'μωρό',
    // es-ES
    'bebé',
    // fr-FR
    'bébé',
    // he
    'תינוק',
    // hi
    'शिशु',
    // is
    'ungbarn',
    // nl
    'baby',
    // pl
    'niemowlę',
    // pt-BR
    'bebê',
    // ru
    'младенец',
    // uk
    'немовля',
    // zh-CN
    '婴儿',
  ];
}
