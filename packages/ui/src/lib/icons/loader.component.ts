import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-loader',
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
      <line
        x1="12"
        y1="2"
        x2="12"
        y2="6" />
      <line
        x1="12"
        y1="18"
        x2="12"
        y2="22" />
      <line
        x1="4.93"
        y1="4.93"
        x2="7.76"
        y2="7.76" />
      <line
        x1="16.24"
        y1="16.24"
        x2="19.07"
        y2="19.07" />
      <line
        x1="2"
        y1="12"
        x2="6"
        y2="12" />
      <line
        x1="18"
        y1="12"
        x2="22"
        y2="12" />
      <line
        x1="4.93"
        y1="19.07"
        x2="7.76"
        y2="16.24" />
      <line
        x1="16.24"
        y1="7.76"
        x2="19.07"
        y2="4.93" />
    </svg>
  `,
})
export class LoaderIconComponent extends IconComponentBase {
  static readonly slug = 'loader';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'loader',
    'loading',
    'spinner',
    'wait',
    'progress',
    // ar
    'تحميل',
    'انتظار',
    // de
    'laden',
    'warten',
    // el
    'φόρτωση',
    'αναμονή',
    // es-ES
    'cargando',
    'cargador',
    // fr-FR
    'chargement',
    // he
    'טעינה',
    'המתנה',
    // hi
    'लोड हो रहा है',
    'प्रतीक्षा',
    // is
    'hleður',
    'bið',
    // nl
    'laden',
    'wachten',
    // pl
    'ładowanie',
    'wczytywanie',
    // pt-BR
    'carregando',
    'espera',
    // ru
    'загрузка',
    'ожидание',
    // uk
    'завантаження',
    'очікування',
    // zh-CN
    '加载',
    '等待',
  ];
}
