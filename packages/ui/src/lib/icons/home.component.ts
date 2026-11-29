import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-home',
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
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  `,
})
export class HomeIconComponent extends IconComponentBase {
  static readonly slug = 'home';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'home',
    'house',
    'main',
    'start',
    'dashboard',
    // ar
    'الرئيسية',
    'منزل',
    // de
    'startseite',
    'haus',
    // el
    'αρχική',
    'σπίτι',
    // es-ES
    'inicio',
    'casa',
    // fr-FR
    'accueil',
    'maison',
    // he
    'דף הבית',
    'בית',
    // hi
    'होम',
    'घर',
    // is
    'heim',
    'hús',
    // nl
    'startpagina',
    'huis',
    // pl
    'dom',
    'początek',
    // pt-BR
    'início',
    'casa',
    // ru
    'главная',
    'дом',
    // uk
    'головна',
    'дім',
    // zh-CN
    '首页',
    '家',
  ];
}
