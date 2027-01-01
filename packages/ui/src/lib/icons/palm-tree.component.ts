import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-palm-tree',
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
      <path d="M12.5 9c.8 4.5 0 8.8-2.5 12.5" />
      <path d="M12.5 9C10 5.5 5.5 5.5 3 9" />
      <path d="M12.5 9c-3.5 0-6 2-6.5 5.5" />
      <path d="M12.5 9c2-3.8 6.5-4.3 9-1.3" />
      <path d="M12.5 9c3.5-.2 6 1.7 6.5 5.3" />
      <path d="M12.5 9c-.2-3.3-1.8-5.7-4.5-6.5" />
      <path d="M5 21.5h12" />
    </svg>
  `,
})
export class PalmTreeIconComponent extends IconComponentBase {
  static readonly slug = 'palm-tree';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'palm',
    'tree',
    'beach',
    'tropical',
    'island',
    'vacation',
    'holiday',
    // ar
    'نخلة',
    'شاطئ',
    // de
    'palme',
    'strand',
    // el
    'φοίνικας',
    'παραλία',
    // es-ES
    'palmera',
    'playa',
    // fr-FR
    'palmier',
    'plage',
    // he
    'דקל',
    'חוף',
    // hi
    'ताड़ का पेड़',
    'समुद्र तट',
    // is
    'pálmatré',
    'strönd',
    // nl
    'palmboom',
    'strand',
    // pl
    'palma',
    'plaża',
    // pt-BR
    'palmeira',
    'praia',
    // ru
    'пальма',
    'пляж',
    // uk
    'пальма',
    'пляж',
    // zh-CN
    '棕榈树',
    '海滩',
  ];
}
