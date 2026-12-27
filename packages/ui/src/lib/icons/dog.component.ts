import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-dog',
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
      <path d="M8 5.2C6.2 3.3 3.2 3.7 2.6 6.2 2 8.7 3 11.5 5 13" />
      <path d="M16 5.2c1.8-1.9 4.8-1.5 5.4 1 .6 2.5-.4 5.3-2.4 6.8" />
      <path d="M8 5.2c1.2-.5 2.6-.7 4-.7s2.8.2 4 .7" />
      <path d="M5 10v4c0 4 3.1 7 7 7s7-3 7-7v-4" />
      <path d="M9 11.5v.01" />
      <path d="M15 11.5v.01" />
      <path d="M11 15.5h2l-1 1z" />
    </svg>
  `,
})
export class DogIconComponent extends IconComponentBase {
  static readonly slug = 'dog';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'dog',
    'puppy',
    'pet',
    'animal',
    // ar
    'كلب',
    // de
    'hund',
    'haustier',
    // el
    'σκύλος',
    // es-ES
    'perro',
    // fr-FR
    'chien',
    // he
    'כלב',
    // hi
    'कुत्ता',
    // is
    'hundur',
    // nl
    'hond',
    // pl
    'pies',
    // pt-BR
    'cachorro',
    // ru
    'собака',
    // uk
    'собака',
    // zh-CN
    '狗',
  ];
}
