import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-tool',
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
      <path
        d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </svg>
  `,
})
export class ToolIconComponent extends IconComponentBase {
  static readonly slug = 'tool';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'tool',
    'wrench',
    'fix',
    'repair',
    'settings',
    // ar
    'أداة',
    'مفتاح ربط',
    // de
    'werkzeug',
    'schraubenschlüssel',
    // el
    'εργαλείο',
    'κλειδί',
    // es-ES
    'herramienta',
    'llave',
    // fr-FR
    'outil',
    'clé',
    // he
    'כלי',
    'מפתח ברגים',
    // hi
    'औज़ार',
    'रिंच',
    // is
    'verkfæri',
    'skiptilykill',
    // nl
    'gereedschap',
    'moersleutel',
    // pl
    'narzędzie',
    'klucz',
    // pt-BR
    'ferramenta',
    'chave inglesa',
    // ru
    'инструмент',
    'ключ',
    // uk
    'інструмент',
    'ключ',
    // zh-CN
    '工具',
    '扳手',
  ];
}
