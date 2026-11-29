import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-folder-minus',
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
        d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
      <line
        x1="9"
        y1="14"
        x2="15"
        y2="14" />
    </svg>
  `,
})
export class FolderMinusIconComponent extends IconComponentBase {
  static readonly slug = 'folder-minus';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'folder-minus',
    'folder',
    'minus',
    'remove',
    'delete',
    'directory',
    // ar
    'مجلد',
    'إزالة',
    // de
    'ordner',
    'entfernen',
    // el
    'φάκελος',
    'αφαίρεση',
    // es-ES
    'carpeta',
    'eliminar',
    // fr-FR
    'dossier',
    'supprimer',
    // he
    'תיקייה',
    'הסרה',
    // hi
    'फ़ोल्डर',
    'हटाएँ',
    // is
    'mappa',
    'fjarlægja',
    // nl
    'map',
    'verwijderen',
    // pl
    'folder',
    'usuń',
    // pt-BR
    'pasta',
    'remover',
    // ru
    'папка',
    'удалить',
    // uk
    'тека',
    'видалити',
    // zh-CN
    '文件夹',
    '删除',
  ];
}
