import { CarouselComponent, type CarouselSize, CarouselSlideComponent } from '@eagami/ui';
import { PLAYGROUND_KNOBS } from '@eagami/ui-knobs';

import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';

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

interface CarouselKnobState {
  // Index signature lets this typed state satisfy the playground's generic
  // KnobState input; the explicit fields below still drive checked bindings.
  [key: string]: KnobValue;
  ariaLabel: string;
  size: CarouselSize;
  slidesPerView: number;
  minSlideWidth: number;
  peek: number;
  gap: number;
  loop: boolean;
  autoplay: boolean;
  interval: number;
}

interface SlideRow {
  title: string;
  text: string;
  src: string;
}

const SLUG = 'carousel';

function stockPhoto(id: number): string {
  return `https://picsum.photos/id/${id}/960/480`;
}

@Component({
  selector: 'web-carousel-demo-page',
  templateUrl: './carousel-demo-page.component.html',
  styleUrl: './carousel-demo-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CarouselComponent,
    CarouselSlideComponent,
    UiComponentDemoLayoutComponent,
    ComponentPlaygroundComponent,
    DemoRowsEditorComponent,
  ],
})
export class CarouselDemoPageComponent {
  private readonly messages = inject(WebI18nService).messages;

  protected readonly slug = SLUG;
  protected readonly knobs = buildKnobs(PLAYGROUND_KNOBS[SLUG], UI_API[SLUG]);
  protected readonly state = injectKnobState<CarouselKnobState>(
    SLUG,
    this.knobs,
    PLAYGROUND_KNOBS[SLUG],
  );
  protected readonly index = signal(0);

  protected readonly slides = new DemoRows<SlideRow>(
    () => {
      const m = this.messages().ui.component.demos.carousel;
      return [
        { title: m.lakeTitle, text: m.lakeText, src: stockPhoto(10) },
        { title: m.riverTitle, text: m.riverText, src: stockPhoto(28) },
        { title: m.ridgeTitle, text: m.ridgeText, src: stockPhoto(29) },
        { title: m.waterfallTitle, text: m.waterfallText, src: stockPhoto(15) },
        { title: m.coastTitle, text: m.coastText, src: stockPhoto(16) },
      ];
    },
    () => ({ title: this.messages().ui.component.common.newItem, text: '', src: '' }),
  );

  protected readonly slideFields = computed<readonly DemoRowField<SlideRow>[]>(() => {
    const common = this.messages().ui.component.common;
    return [
      { key: 'title', label: common.heading, wide: true },
      { key: 'text', label: common.content, wide: true },
      { key: 'src', label: common.imageSource, wide: true },
    ];
  });

  protected readonly childMarkup = computed(() =>
    this.slides
      .items()
      .map(({ title, text, src }) =>
        [
          `<ea-carousel-slide label="${title}">`,
          src && `  <img src="${src}" alt="" />`,
          `  <h3>${title}</h3>`,
          text && `  <p>${text}</p>`,
          '</ea-carousel-slide>',
        ]
          .filter(Boolean)
          .join('\n'),
      )
      .join('\n'),
  );

  protected onKnob({ name, value }: KnobChange): void {
    this.state.update(current => ({ ...current, [name]: value }) as CarouselKnobState);
  }

  protected reset(): void {
    this.state.reset();
    this.slides.reset();
    this.index.set(0);
  }
}
