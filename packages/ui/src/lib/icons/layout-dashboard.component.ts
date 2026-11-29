import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-layout-dashboard',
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
        width="7"
        height="9"
        rx="1.5" />
      <rect
        x="3"
        y="16"
        width="7"
        height="5"
        rx="1.5" />
      <rect
        x="14"
        y="3"
        width="7"
        height="5"
        rx="1.5" />
      <rect
        x="14"
        y="12"
        width="7"
        height="9"
        rx="1.5" />
    </svg>
  `,
})
export class LayoutDashboardIconComponent extends IconComponentBase {
  static readonly slug = 'layout-dashboard';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'layout-dashboard',
    'dashboard',
    'layout',
    'panels',
    'overview',
    // ar
    'لوحة التحكم',
    'تخطيط',
    // de
    'dashboard',
    'layout',
    // el
    'πίνακας ελέγχου',
    'διάταξη',
    // es-ES
    'panel de control',
    'diseño',
    // fr-FR
    'tableau de bord',
    'disposition',
    // he
    'לוח בקרה',
    'פריסה',
    // hi
    'डैशबोर्ड',
    'लेआउट',
    // is
    'stjórnborð',
    'uppsetning',
    // nl
    'dashboard',
    'indeling',
    // pl
    'pulpit',
    'układ',
    // pt-BR
    'painel',
    'layout',
    // ru
    'панель управления',
    'макет',
    // uk
    'панель керування',
    'макет',
    // zh-CN
    '仪表盘',
    '布局',
  ];
}
