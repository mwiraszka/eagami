import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-file-check',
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
      <path d="m8.5 15 2.5 2.5 4.5-5" />
    </svg>
  `,
})
export class FileCheckIconComponent extends IconComponentBase {
  static readonly slug = 'file-check';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'file-check',
    'file',
    'document',
    'verified',
    'approved',
    // ar
    'ملف',
    // de
    'datei',
    // el
    'αρχείο',
    // es-ES
    'archivo',
    // fr-FR
    'fichier',
    // he
    'קובץ',
    // hi
    'फ़ाइल',
    // is
    'skrá',
    // nl
    'bestand',
    // pl
    'plik',
    // pt-BR
    'arquivo',
    // ru
    'файл',
    // uk
    'файл',
    // zh-CN
    '文件',
  ];
}
