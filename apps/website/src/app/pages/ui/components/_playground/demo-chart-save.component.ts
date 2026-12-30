import { ButtonComponent, type ChartExport, type ChartFileFormat } from '@eagami/ui';

import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';

import { WebI18nService } from '@app/i18n/web-i18n.service';

/** Buttons that save a demo's chart in each of the formats a chart can be saved in. */
@Component({
  selector: 'web-demo-chart-save',
  imports: [ButtonComponent],
  template: `
    @for (format of formats; track format) {
      <ea-button
        variant="secondary"
        size="sm"
        (clicked)="chart().save(format)">
        {{ messages().ui.component.common.saveAs(format.toUpperCase()) }}
      </ea-button>
    }
  `,
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 8px;
      width: 100%;
      margin-top: 16px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DemoChartSaveComponent {
  protected readonly messages = inject(WebI18nService).messages;

  readonly chart = input.required<ChartExport>();

  protected readonly formats: readonly ChartFileFormat[] = ['png', 'svg', 'csv'];
}
