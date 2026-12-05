import {
  InputComponent,
  type SparklineVariant,
  type StatChangeFormat,
  StatComponent,
  type StatSize,
  type StatVariant,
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
import {
  type KnobValue,
  buildKnobs,
  initialKnobState,
  injectKnobDefaults,
} from '../_playground/knob';

interface StatKnobState {
  // Index signature lets this typed state satisfy the playground's generic
  // KnobState input; the explicit fields below still drive the checked bindings.
  [key: string]: KnobValue;
  label: string;
  value: number;
  previousValue: number;
  changeFormat: StatChangeFormat;
  invertTone: boolean;
  caption: string;
  sparklineVariant: SparklineVariant;
  variant: StatVariant;
  size: StatSize;
}

const SLUG = 'stat';

// Monthly revenue, ending on the figure the tile shows
const SEED_SPARKLINE = '31200, 33800, 32900, 36400, 38100, 37500, 40200, 42900, 48200';

@Component({
  selector: 'web-stat-demo-page',
  templateUrl: './stat-demo-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    InputComponent,
    StatComponent,
    UiComponentDemoLayoutComponent,
    ComponentPlaygroundComponent,
  ],
})
export class StatDemoPageComponent {
  protected readonly messages = inject(WebI18nService).messages;
  protected readonly slug = SLUG;
  private readonly knobDefaults = injectKnobDefaults(SLUG);
  protected readonly knobs = buildKnobs(PLAYGROUND_KNOBS[SLUG], UI_API[SLUG]);
  protected readonly state = signal<StatKnobState>(this.initialState());

  protected readonly sparklineText = signal(SEED_SPARKLINE);

  // A blank entry between commas leaves a gap, as does one that is not a number yet
  protected readonly sparkline = computed(() =>
    this.sparklineText()
      .split(',')
      .map(token => {
        const value = Number(token.trim());
        return token.trim() !== '' && Number.isFinite(value) ? value : null;
      }),
  );

  protected readonly extraAttributes = computed(() => [
    `[sparkline]="[${this.sparkline()
      .map(value => (value === null ? 'null' : String(value)))
      .join(', ')}]"`,
  ]);

  protected onKnob({ name, value }: KnobChange): void {
    this.state.update(current => ({ ...current, [name]: value }) as StatKnobState);
  }

  protected reset(): void {
    this.state.set(this.initialState());
    this.sparklineText.set(SEED_SPARKLINE);
  }

  private initialState(): StatKnobState {
    return initialKnobState(
      this.knobs,
      PLAYGROUND_KNOBS[SLUG],
      this.knobDefaults,
    ) as StatKnobState;
  }
}
