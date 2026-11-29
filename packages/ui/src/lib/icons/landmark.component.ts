import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-landmark',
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
      <path d="M12 3 3 8.5h18z" />
      <path d="M6 11.5v6" />
      <path d="M12 11.5v6" />
      <path d="M18 11.5v6" />
      <path d="M3 20.5h18" />
    </svg>
  `,
})
export class LandmarkIconComponent extends IconComponentBase {
  static readonly slug = 'landmark';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'landmark',
    'bank',
    'institution',
    'government',
    'museum',
    'courthouse',
    // ar
    'بنك',
    'مؤسسة',
    // de
    'bank',
    'institution',
    // el
    'τράπεζα',
    'ίδρυμα',
    // es-ES
    'banco',
    'institución',
    // fr-FR
    'banque',
    'bâtiment public',
    // he
    'בנק',
    'מוסד',
    // hi
    'बैंक',
    'संस्था',
    // is
    'banki',
    'stofnun',
    // nl
    'bank',
    'instelling',
    // pl
    'instytucja',
    'urząd',
    // pt-BR
    'banco',
    'instituição',
    // ru
    'банк',
    'учреждение',
    // uk
    'банк',
    'установа',
    // zh-CN
    '银行',
    '机构',
  ];
}
