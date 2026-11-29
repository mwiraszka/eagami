import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-trello',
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
        rx="2"
        ry="2" />
      <rect
        x="7"
        y="7"
        width="3"
        height="9" />
      <rect
        x="14"
        y="7"
        width="3"
        height="5" />
    </svg>
  `,
})
export class TrelloIconComponent extends IconComponentBase {
  static readonly slug = 'trello';
  static readonly category: IconCategory = 'feather';
  static readonly isBrand = true;
  static readonly tags: ReadonlyArray<string> = [
    // en
    'trello',
    'board',
    'kanban',
    'project',
    'task',
    'productivity',
    'atlassian',
    'cards',
    // ar
    'لوحة',
    'مشروع',
    // de
    'board',
    'projekt',
    // el
    'πίνακας',
    'έργο',
    // es-ES
    'tablero',
    'proyecto',
    // fr-FR
    'tableau',
    'projet',
    // he
    'לוח',
    'פרויקט',
    // hi
    'बोर्ड',
    'परियोजना',
    // is
    'tafla',
    'verkefni',
    // nl
    'bord',
    'project',
    // pl
    'tablica',
    'projekt',
    // pt-BR
    'quadro',
    'projeto',
    // ru
    'доска',
    'проект',
    // uk
    'дошка',
    'проєкт',
    // zh-CN
    '看板',
    '项目',
  ];
}
