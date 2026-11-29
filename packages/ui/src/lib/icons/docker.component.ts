import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-docker',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[style.color]': "brand() ? '#2496ED' : null" },
  template: `
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      width="100%"
      height="100%">
      <path
        d="M13.983 11.078h2.119a.186.186 0 0 0 .186-.185V9.006a.186.186 0 0 0-.186-.186h-2.12a.185.185 0 0 0-.185.185v1.888c0 .102.083.185.186.185m-2.954-5.43h2.118a.186.186 0 0 0 .186-.186V3.574a.186.186 0 0 0-.186-.185h-2.118a.185.185 0 0 0-.185.185v1.888c0 .102.083.186.185.186m0 2.716h2.118a.187.187 0 0 0 .186-.186V6.29a.186.186 0 0 0-.186-.185h-2.118a.185.185 0 0 0-.185.185v1.887c0 .102.083.186.185.186m-2.93 0h2.12a.186.186 0 0 0 .184-.186V6.29a.185.185 0 0 0-.185-.185H8.1a.185.185 0 0 0-.186.185v1.887c0 .102.084.186.186.186m-2.964 0h2.119a.186.186 0 0 0 .185-.186V6.29a.185.185 0 0 0-.185-.185H5.136a.186.186 0 0 0-.186.185v1.887c0 .102.084.186.186.186m5.893 2.715h2.118a.186.186 0 0 0 .186-.185V9.006a.186.186 0 0 0-.186-.186h-2.118a.185.185 0 0 0-.185.185v1.888c0 .102.083.185.185.185m-2.93 0h2.12a.185.185 0 0 0 .184-.185V9.006a.185.185 0 0 0-.185-.186H8.1a.185.185 0 0 0-.186.186v1.887c0 .102.084.185.186.185m-2.964 0h2.119a.185.185 0 0 0 .185-.185V9.006a.185.185 0 0 0-.185-.186H5.136a.186.186 0 0 0-.186.186v1.887c0 .102.084.185.186.185m-2.92 0h2.12a.185.185 0 0 0 .184-.185V9.006a.185.185 0 0 0-.185-.186H2.216a.185.185 0 0 0-.185.186v1.887c0 .102.083.185.185.185m21.54-.077c-.066-.05-.633-.479-1.81-.479-.31 0-.624.027-.93.082-.225-1.55-1.516-2.305-1.572-2.34l-.314-.18-.205.297a4.247 4.247 0 0 0-.547 1.282c-.21.882-.082 1.71.353 2.418-.521.293-1.366.366-1.537.371H.564a.564.564 0 0 0-.563.563c-.029 1.546.232 3.07.776 4.504.622 1.582 1.55 2.747 2.755 3.46 1.353.8 3.557 1.258 6.052 1.258 1.128 0 2.255-.103 3.36-.305a14.04 14.04 0 0 0 4.378-1.594 11.985 11.985 0 0 0 2.987-2.444c1.45-1.654 2.314-3.494 2.957-5.129H24c.276 0 .521-.169.621-.426l.379-1.084-.244-.254Z" />
    </svg>
  `,
})
export class DockerIconComponent extends IconComponentBase {
  static readonly slug = 'docker';
  static readonly category: IconCategory = 'eagami';
  static readonly isBrand = true;
  static readonly tags: ReadonlyArray<string> = [
    // en
    'docker',
    'container',
    'devops',
    'image',
    'virtualization',
    // ar
    'حاوية',
    'محاكاة افتراضية',
    // de
    'container',
    'virtualisierung',
    // el
    'κοντέινερ',
    'εικονικοποίηση',
    // es-ES
    'contenedor',
    'virtualización',
    // fr-FR
    'conteneur',
    'virtualisation',
    // he
    'מכולה',
    'וירטואליזציה',
    // hi
    'कंटेनर',
    'वर्चुअलाइज़ेशन',
    // is
    'gámur',
    'sýndarvæðing',
    // nl
    'container',
    'virtualisatie',
    // pl
    'kontener',
    'wirtualizacja',
    // pt-BR
    'contêiner',
    'virtualização',
    // ru
    'контейнер',
    'виртуализация',
    // uk
    'контейнер',
    'віртуалізація',
    // zh-CN
    '容器',
    '虚拟化',
  ];
  readonly brand = input<boolean>(false);
}
