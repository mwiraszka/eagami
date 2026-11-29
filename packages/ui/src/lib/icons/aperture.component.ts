import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-aperture',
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
        cy="12"
        r="10" />
      <line
        x1="14.31"
        y1="8"
        x2="20.05"
        y2="17.94" />
      <line
        x1="9.69"
        y1="8"
        x2="21.17"
        y2="8" />
      <line
        x1="7.38"
        y1="12"
        x2="13.12"
        y2="2.06" />
      <line
        x1="9.69"
        y1="16"
        x2="3.95"
        y2="6.06" />
      <line
        x1="14.31"
        y1="16"
        x2="2.83"
        y2="16" />
      <line
        x1="16.62"
        y1="12"
        x2="10.88"
        y2="21.94" />
    </svg>
  `,
})
export class ApertureIconComponent extends IconComponentBase {
  static readonly slug = 'aperture';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'aperture',
    'camera',
    'lens',
    'photo',
    'photography',
    // ar
    'فتحة العدسة',
    'عدسة',
    // de
    'blende',
    'objektiv',
    // el
    'διάφραγμα',
    'φακός',
    // es-ES
    'apertura',
    'lente',
    // fr-FR
    'ouverture',
    'objectif',
    // he
    'צמצם',
    'עדשה',
    // hi
    'एपर्चर',
    'लेंस',
    // is
    'ljósop',
    'linsa',
    // nl
    'diafragma',
    'lens',
    // pl
    'przysłona',
    'obiektyw',
    // pt-BR
    'abertura',
    'lente',
    // ru
    'диафрагма',
    'объектив',
    // uk
    'діафрагма',
    'лінза',
    // zh-CN
    '光圈',
    '镜头',
  ];
}
