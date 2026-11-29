import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-thermometer',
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
      <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z" />
    </svg>
  `,
})
export class ThermometerIconComponent extends IconComponentBase {
  static readonly slug = 'thermometer';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'thermometer',
    'temperature',
    'weather',
    'hot',
    'cold',
    // ar
    'ميزان حرارة',
    'درجة الحرارة',
    // de
    'thermometer',
    'temperatur',
    // el
    'θερμόμετρο',
    'θερμοκρασία',
    // es-ES
    'termómetro',
    'temperatura',
    // fr-FR
    'thermomètre',
    'température',
    // he
    'מדחום',
    'טמפרטורה',
    // hi
    'थर्मामीटर',
    'तापमान',
    // is
    'hitamælir',
    'hitastig',
    // nl
    'thermometer',
    'temperatuur',
    // pl
    'termometr',
    'temperatura',
    // pt-BR
    'termômetro',
    'temperatura',
    // ru
    'термометр',
    'температура',
    // uk
    'термометр',
    'температура',
    // zh-CN
    '温度计',
    '温度',
  ];
}
