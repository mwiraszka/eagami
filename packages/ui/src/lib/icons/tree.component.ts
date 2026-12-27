import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-tree',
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
        d="M12 2a5 5 0 0 0-4.7 3.3A5 5 0 0 0 7 15.3h10a5 5 0 0 0-.3-10A5 5 0 0 0 12 2z" />
      <path d="M12 22V10" />
      <path d="m12 14 3-3" />
      <path d="M9 22h6" />
    </svg>
  `,
})
export class TreeIconComponent extends IconComponentBase {
  static readonly slug = 'tree';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'tree',
    'nature',
    'park',
    'forest',
    'plant',
    // ar
    'شجرة',
    // de
    'baum',
    // el
    'δέντρο',
    // es-ES
    'árbol',
    // fr-FR
    'arbre',
    // he
    'עץ',
    // hi
    'पेड़',
    // is
    'tré',
    // nl
    'boom',
    // pl
    'drzewo',
    // pt-BR
    'árvore',
    // ru
    'дерево',
    // uk
    'дерево',
    // zh-CN
    '树',
  ];
}
