import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-sun',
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
        r="5" />
      <line
        x1="12"
        y1="1"
        x2="12"
        y2="3" />
      <line
        x1="12"
        y1="21"
        x2="12"
        y2="23" />
      <line
        x1="4.22"
        y1="4.22"
        x2="5.64"
        y2="5.64" />
      <line
        x1="18.36"
        y1="18.36"
        x2="19.78"
        y2="19.78" />
      <line
        x1="1"
        y1="12"
        x2="3"
        y2="12" />
      <line
        x1="21"
        y1="12"
        x2="23"
        y2="12" />
      <line
        x1="4.22"
        y1="19.78"
        x2="5.64"
        y2="18.36" />
      <line
        x1="18.36"
        y1="5.64"
        x2="19.78"
        y2="4.22" />
    </svg>
  `,
})
export class SunIconComponent extends IconComponentBase {
  static readonly slug = 'sun';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'sun',
    'light',
    'day',
    'theme',
    'weather',
    // ar
    'شمس',
    'ضوء',
    // de
    'sonne',
    'licht',
    // el
    'ήλιος',
    'φως',
    // es-ES
    'sol',
    'día',
    // fr-FR
    'soleil',
    // he
    'שמש',
    'אור',
    // hi
    'सूरज',
    'रोशनी',
    // is
    'sól',
    'ljós',
    // nl
    'zon',
    'licht',
    // pl
    'słońce',
    'dzień',
    // pt-BR
    'sol',
    'luz',
    // ru
    'солнце',
    'свет',
    // uk
    'сонце',
    'світло',
    // zh-CN
    '太阳',
    '光',
  ];
}
