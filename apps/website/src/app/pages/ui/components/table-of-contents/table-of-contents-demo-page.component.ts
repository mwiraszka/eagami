import { TableOfContentsComponent, type TableOfContentsSize } from '@eagami/ui';
import { PLAYGROUND_KNOBS } from '@eagami/ui-knobs';

import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';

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

interface TableOfContentsKnobState {
  // Index signature lets this typed state satisfy the playground's generic
  // KnobState input; the explicit fields below still drive checked bindings.
  [key: string]: KnobValue;
  heading: string;
  size: TableOfContentsSize;
  minLevel: number;
  maxLevel: number;
  offset: number;
}

interface SectionRow {
  title: string;
  level: string;
  text: string;
}

const SLUG = 'table-of-contents';

const LEVELS = valueOptions(['2', '3', '4']);

@Component({
  selector: 'web-table-of-contents-demo-page',
  templateUrl: './table-of-contents-demo-page.component.html',
  styleUrl: './table-of-contents-demo-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    TableOfContentsComponent,
    UiComponentDemoLayoutComponent,
    ComponentPlaygroundComponent,
    DemoRowsEditorComponent,
  ],
})
export class TableOfContentsDemoPageComponent {
  protected readonly messages = inject(WebI18nService).messages;

  protected readonly slug = SLUG;
  protected readonly knobs = buildKnobs(PLAYGROUND_KNOBS[SLUG], UI_API[SLUG]);
  protected readonly state = injectKnobState<TableOfContentsKnobState>(
    SLUG,
    this.knobs,
    PLAYGROUND_KNOBS[SLUG],
  );

  protected readonly sections = new DemoRows<SectionRow>(
    () => {
      const m = this.messages().ui.component.demos.tableOfContents;
      const section = (title: string, level: string): SectionRow => ({
        title,
        level,
        text: m.paragraph,
      });
      return [
        section(m.travel, '2'),
        section(m.ferry, '3'),
        section(m.bicycle, '3'),
        section(m.sights, '2'),
        section(m.food, '2'),
      ];
    },
    () => ({
      title: this.messages().ui.component.common.newItem,
      level: '2',
      text: this.messages().ui.component.demos.tableOfContents.paragraph,
    }),
  );

  protected readonly fields = computed<readonly DemoRowField<SectionRow>[]>(() => {
    const common = this.messages().ui.component.common;
    const m = this.messages().ui.component.demos.tableOfContents;
    return [
      { key: 'title', label: common.heading, wide: true },
      { key: 'level', label: m.levelField, control: 'select', options: LEVELS },
      { key: 'text', label: common.content, wide: true },
    ];
  });

  protected readonly extraAttributes = ['[target]="article"'];

  protected readonly articleSnippet = computed(() =>
    [
      '<article #article>',
      ...this.sections
        .items()
        .flatMap(({ title, level, text }) => [
          `  <h${level}>${title}</h${level}>`,
          `  <p>${text}</p>`,
        ]),
      '</article>',
    ].join('\n'),
  );

  protected onKnob({ name, value }: KnobChange): void {
    this.state.update(
      current => ({ ...current, [name]: value }) as TableOfContentsKnobState,
    );
  }

  protected reset(): void {
    this.state.reset();
    this.sections.reset();
  }
}
