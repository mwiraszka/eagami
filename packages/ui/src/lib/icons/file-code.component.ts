import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-file-code',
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
      <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
      <path d="M13 2v7h7" />
      <path d="m10 12.5-2 2.5 2 2.5" />
      <path d="m14 12.5 2 2.5-2 2.5" />
    </svg>
  `,
})
export class FileCodeIconComponent extends IconComponentBase {
  static readonly slug = 'file-code';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'file-code',
    'file',
    'code',
    'source',
    'script',
    // ar
    'ملف',
    'كود',
    // de
    'datei',
    'code',
    // el
    'αρχείο',
    'κώδικας',
    // es-ES
    'archivo',
    'código',
    // fr-FR
    'document',
    'fichier',
    // he
    'קובץ',
    'קוד',
    // hi
    'फ़ाइल',
    'कोड',
    // is
    'skrá',
    'kóði',
    // nl
    'bestand',
    'code',
    // pl
    'plik',
    'kod',
    // pt-BR
    'arquivo',
    'código',
    // ru
    'файл',
    'код',
    // uk
    'файл',
    'код',
    // zh-CN
    '文件',
    '代码',
  ];
}
