import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-outdent',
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
      <path d="M3 4.5h18" />
      <path d="M12 9.5h9" />
      <path d="M12 14.5h9" />
      <path d="M3 19.5h18" />
      <path d="M3 12h5.5" />
      <path d="M5.5 9.5 3 12l2.5 2.5" />
    </svg>
  `,
})
export class OutdentIconComponent extends IconComponentBase {
  static readonly slug = 'outdent';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'outdent',
    'unindent',
    'dedent',
    'text',
    'paragraph',
    'format',
    // ar
    'إنقاص المسافة البادئة',
    'مسافة بادئة',
    // de
    'einzug verkleinern',
    'einzug',
    // el
    'μείωση εσοχής',
    'εσοχή',
    // es-ES
    'reducir sangría',
    'sangría',
    // fr-FR
    'réduire le retrait',
    'retrait',
    // he
    'הקטנת הזחה',
    'הזחה',
    // hi
    'इंडेंट घटाएँ',
    'इंडेंट',
    // is
    'minnka inndrátt',
    'inndráttur',
    // nl
    'inspringing verkleinen',
    'inspringing',
    // pl
    'zmniejsz wcięcie',
    'wcięcie',
    // pt-BR
    'diminuir recuo',
    'recuo',
    // ru
    'уменьшить отступ',
    'отступ',
    // uk
    'зменшити відступ',
    'відступ',
    // zh-CN
    '减少缩进',
    '缩进',
  ];
}
