import { ChangeDetectionStrategy, Component } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

/**
 * Slack brand mark (Eagami brand-filled).
 *
 * @remarks
 * The Feather outline lives at `<ea-icon-slack>` / `SlackIconComponent`.
 * Set the `brand` input to render in the official brand colour.
 */
@Component({
  selector: 'ea-icon-slack-2',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      width="100%"
      height="100%">
      <path
        d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52ZM6.313 15.165a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313Z"
        fill="#E01E5A" />
      <path
        d="M8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834ZM8.834 6.313a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312Z"
        fill="#36C5F0" />
      <path
        d="M18.956 8.834a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.522v-2.521ZM17.688 8.834a2.528 2.528 0 0 1-2.523 2.521 2.527 2.527 0 0 1-2.52-2.521V2.522A2.527 2.527 0 0 1 15.165 0a2.528 2.528 0 0 1 2.523 2.522v6.312Z"
        fill="#2EB67D" />
      <path
        d="M15.165 18.956a2.528 2.528 0 0 1 2.523 2.522A2.528 2.528 0 0 1 15.165 24a2.527 2.527 0 0 1-2.52-2.522v-2.522h2.52ZM15.165 17.688a2.527 2.527 0 0 1-2.52-2.523 2.526 2.526 0 0 1 2.52-2.52h6.313A2.527 2.527 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.523h-6.313Z"
        fill="#ECB22E" />
    </svg>
  `,
})
export class Slack2IconComponent extends IconComponentBase {
  static readonly slug = 'slack-2';
  static readonly category: IconCategory = 'eagami';
  static readonly isBrand = true;
  static readonly tags: ReadonlyArray<string> = [
    // en
    'slack-2',
    'slack',
    'chat',
    'messaging',
    'workspace',
    'team',
    'mark',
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
