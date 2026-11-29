import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-download',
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
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line
        x1="12"
        y1="15"
        x2="12"
        y2="3" />
    </svg>
  `,
})
export class DownloadIconComponent extends IconComponentBase {
  static readonly slug = 'download';
  static readonly category: IconCategory = 'feather';
  static readonly tags: ReadonlyArray<string> = [
    // en
    'download',
    'save',
    'arrow',
    'get',
    'install',
    // ar
    'تنزيل',
    'تحميل',
    // de
    'herunterladen',
    'download',
    // el
    'λήψη',
    'κατέβασμα',
    // es-ES
    'descargar',
    'bajar',
    // fr-FR
    'télécharger',
    // he
    'הורדה',
    'להוריד',
    // hi
    'डाउनलोड',
    'प्राप्त करें',
    // is
    'niðurhal',
    'sækja',
    // nl
    'downloaden',
    'download',
    // pl
    'pobierz',
    'ściągnij',
    // pt-BR
    'baixar',
    'download',
    // ru
    'загрузка',
    'скачать',
    // uk
    'завантаження',
    'завантажити',
    // zh-CN
    '下载',
    '获取',
  ];
}
