import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

/**
 * Slack icon (Feather outline).
 *
 * @remarks
 * The brand-filled Slack mark lives at `<ea-icon-slack-2>` /
 * `Slack2IconComponent`.
 */
@Component({
  selector: 'ea-icon-slack',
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
        d="M14.5 10c-.83 0-1.5-.67-1.5-1.5v-5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5v5c0 .83-.67 1.5-1.5 1.5z" />
      <path d="M20.5 10H19V8.5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" />
      <path
        d="M9.5 14c.83 0 1.5.67 1.5 1.5v5c0 .83-.67 1.5-1.5 1.5S8 21.33 8 20.5v-5c0-.83.67-1.5 1.5-1.5z" />
      <path d="M3.5 14H5v1.5c0 .83-.67 1.5-1.5 1.5S2 16.33 2 15.5 2.67 14 3.5 14z" />
      <path
        d="M14 14.5c0-.83.67-1.5 1.5-1.5h5c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5h-5c-.83 0-1.5-.67-1.5-1.5z" />
      <path d="M15.5 19H14v1.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5-.67-1.5-1.5-1.5z" />
      <path
        d="M10 9.5C10 8.67 9.33 8 8.5 8h-5C2.67 8 2 8.67 2 9.5S2.67 11 3.5 11h5c.83 0 1.5-.67 1.5-1.5z" />
      <path d="M8.5 5H10V3.5C10 2.67 9.33 2 8.5 2S7 2.67 7 3.5 7.67 5 8.5 5z" />
    </svg>
  `,
})
export class SlackIconComponent extends IconComponentBase {
  static readonly slug = 'slack';
  static readonly category: IconCategory = 'feather';
  static readonly isBrand = true;
  static readonly tags: ReadonlyArray<string> = [
    // en
    'slack',
    'chat',
    'messaging',
    'workspace',
    'team',
    // ar
    'دردشة',
    'فريق',
    // de
    'chat',
    'team',
    // el
    'συνομιλία',
    'ομάδα',
    // es-ES
    'chat',
    'equipo',
    // fr-FR
    'discussion',
    'équipe',
    // he
    "צ'אט",
    'צוות',
    // hi
    'चैट',
    'टीम',
    // is
    'spjall',
    'teymi',
    // nl
    'chat',
    'team',
    // pl
    'czat',
    'zespół',
    // pt-BR
    'bate-papo',
    'equipe',
    // ru
    'чат',
    'команда',
    // uk
    'чат',
    'команда',
    // zh-CN
    '聊天',
    '团队',
  ];
}
