import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-trash',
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
      <polyline points="3 6 5 6 21 6" />
      <path
        d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    </svg>
  `,
})
export class TrashIconComponent extends IconComponentBase {
  static readonly slug = 'trash';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'trash',
    'delete',
    'remove',
    'bin',
    'garbage',
    'waste',
    // ar
    'سلة المهملات',
    'حذف',
    // de
    'papierkorb',
    'löschen',
    // el
    'κάδος',
    'διαγραφή',
    // es-ES
    'basura',
    'eliminar',
    // fr-FR
    'poubelle',
    'supprimer',
    // he
    'פח',
    'מחיקה',
    // hi
    'कूड़ेदान',
    'हटाना',
    // is
    'ruslafata',
    'eyða',
    // nl
    'prullenbak',
    'verwijderen',
    // pl
    'kosz',
    'usuń',
    // pt-BR
    'lixeira',
    'excluir',
    // ru
    'корзина',
    'удаление',
    // uk
    'кошик',
    'видалення',
    // zh-CN
    '垃圾桶',
    '删除',
  ];
}
