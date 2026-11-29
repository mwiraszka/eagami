import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

/**
 * LinkedIn brand mark (Eagami brand-filled).
 *
 * @remarks
 * The Feather outline lives at `<ea-icon-linkedin>` / `LinkedinIconComponent`.
 * Set the `brand` input to render in the official brand colour.
 */
@Component({
  selector: 'ea-icon-linkedin-2',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[style.color]': "brand() ? '#0A66C2' : null" },
  template: `
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      width="100%"
      height="100%">
      <path
        d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05a3.74 3.74 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
    </svg>
  `,
})
export class Linkedin2IconComponent extends IconComponentBase {
  static readonly slug = 'linkedin-2';
  static readonly category: IconCategory = 'eagami';
  static readonly isBrand = true;
  static readonly tags: ReadonlyArray<string> = [
    // en
    'linkedin-2',
    'linkedin',
    'social',
    'network',
    'professional',
    'job',
    'mark',
    // ar
    'شبكة مهنية',
    'وظيفة',
    // de
    'berufliches netzwerk',
    'job',
    // el
    'επαγγελματικό δίκτυο',
    'εργασία',
    // es-ES
    'red profesional',
    'empleo',
    // fr-FR
    'réseau professionnel',
    'emploi',
    // he
    'רשת מקצועית',
    'עבודה',
    // hi
    'पेशेवर नेटवर्क',
    'नौकरी',
    // is
    'atvinnunet',
    'starf',
    // nl
    'professioneel netwerk',
    'baan',
    // pl
    'sieć zawodowa',
    'praca',
    // pt-BR
    'rede profissional',
    'emprego',
    // ru
    'профессиональная сеть',
    'работа',
    // uk
    'професійна мережа',
    'робота',
    // zh-CN
    '职业社交',
    '工作',
  ];
  readonly brand = input<boolean>(false);
}
