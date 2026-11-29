import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-calendar-check',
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
      <path d="M21 13V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8" />
      <path d="M16 2v4" />
      <path d="M8 2v4" />
      <path d="M3 10h18" />
      <path d="m15 18.5 2 2 4-4.5" />
    </svg>
  `,
})
export class CalendarCheckIconComponent extends IconComponentBase {
  static readonly slug = 'calendar-check';
  static readonly category: IconCategory = 'eagami';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'calendar-check',
    'calendar',
    'check',
    'event',
    'scheduled',
    // ar
    'تقويم',
    // de
    'kalender',
    // el
    'ημερολόγιο',
    // es-ES
    'calendario',
    // fr-FR
    'calendrier',
    // he
    'לוח שנה',
    // hi
    'कैलेंडर',
    // is
    'dagatal',
    // nl
    'kalender',
    // pl
    'kalendarz',
    // pt-BR
    'calendário',
    // ru
    'календарь',
    // uk
    'календар',
    // zh-CN
    '日历',
  ];
}
