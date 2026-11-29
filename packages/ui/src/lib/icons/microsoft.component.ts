import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-microsoft',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      width="100%"
      height="100%">
      <rect
        x="1"
        y="1"
        width="10"
        height="10"
        fill="#F25022" />
      <rect
        x="13"
        y="1"
        width="10"
        height="10"
        fill="#7FBA00" />
      <rect
        x="1"
        y="13"
        width="10"
        height="10"
        fill="#00A4EF" />
      <rect
        x="13"
        y="13"
        width="10"
        height="10"
        fill="#FFB900" />
    </svg>
  `,
})
export class MicrosoftIconComponent extends IconComponentBase {
  static readonly slug = 'microsoft';
  static readonly category: IconCategory = 'eagami';
  static readonly isBrand = true;
  static readonly tags: ReadonlyArray<string> = [
    // en
    'microsoft',
    'windows',
    'company',
    // ar
    'شركة',
    // de
    'unternehmen',
    // el
    'εταιρεία',
    // es-ES
    'empresa',
    // fr-FR
    'entreprise',
    // he
    'חברה',
    // hi
    'कंपनी',
    // is
    'fyrirtæki',
    // nl
    'bedrijf',
    // pl
    'firma',
    // pt-BR
    'empresa',
    // ru
    'компания',
    // uk
    'компанія',
    // zh-CN
    '公司',
  ];
}
