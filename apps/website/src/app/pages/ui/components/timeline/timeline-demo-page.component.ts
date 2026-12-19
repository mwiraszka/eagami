import {
  type TimelineAlign,
  TimelineComponent,
  type TimelineItemColor,
  type TimelineOrientation,
  type TimelineSize,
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
import { type DemoRowField, DemoRows } from '../_playground/demo-rows';
import { DemoRowsEditorComponent } from '../_playground/demo-rows-editor.component';
import { type KnobValue, buildKnobs, initialKnobState } from '../_playground/knob';

interface TimelineRow {
  heading: string;
  time: string;
  description: string;
  color: TimelineItemColor;
  current: boolean;
}

interface TimelineKnobState {
  // Index signature lets this typed state satisfy the playground's generic
  // KnobState input; the explicit fields below still drive the checked bindings.
  [key: string]: KnobValue;
  orientation: TimelineOrientation;
  align: TimelineAlign;
  size: TimelineSize;
}

const SLUG = 'timeline';

@Component({
  selector: 'web-timeline-demo-page',
  templateUrl: './timeline-demo-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    TimelineComponent,
    UiComponentDemoLayoutComponent,
    ComponentPlaygroundComponent,
    DemoRowsEditorComponent,
  ],
})
export class TimelineDemoPageComponent {
  protected readonly messages = inject(WebI18nService).messages;
  protected readonly slug = SLUG;
  protected readonly knobs = buildKnobs(PLAYGROUND_KNOBS['timeline'], UI_API[SLUG]);
  protected readonly state = signal<TimelineKnobState>(
    initialKnobState(this.knobs, PLAYGROUND_KNOBS['timeline']) as TimelineKnobState,
  );

  protected readonly extraAttributes = ['[items]="items"'];

  protected readonly rows = new DemoRows<TimelineRow>(
    () => this.seedItems(),
    () => {
      const m = this.messages().ui.component.demos.timeline;
      return {
        heading: m.newEvent,
        time: '',
        description: m.newEventDescription,
        color: 'default',
        current: false,
      };
    },
  );

  // Only one item can mark the current point in time
  // The timeline takes a mutable array
  protected readonly items = computed(() => [...this.rows.items()]);

  protected readonly fields = computed<readonly DemoRowField<TimelineRow>[]>(() => {
    const common = this.messages().ui.component.common;
    return [
      { key: 'heading', label: common.heading, wide: true },
      { key: 'time', label: common.time },
      { key: 'description', label: common.description, wide: true },
      { key: 'current', label: common.current, control: 'checkbox', exclusive: true },
    ];
  });

  protected onKnob({ name, value }: KnobChange): void {
    this.state.update(current => ({ ...current, [name]: value }) as TimelineKnobState);
  }

  protected reset(): void {
    this.state.set(
      initialKnobState(this.knobs, PLAYGROUND_KNOBS['timeline']) as TimelineKnobState,
    );
    this.rows.reset();
  }

  private seedItems(): TimelineRow[] {
    const m = this.messages().ui.component.demos.timeline;
    return [
      {
        heading: m.orderPlaced,
        time: '09:24',
        description: m.orderPlacedDescription,
        color: 'success' as const,
        current: false,
      },
      {
        heading: m.packed,
        time: '11:02',
        description: m.packedDescription,
        color: 'default' as const,
        current: false,
      },
      {
        heading: m.outForDelivery,
        time: '14:47',
        description: m.outForDeliveryDescription,
        color: 'default' as const,
        current: true,
      },
      {
        heading: m.delivered,
        time: '',
        description: m.deliveredDescription,
        color: 'default' as const,
        current: false,
      },
    ];
  }
}
