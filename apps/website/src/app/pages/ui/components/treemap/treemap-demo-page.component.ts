import {
  ButtonComponent,
  type ChartSize,
  InputComponent,
  PlusIconComponent,
  TooltipDirective,
  TrashIconComponent,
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

interface DemoItem {
  id: number;
  label: string;
  value: number;
  change: number | null;
}

type HoldingKey =
  | 'usEquities'
  | 'internationalEquities'
  | 'bonds'
  | 'realEstate'
  | 'emergingMarkets'
  | 'gold'
  | 'cash'
  | 'commodities';

// Market value of each holding, with its change over the day in percent
const SEED: readonly { key: HoldingKey; value: number; change: number }[] = [
  { key: 'usEquities', value: 48200, change: 1.4 },
  { key: 'internationalEquities', value: 21600, change: -0.6 },
  { key: 'bonds', value: 18900, change: 0.2 },
  { key: 'realEstate', value: 8400, change: -1.9 },
  { key: 'emergingMarkets', value: 6100, change: 2.7 },
  { key: 'gold', value: 3800, change: 0.9 },
  { key: 'cash', value: 2500, change: 0 },
  { key: 'commodities', value: 1400, change: -3.2 },
];

@Component({
  selector: 'web-treemap-demo-page',
  templateUrl: './treemap-demo-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ButtonComponent,
    InputComponent,
    PlusIconComponent,
    TooltipDirective,
    TrashIconComponent,
    TreemapComponent,
    UiComponentDemoLayoutComponent,
    ComponentPlaygroundComponent,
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

  protected readonly extraAttributes = ['[data]="data"', '[formatChange]="formatChange"'];

  private nextId = 1;
  protected readonly items = signal<DemoItem[]>(this.seedItems());

  protected readonly data = computed<TreemapItem[]>(() =>
    this.items().map(({ label, value, change }) => ({ label, value, change })),
  );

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
    this.nextId = 1;
    this.items.set(this.seedItems());
  }

  // Blank or partly typed numbers keep the last valid value until the input reads as one
  protected toNumber(text: string, fallback: number): number {
    const value = Number(text);
    return text.trim() !== '' && Number.isFinite(value) ? value : fallback;
  }

  protected updateItem(id: number, patch: Partial<DemoItem>): void {
    this.items.update(items => items.map(i => (i.id === id ? { ...i, ...patch } : i)));
  }

  // A blank change leaves the tile neutral when colored by change
  protected updateChange(id: number, text: string): void {
    this.items.update(items =>
      items.map(i =>
        i.id === id
          ? {
              ...i,
              change: text.trim() === '' ? null : this.toNumber(text, i.change ?? 0),
            }
          : i,
      ),
    );
  }

  protected addItem(): void {
    this.items.update(items => [
      ...items,
      {
        id: this.nextId++,
        label: `${this.messages().ui.component.demos.treemap.holding} ${items.length + 1}`,
        value: 1000,
        change: null,
      },
    ]);
  }

  protected removeItem(id: number): void {
    this.items.update(items => items.filter(i => i.id !== id));
  }

  private seedItems(): DemoItem[] {
    const messages = this.messages().ui.component.demos.treemap;
    return SEED.map(({ key, value, change }) => ({
      id: this.nextId++,
      label: messages[key],
      value,
      change,
    }));
  }
}
