import { LightboxComponent, type LightboxPhoto, type LightboxSize } from '@eagami/ui';
import { PLAYGROUND_KNOBS } from '@eagami/ui-knobs';

import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';

import { UI_API } from '@app/data/ui-api.generated';
import { WebI18nService } from '@app/i18n/web-i18n.service';

import { UiComponentDemoLayoutComponent } from '../_layout/ui-component-demo-layout.component';
import {
  ComponentPlaygroundComponent,
  type KnobChange,
} from '../_playground/component-playground.component';
import { type DemoRowField, DemoRows } from '../_playground/demo-rows';
import { DemoRowsEditorComponent } from '../_playground/demo-rows-editor.component';
import { injectKnobState } from '../_playground/demo-state';
import { type KnobValue, buildKnobs } from '../_playground/knob';
import { dataMember } from '../_playground/snippet';

interface LightboxKnobState {
  // Index signature lets this typed state satisfy the playground's generic
  // KnobState input; the explicit fields below still drive checked bindings.
  [key: string]: KnobValue;
  ariaLabel: string;
  size: LightboxSize;
  loop: boolean;
}

type PhotoRow = Required<LightboxPhoto>;

const SLUG = 'lightbox';

function stockPhoto(id: number, alt: string, caption: string): PhotoRow {
  const address = `https://picsum.photos/id/${id}`;
  return { src: `${address}/1800/1200`, thumbnail: `${address}/360/360`, alt, caption };
}

@Component({
  selector: 'web-lightbox-demo-page',
  templateUrl: './lightbox-demo-page.component.html',
  styleUrl: './lightbox-demo-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    LightboxComponent,
    UiComponentDemoLayoutComponent,
    ComponentPlaygroundComponent,
    DemoRowsEditorComponent,
  ],
})
export class LightboxDemoPageComponent {
  private readonly messages = inject(WebI18nService).messages;

  protected readonly slug = SLUG;
  protected readonly knobs = buildKnobs(PLAYGROUND_KNOBS[SLUG], UI_API[SLUG]);
  protected readonly state = injectKnobState<LightboxKnobState>(
    SLUG,
    this.knobs,
    PLAYGROUND_KNOBS[SLUG],
  );

  protected readonly rows = new DemoRows<PhotoRow>(
    () => {
      const m = this.messages().ui.component.demos.lightbox;
      return [
        stockPhoto(58, m.lighthouseAlt, m.lighthouseCaption),
        stockPhoto(76, m.shedAlt, m.shedCaption),
        stockPhoto(102, m.raspberriesAlt, m.raspberriesCaption),
        stockPhoto(49, m.villageAlt, m.villageCaption),
        stockPhoto(82, m.blossomAlt, m.blossomCaption),
        stockPhoto(85, m.harvestAlt, m.harvestCaption),
      ];
    },
    () => ({
      ...stockPhoto(10, this.messages().ui.component.common.newItem, ''),
    }),
  );

  protected readonly fields = computed<readonly DemoRowField<PhotoRow>[]>(() => {
    const common = this.messages().ui.component.common;
    const m = this.messages().ui.component.demos.lightbox;
    return [
      { key: 'alt', label: common.altText, wide: true },
      { key: 'caption', label: m.captionField, wide: true },
      { key: 'src', label: common.imageSource, wide: true },
      { key: 'thumbnail', label: m.thumbnailField, wide: true },
    ];
  });

  protected readonly extraAttributes = ['[photos]="photos"'];
  protected readonly extraSnippet = computed(() =>
    dataMember(
      'photos',
      this.rows.items().map(({ src, thumbnail, alt, caption }) => ({
        src,
        alt,
        thumbnail: thumbnail || undefined,
        caption: caption || undefined,
      })),
    ),
  );

  protected onKnob({ name, value }: KnobChange): void {
    this.state.update(current => ({ ...current, [name]: value }) as LightboxKnobState);
  }

  protected reset(): void {
    this.state.reset();
    this.rows.reset();
  }
}
