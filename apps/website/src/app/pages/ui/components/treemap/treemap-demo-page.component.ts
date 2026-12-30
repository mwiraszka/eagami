import {
  type ChartSize,
  type TreemapAnimation,
  TreemapComponent,
  type TreemapItem,
} from '@eagami/ui';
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
import { DemoChartSaveComponent } from '../_playground/demo-chart-save.component';
import { cellNumber } from '../_playground/demo-grid';
import { type DemoRowField, DemoRows } from '../_playground/demo-rows';
import { DemoRowsEditorComponent } from '../_playground/demo-rows-editor.component';
import { type KnobValue, buildKnobs, initialKnobState } from '../_playground/knob';

interface TreemapKnobState {
  // Index signature lets this typed state satisfy the playground's generic
  // KnobState input; the explicit fields below still drive the checked bindings.
  [key: string]: KnobValue;
  size: ChartSize;
  animation: TreemapAnimation;
  animationDuration: number;
  height: number;
  showValues: boolean;
  colorByChange: boolean;
}

const SLUG = 'treemap';

interface FolderRow {
  label: string;
  value: string;
  change: string;
}

type FolderKey =
  | 'videos'
  | 'photos'
  | 'backups'
  | 'games'
  | 'apps'
  | 'music'
  | 'documents'
  | 'downloads';

// Disk space each folder takes in gigabytes, with its change over the month in percent
const SEED: readonly { key: FolderKey; value: number; change: number }[] = [
  { key: 'videos', value: 142, change: 7.5 },
  { key: 'photos', value: 96, change: 4.2 },
  { key: 'backups', value: 74, change: 6 },
  { key: 'games', value: 58, change: -2.1 },
  { key: 'apps', value: 41, change: 1.3 },
  { key: 'music', value: 27, change: 0 },
  { key: 'documents', value: 12, change: 0.8 },
  { key: 'downloads', value: 9, change: -8.4 },
];

@Component({
  selector: 'web-treemap-demo-page',
  templateUrl: './treemap-demo-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    TreemapComponent,
    UiComponentDemoLayoutComponent,
    DemoChartSaveComponent,
    ComponentPlaygroundComponent,
    DemoRowsEditorComponent,
  ],
})
export class TreemapDemoPageComponent {
  private readonly i18n = inject(WebI18nService);
  protected readonly messages = this.i18n.messages;
  protected readonly slug = SLUG;
  protected readonly knobs = buildKnobs(PLAYGROUND_KNOBS[SLUG], UI_API[SLUG]);
  protected readonly state = signal<TreemapKnobState>(
    initialKnobState(this.knobs, PLAYGROUND_KNOBS[SLUG]) as TreemapKnobState,
  );

  protected readonly extraAttributes = [
    '[data]="data"',
    '[formatValue]="formatValue"',
    '[formatChange]="formatChange"',
  ];

  protected readonly items: DemoRows<FolderRow> = new DemoRows(
    () => {
      const messages = this.messages().ui.component.demos.treemap;
      return SEED.map(({ key, value, change }) => ({
        label: messages[key],
        value: String(value),
        change: String(change),
      }));
    },
    () => ({
      label: `${this.messages().ui.component.demos.treemap.folder} ${this.items.items().length + 1}`,
      value: '20',
      change: '',
    }),
  );

  protected readonly fields = computed<readonly DemoRowField<FolderRow>[]>(() => {
    const m = this.messages().ui.component.demos.treemap;
    return [
      { key: 'label', label: this.messages().ui.component.common.label, wide: true },
      { key: 'value', label: m.value },
      { key: 'change', label: m.change },
    ];
  });

  // A blank change leaves the tile neutral when colored by change
  protected readonly data = computed<TreemapItem[]>(() =>
    this.items.items().flatMap(({ label, value, change }) => {
      const size = cellNumber(value);
      return size === null ? [] : [{ label, value: size, change: cellNumber(change) }];
    }),
  );

  protected readonly formatValue = computed(() => {
    const size = new Intl.NumberFormat(this.i18n.locale(), {
      style: 'unit',
      unit: 'gigabyte',
    });
    return (value: number) => size.format(value);
  });

  // The treemap signs a rise itself, so the formatter prints only the size of the change
  protected readonly formatChange = computed(() => {
    const percent = new Intl.NumberFormat(this.i18n.locale(), {
      style: 'percent',
      maximumFractionDigits: 1,
    });
    return (change: number) => percent.format(change / 100);
  });

  protected onKnob({ name, value }: KnobChange): void {
    this.state.update(current => ({ ...current, [name]: value }) as TreemapKnobState);
  }

  protected reset(): void {
    this.state.set(
      initialKnobState(this.knobs, PLAYGROUND_KNOBS[SLUG]) as TreemapKnobState,
    );
    this.items.reset();
  }
}
