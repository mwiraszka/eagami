import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-notion',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[style.color]': "brand() ? '#000000' : null" },
  template: `
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      width="100%"
      height="100%">
      <path
        d="M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.327L17.86 1.874c-.42-.326-.981-.7-2.055-.607L3.01 2.146c-.466.046-.56.28-.374.466Zm.793 3.08v13.904c0 .747.373 1.027 1.214.98l14.523-.84c.841-.046.935-.56.935-1.167V6.354c0-.606-.233-.933-.748-.887l-15.177.887c-.56.047-.747.327-.747.933Zm14.337.745c.093.42 0 .84-.42.888l-.7.14v10.264c-.608.327-1.168.514-1.635.514-.748 0-.935-.234-1.495-.933l-4.577-7.186v6.952l1.448.327s0 .84-1.168.84l-3.222.187c-.093-.187 0-.653.327-.746l.84-.234V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.456-.233 4.764 7.279V9.295l-1.215-.14c-.093-.514.28-.887.747-.933ZM2.69.84 16.041 0c1.635-.14 2.055-.046 3.082.7l4.256 2.986c.7.513.934.654.934 1.213v16.378c0 1.026-.373 1.634-1.681 1.728l-15.504.933c-.98.047-1.448-.094-1.962-.747l-3.129-4.06C.467 18.484.234 17.83.234 17.084V2.846C.234 2.006.607 1.307 2.69.84Z" />
    </svg>
  `,
})
export class NotionIconComponent extends IconComponentBase {
  static readonly slug = 'notion';
  static readonly category: IconCategory = 'eagami';
  static readonly isBrand = true;
  static readonly tags: ReadonlyArray<string> = [
    // en
    'notion',
    'notes',
    'productivity',
    'workspace',
    // ar
    'ملاحظات',
    'إنتاجية',
    // de
    'notizen',
    'produktivität',
    // el
    'σημειώσεις',
    'παραγωγικότητα',
    // es-ES
    'notas',
    'productividad',
    // fr-FR
    'notes',
    'productivité',
    // he
    'פתקים',
    'פרודוקטיביות',
    // hi
    'नोट्स',
    'उत्पादकता',
    // is
    'glósur',
    'afköst',
    // nl
    'notities',
    'productiviteit',
    // pl
    'notatki',
    'produktywność',
    // pt-BR
    'notas',
    'produtividade',
    // ru
    'заметки',
    'продуктивность',
    // uk
    'нотатки',
    'продуктивність',
    // zh-CN
    '笔记',
    '效率',
  ];
  readonly brand = input<boolean>(false);
}
