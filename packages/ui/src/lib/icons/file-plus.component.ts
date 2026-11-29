import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-file-plus',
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
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line
        x1="12"
        y1="18"
        x2="12"
        y2="12" />
      <line
        x1="9"
        y1="15"
        x2="15"
        y2="15" />
    </svg>
  `,
})
export class FilePlusIconComponent extends IconComponentBase {
  static readonly slug = 'file-plus';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'file-plus',
    'file',
    'plus',
    'add',
    'new',
    'create',
    'document',
    // ar
    'ملف',
    'جديد',
    // de
    'datei',
    'neu',
    // el
    'αρχείο',
    'νέο',
    // es-ES
    'archivo',
    'nuevo',
    // fr-FR
    'fichier',
    'nouveau',
    // he
    'קובץ',
    'חדש',
    // hi
    'फ़ाइल',
    'नई',
    // is
    'skrá',
    'ný',
    // nl
    'bestand',
    'nieuw',
    // pl
    'plik',
    'nowy',
    // pt-BR
    'arquivo',
    'novo',
    // ru
    'файл',
    'новый',
    // uk
    'файл',
    'новий',
    // zh-CN
    '文件',
    '新建',
  ];
}
