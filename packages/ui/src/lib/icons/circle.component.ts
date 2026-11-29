import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-circle',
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
    </svg>
  `,
})
export class CircleIconComponent extends IconComponentBase {
  static readonly slug = 'circle';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'circle',
    'round',
    'oval',
    'disc',
    'shape',
    // ar
    'دائرة',
    // de
    'kreis',
    // el
    'κύκλος',
    // es-ES
    'círculo',
    // fr-FR
    'cercle',
    // he
    'עיגול',
    // hi
    'वृत्त',
    // is
    'hringur',
    // nl
    'cirkel',
    // pl
    'okrąg',
    'koło',
    // pt-BR
    'círculo',
    // ru
    'круг',
    // uk
    'коло',
    // zh-CN
    '圆形',
  ];
}
