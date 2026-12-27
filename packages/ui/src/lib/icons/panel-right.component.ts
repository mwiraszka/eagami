import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-panel-right',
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
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="2" />
      <path d="M15 3v18" />
    </svg>
  `,
})
export class PanelRightIconComponent extends IconComponentBase {
  static readonly slug = 'panel-right';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'panel-right',
    'sidebar',
    'panel',
    'layout',
    // ar
    'لوحة يمنى',
    // de
    'rechte seitenleiste',
    // el
    'δεξιό πλαίσιο',
    // es-ES
    'panel derecho',
    // fr-FR
    'panneau droit',
    // he
    'חלונית ימנית',
    // hi
    'दायाँ पैनल',
    // is
    'hægri spjald',
    // nl
    'rechterpaneel',
    // pl
    'prawy panel',
    // pt-BR
    'painel direito',
    // ru
    'правая панель',
    // uk
    'права панель',
    // zh-CN
    '右侧面板',
  ];
}
