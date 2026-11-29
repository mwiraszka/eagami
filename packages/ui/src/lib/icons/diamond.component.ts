import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-diamond',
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
      <path d="M12 2 22 12 12 22 2 12z" />
    </svg>
  `,
})
export class DiamondIconComponent extends IconComponentBase {
  static readonly slug = 'diamond';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'diamond',
    'shape',
    'rhombus',
    'gem',
    // ar
    'معين',
    'ماسة',
    // de
    'raute',
    'diamant',
    // el
    'ρόμβος',
    'διαμάντι',
    // es-ES
    'diamante',
    'rombo',
    // fr-FR
    'losange',
    'diamant',
    // he
    'מעוין',
    'יהלום',
    // hi
    'समचतुर्भुज',
    'हीरा',
    // is
    'tígull',
    'demantur',
    // nl
    'ruit',
    'diamant',
    // pl
    'romb',
    'diament',
    // pt-BR
    'losango',
    'diamante',
    // ru
    'ромб',
    'бриллиант',
    // uk
    'ромб',
    'діамант',
    // zh-CN
    '菱形',
    '钻石',
  ];
}
