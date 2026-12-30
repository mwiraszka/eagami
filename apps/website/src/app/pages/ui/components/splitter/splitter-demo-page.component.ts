import {
  SplitterComponent,
  type SplitterOrientation,
  SplitterPaneComponent,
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
import { type DemoRowField, DemoRows, valueOptions } from '../_playground/demo-rows';
import { DemoRowsEditorComponent } from '../_playground/demo-rows-editor.component';
import { injectKnobState } from '../_playground/demo-state';
import { type KnobValue, buildKnobs } from '../_playground/knob';
import { childElement } from '../_playground/snippet';

interface SplitterKnobState {
  // Index signature lets this typed state satisfy the playground's generic
  // KnobState input; the explicit fields below still drive checked bindings.
  [key: string]: KnobValue;
  orientation: SplitterOrientation;
  disabled: boolean;
}

interface PaneRow {
  label: string;
  text: string;
  minSize: string;
  collapsible: boolean;
}

const SLUG = 'splitter';

const MIN_SIZES = valueOptions(['0', '10', '15', '20', '25', '30']);

@Component({
  selector: 'web-splitter-demo-page',
  templateUrl: './splitter-demo-page.component.html',
  styleUrl: './splitter-demo-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    SplitterComponent,
    SplitterPaneComponent,
    UiComponentDemoLayoutComponent,
    ComponentPlaygroundComponent,
    DemoRowsEditorComponent,
  ],
})
export class SplitterDemoPageComponent {
  private readonly messages = inject(WebI18nService).messages;

  protected readonly slug = SLUG;
  protected readonly knobs = buildKnobs(PLAYGROUND_KNOBS[SLUG], UI_API[SLUG]);
  protected readonly state = injectKnobState<SplitterKnobState>(
    SLUG,
    this.knobs,
    PLAYGROUND_KNOBS[SLUG],
  );
  protected readonly sizes = signal<readonly number[]>([]);

  protected readonly panes = new DemoRows<PaneRow>(
    () => {
      const m = this.messages().ui.component.demos.splitter;
      return [
        {
          label: m.foldersLabel,
          text: m.foldersText,
          minSize: '15',
          collapsible: true,
        },
        {
          label: m.messagesLabel,
          text: m.messagesText,
          minSize: '20',
          collapsible: false,
        },
        {
          label: m.readingLabel,
          text: m.readingText,
          minSize: '20',
          collapsible: false,
        },
      ];
    },
    () => ({
      label: this.messages().ui.component.common.newItem,
      text: '',
      minSize: '10',
      collapsible: false,
    }),
  );

  protected readonly fields = computed<readonly DemoRowField<PaneRow>[]>(() => {
    const common = this.messages().ui.component.common;
    const m = this.messages().ui.component.demos.splitter;
    return [
      { key: 'label', label: common.label, wide: true },
      { key: 'text', label: common.content, wide: true },
      { key: 'minSize', label: m.minField, control: 'select', options: MIN_SIZES },
      { key: 'collapsible', label: m.collapsibleField, control: 'checkbox' },
    ];
  });

  protected readonly extraAttributes = ['[(paneSizes)]="paneSizes"'];

  protected readonly childMarkup = computed(() =>
    this.panes
      .items()
      .map(({ label, text, minSize, collapsible }) =>
        childElement(
          'ea-splitter-pane',
          [
            `label="${label}"`,
            minSize !== '10' && `[minSize]="${minSize}"`,
            collapsible && '[collapsible]="true"',
          ],
          text,
        ),
      )
      .join('\n'),
  );

  protected onKnob({ name, value }: KnobChange): void {
    this.state.update(current => ({ ...current, [name]: value }) as SplitterKnobState);
  }

  protected reset(): void {
    this.state.reset();
    this.panes.reset();
    this.sizes.set([]);
  }
}
