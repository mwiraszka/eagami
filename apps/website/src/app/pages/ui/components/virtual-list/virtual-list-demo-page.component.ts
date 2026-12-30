import { VirtualListComponent } from '@eagami/ui';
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
import { injectKnobState } from '../_playground/demo-state';
import { type KnobValue, type PlaygroundKnob, buildKnobs } from '../_playground/knob';
import { demoTextKnob } from '../_playground/text-knob';

interface DemoRow {
  id: number;
  label: string;
  detail: string;
}

interface VirtualListKnobState {
  [key: string]: KnobValue;
  rowCount: number;
  rowTitle: string;
  rowDetail: string;
  itemHeight: number;
  variableHeight: boolean;
  overscan: number;
  viewportHeight: number;
}

const SLUG = 'virtual-list';
const SEED_ROW_COUNT = 10_000;

const ROW_COUNT_KNOB: PlaygroundKnob = {
  name: 'rowCount',
  control: 'number',
  options: [],
  default: 0,
  min: 1,
  max: 100_000,
  step: 1000,
  maxLength: 6,
  demoOnly: true,
};

@Component({
  selector: 'web-virtual-list-demo-page',
  templateUrl: './virtual-list-demo-page.component.html',
  styleUrl: './virtual-list-demo-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    VirtualListComponent,
    UiComponentDemoLayoutComponent,
    ComponentPlaygroundComponent,
  ],
})
export class VirtualListDemoPageComponent {
  protected readonly messages = inject(WebI18nService).messages;

  protected readonly slug = SLUG;
  protected readonly knobs = [
    ROW_COUNT_KNOB,
    demoTextKnob('rowTitle'),
    demoTextKnob('rowDetail'),
    ...buildKnobs(PLAYGROUND_KNOBS[SLUG], UI_API[SLUG]),
  ];
  protected readonly state = injectKnobState<VirtualListKnobState>(
    SLUG,
    this.knobs,
    PLAYGROUND_KNOBS[SLUG],
    ({ ui }) => {
      const m = ui.component.demos.virtualList;
      return { rowCount: SEED_ROW_COUNT, rowTitle: `${m.row} {n}`, rowDetail: m.detail };
    },
  );

  protected readonly extraAttributes = ['[items]="items"'];

  // 10k rows is well past where naive rendering stutters, but cheap to allocate up-front
  // Too many rows to edit one by one, so each is written from the same two texts
  protected readonly rows = computed<DemoRow[]>(() => {
    const { rowCount, rowTitle, rowDetail, variableHeight } = this.state();
    const write = (text: string, id: number) => text.replaceAll('{n}', String(id + 1));
    return Array.from({ length: Number(rowCount) }, (_, id) => ({
      id,
      label: write(rowTitle, id),
      // Repeated a different number of times, so the rows have heights to differ by
      detail: Array(variableHeight ? 1 + ((id * 7) % 5) : 1)
        .fill(write(rowDetail, id))
        .join(' '),
    }));
  });

  protected readonly visibleIndex = signal<number>(0);

  protected onKnob({ name, value }: KnobChange): void {
    this.state.update(current => ({ ...current, [name]: value }) as VirtualListKnobState);
  }

  protected reset(): void {
    this.visibleIndex.set(0);
    this.state.reset();
  }

  protected onScrollIndex(index: number): void {
    this.visibleIndex.set(index);
  }
}
