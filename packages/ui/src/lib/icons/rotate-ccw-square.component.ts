import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-rotate-ccw-square',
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
      <path d="M4 13v6a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2H9" />
      <path d="m12 3-3 3 3 3" />
    </svg>
  `,
})
export class RotateCcwSquareIconComponent extends IconComponentBase {
  static readonly slug = 'rotate-ccw-square';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'rotate-ccw-square',
    'rotate',
    'square',
    'ccw',
    'counterclockwise',
    'turn',
    'image',
    'photo',
    // ar
    'تدوير',
    // de
    'drehen',
    // el
    'περιστροφή',
    // es-ES
    'girar',
    // fr-FR
    'tourner',
    // he
    'סיבוב',
    // hi
    'घुमाएँ',
    // is
    'snúa',
    // nl
    'draaien',
    // pl
    'obróć',
    // pt-BR
    'girar',
    // ru
    'поворот',
    // uk
    'поворот',
    // zh-CN
    '旋转',
  ];
}
