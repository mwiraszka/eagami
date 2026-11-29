import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-paperclip',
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
        d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
    </svg>
  `,
})
export class PaperclipIconComponent extends IconComponentBase {
  static readonly slug = 'paperclip';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'paperclip',
    'attach',
    'attachment',
    'clip',
    'file',
    // ar
    'مشبك ورق',
    'مرفق',
    // de
    'büroklammer',
    'anhang',
    // el
    'συνδετήρας',
    'συνημμένο',
    // es-ES
    'clip',
    'adjunto',
    // fr-FR
    'trombone',
    'pièce jointe',
    // he
    'מהדק',
    'קובץ מצורף',
    // hi
    'पेपरक्लिप',
    'अनुलग्नक',
    // is
    'bréfaklemma',
    'viðhengi',
    // nl
    'paperclip',
    'bijlage',
    // pl
    'spinacz',
    'załącznik',
    // pt-BR
    'clipe',
    'anexo',
    // ru
    'скрепка',
    'вложение',
    // uk
    'скріпка',
    'вкладення',
    // zh-CN
    '回形针',
    '附件',
  ];
}
