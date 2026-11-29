import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-save',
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
      <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
      <polyline points="17 21 17 13 7 13 7 21" />
      <polyline points="7 3 7 8 15 8" />
    </svg>
  `,
})
export class SaveIconComponent extends IconComponentBase {
  static readonly slug = 'save';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'save',
    'disk',
    'store',
    'floppy',
    'download',
    // ar
    'حفظ',
    // de
    'speichern',
    // el
    'αποθήκευση',
    // es-ES
    'guardar',
    'almacenar',
    // fr-FR
    'enregistrer',
    // he
    'שמירה',
    // hi
    'सहेजें',
    // is
    'vista',
    // nl
    'opslaan',
    // pl
    'zapisz',
    'dysk',
    // pt-BR
    'salvar',
    // ru
    'сохранить',
    // uk
    'зберегти',
    // zh-CN
    '保存',
  ];
}
