import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-file',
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
      <polyline points="13 2 13 9 20 9" />
    </svg>
  `,
})
export class FileIconComponent extends IconComponentBase {
  static readonly slug = 'file';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'file',
    'document',
    'paper',
    'page',
    // ar
    'ملف',
    'مستند',
    // de
    'datei',
    'dokument',
    // el
    'αρχείο',
    'έγγραφο',
    // es-ES
    'archivo',
    'documento',
    // fr-FR
    'fichier',
    'document',
    // he
    'קובץ',
    'מסמך',
    // hi
    'फ़ाइल',
    'दस्तावेज़',
    // is
    'skrá',
    'skjal',
    // nl
    'bestand',
    'document',
    // pl
    'plik',
    'dokument',
    // pt-BR
    'arquivo',
    'documento',
    // ru
    'файл',
    'документ',
    // uk
    'файл',
    'документ',
    // zh-CN
    '文件',
    '文档',
  ];
}
