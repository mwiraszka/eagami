import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-wine',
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
      <path d="M7 2.5h10l.6 5.3a5.6 5.6 0 1 1-11.2 0z" />
      <path d="M6.5 8h11" />
      <path d="M12 13.9v7.6" />
      <path d="M8 21.5h8" />
    </svg>
  `,
})
export class WineIconComponent extends IconComponentBase {
  static readonly slug = 'wine';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'wine',
    'glass',
    'drink',
    'alcohol',
    'bar',
    'winery',
    // ar
    'نبيذ',
    'كأس',
    // de
    'wein',
    'weinglas',
    // el
    'κρασί',
    'ποτήρι',
    // es-ES
    'vino',
    'copa',
    // fr-FR
    'vin',
    'verre',
    // he
    'יין',
    'כוס יין',
    // hi
    'वाइन',
    'शराब',
    // is
    'vín',
    'vínglas',
    // nl
    'wijn',
    'wijnglas',
    // pl
    'wino',
    'kieliszek',
    // pt-BR
    'vinho',
    'taça',
    // ru
    'вино',
    'бокал',
    // uk
    'вино',
    'келих',
    // zh-CN
    '葡萄酒',
    '酒杯',
  ];
}
