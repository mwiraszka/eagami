import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-twitter',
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
        d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
    </svg>
  `,
})
export class TwitterIconComponent extends IconComponentBase {
  static readonly slug = 'twitter';
  static readonly category: IconCategory = 'feather';
  static readonly isBrand = true;
  static readonly tags: ReadonlyArray<string> = [
    // en
    'twitter',
    'social',
    'network',
    'tweet',
    'bird',
    'x',
    'microblog',
    'feed',
    // ar
    'شبكة اجتماعية',
    'طائر',
    // de
    'soziales netzwerk',
    'vogel',
    // el
    'κοινωνικό δίκτυο',
    'πουλί',
    // es-ES
    'red social',
    'pájaro',
    // fr-FR
    'réseau social',
    'oiseau',
    // he
    'רשת חברתית',
    'ציפור',
    // hi
    'सोशल नेटवर्क',
    'पक्षी',
    // is
    'samfélagsmiðill',
    'fugl',
    // nl
    'sociaal netwerk',
    'vogel',
    // pl
    'sieć społecznościowa',
    'ptak',
    // pt-BR
    'rede social',
    'pássaro',
    // ru
    'социальная сеть',
    'птица',
    // uk
    'соціальна мережа',
    'птах',
    // zh-CN
    '社交网络',
    '鸟',
  ];
}
