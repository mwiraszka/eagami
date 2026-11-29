import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { type IconCategory, IconComponentBase } from './icon-category';

@Component({
  selector: 'ea-icon-kubernetes',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[style.color]': "brand() ? '#326CE5' : null" },
  template: `
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      width="100%"
      height="100%">
      <path
        d="M12 0a1.74 1.74 0 0 0-.776.187l-8.81 4.211a1.74 1.74 0 0 0-.943 1.18L.247 14.97a1.74 1.74 0 0 0 .337 1.48l6.094 7.575a1.74 1.74 0 0 0 1.36.65h9.722a1.74 1.74 0 0 0 1.36-.65l6.093-7.575a1.74 1.74 0 0 0 .337-1.48L23.53 5.578a1.74 1.74 0 0 0-.944-1.18L13.776.187A1.74 1.74 0 0 0 12 0Zm-.05 4.054a.39.39 0 0 1 .39.39v1.91a.388.388 0 0 0 .312.382 6.6 6.6 0 0 1 3.972 2.293c.073.087.197.11.295.052l1.654-.955a.39.39 0 0 1 .54.158.392.392 0 0 1-.144.526l-1.655.955a.388.388 0 0 0-.143.514 6.55 6.55 0 0 1 .748 4.466.388.388 0 0 0 .265.452l1.85.55a.39.39 0 0 1 .256.491.39.39 0 0 1-.486.252l-1.847-.55a.388.388 0 0 0-.473.224 6.6 6.6 0 0 1-3.297 3.297.388.388 0 0 0-.224.473l.55 1.847a.39.39 0 0 1-.252.486.39.39 0 0 1-.49-.256l-.55-1.85a.388.388 0 0 0-.453-.265 6.55 6.55 0 0 1-4.466-.748.388.388 0 0 0-.514.143l-.955 1.655a.392.392 0 0 1-.526.144.39.39 0 0 1-.158-.54l.955-1.654a.388.388 0 0 0-.052-.295 6.6 6.6 0 0 1-2.293-3.972.388.388 0 0 0-.382-.312H2.99a.39.39 0 0 1 0-.78h1.91a.388.388 0 0 0 .382-.312 6.6 6.6 0 0 1 2.293-3.972.388.388 0 0 0 .052-.295L6.672 6.85a.39.39 0 0 1 .158-.54.392.392 0 0 1 .526.144l.955 1.655a.388.388 0 0 0 .514.143 6.55 6.55 0 0 1 4.466-.748.388.388 0 0 0 .453-.265l.55-1.85a.39.39 0 0 1 .49-.256.39.39 0 0 1 .252.486l-.55 1.847a.388.388 0 0 0 .224.473 6.6 6.6 0 0 1 .92.46.39.39 0 0 1-.39-.39v-1.91a.39.39 0 0 1 .39-.39Zm.05 5.7a2.246 2.246 0 1 0 0 4.492 2.246 2.246 0 0 0 0-4.492Z" />
    </svg>
  `,
})
export class KubernetesIconComponent extends IconComponentBase {
  static readonly slug = 'kubernetes';
  static readonly category: IconCategory = 'eagami';
  static readonly isBrand = true;
  static readonly tags: ReadonlyArray<string> = [
    // en
    'kubernetes',
    'k8s',
    'container',
    'devops',
    'orchestration',
    // ar
    'حاوية',
    'تنسيق',
    // de
    'container',
    'orchestrierung',
    // el
    'κοντέινερ',
    'ενορχήστρωση',
    // es-ES
    'contenedor',
    'orquestación',
    // fr-FR
    'conteneur',
    'orchestration',
    // he
    'מכולה',
    'תזמור',
    // hi
    'कंटेनर',
    'ऑर्केस्ट्रेशन',
    // is
    'gámur',
    'samhæfing',
    // nl
    'container',
    'orkestratie',
    // pl
    'kontener',
    'orkiestracja',
    // pt-BR
    'contêiner',
    'orquestração',
    // ru
    'контейнер',
    'оркестрация',
    // uk
    'контейнер',
    'оркестрація',
    // zh-CN
    '容器',
    '编排',
  ];
  readonly brand = input<boolean>(false);
}
