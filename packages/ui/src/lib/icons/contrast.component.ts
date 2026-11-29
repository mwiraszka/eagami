import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-contrast',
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
      <path d="M12 6a6 6 0 0 1 0 12z" />
    </svg>
  `,
})
export class ContrastIconComponent extends IconComponentBase {
  static readonly slug = 'contrast';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'contrast',
    'adjust',
    'edit',
    'photo',
    'filter',
    'tone',
    // ar
    'تباين',
    'ضبط',
    // de
    'kontrast',
    'anpassen',
    // el
    'αντίθεση',
    'ρύθμιση',
    // es-ES
    'contraste',
    'ajustar',
    // fr-FR
    'contraste',
    'ajuster',
    // he
    'ניגודיות',
    'כוונון',
    // hi
    'कंट्रास्ट',
    'समायोजन',
    // is
    'birtuskil',
    'stilla',
    // nl
    'contrast',
    'aanpassen',
    // pl
    'kontrast',
    'dostosuj',
    // pt-BR
    'contraste',
    'ajuste',
    // ru
    'контраст',
    'настройка',
    // uk
    'контраст',
    'налаштування',
    // zh-CN
    '对比度',
    '调整',
  ];
}
