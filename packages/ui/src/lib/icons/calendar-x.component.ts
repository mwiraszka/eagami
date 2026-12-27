import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-calendar-x',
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
      <path d="M21 11V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7" />
      <path d="M16 2v4" />
      <path d="M8 2v4" />
      <path d="M3 10h18" />
      <path d="m16 16 5 5" />
      <path d="m21 16-5 5" />
    </svg>
  `,
})
export class CalendarXIconComponent extends IconComponentBase {
  static readonly slug = 'calendar-x';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'calendar-x',
    'calendar',
    'cancel',
    'unavailable',
    'event',
    // ar
    'تقويم',
    'إلغاء',
    // de
    'kalender',
    'absagen',
    // el
    'ημερολόγιο',
    'ακύρωση',
    // es-ES
    'calendario',
    'cancelar',
    // fr-FR
    'calendrier',
    'annuler',
    // he
    'לוח שנה',
    'ביטול',
    // hi
    'कैलेंडर',
    'रद्द करें',
    // is
    'dagatal',
    'aflýsa',
    // nl
    'kalender',
    'annuleren',
    // pl
    'kalendarz',
    'odwołać',
    // pt-BR
    'calendário',
    'cancelar',
    // ru
    'календарь',
    'отмена',
    // uk
    'календар',
    'скасувати',
    // zh-CN
    '日历',
    '取消',
  ];
}
