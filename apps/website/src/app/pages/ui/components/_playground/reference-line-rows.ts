import type { ChartReferenceLine } from '@eagami/ui';

import { type Signal, computed, inject } from '@angular/core';

import { WebI18nService } from '@app/i18n/web-i18n.service';
import type { WebMessages } from '@app/i18n/web-messages.types';

import { cellNumber } from './demo-grid';
import { type DemoRowField, DemoRows } from './demo-rows';

export interface ReferenceLineRow {
  value: string;
  label: string;
}

/** A chart demo's reference lines as editable rows, and the lines they draw. */
export interface ReferenceLineRows {
  rows: DemoRows<ReferenceLineRow>;
  fields: Signal<readonly DemoRowField<ReferenceLineRow>[]>;
  /** A line for each row whose value reads as a number. */
  lines: Signal<ChartReferenceLine[]>;
}

/**
 * @param seed The sample lines a visitor starts with.
 * @param valueLabel What a line's value measures, as its column heading.
 */
export function injectReferenceLineRows(
  seed: (messages: WebMessages) => readonly ChartReferenceLine[],
  valueLabel: (messages: WebMessages) => string,
): ReferenceLineRows {
  const messages = inject(WebI18nService).messages;

  // A new line starts at the last one's value, or the first sample's without any
  const rows: DemoRows<ReferenceLineRow> = new DemoRows(
    () =>
      seed(messages()).map(({ value, label }) => ({
        value: String(value),
        label: label ?? '',
      })),
    () => ({
      value: rows.items().at(-1)?.value ?? String(seed(messages())[0]?.value ?? 0),
      label: '',
    }),
  );

  const fields = computed<readonly DemoRowField<ReferenceLineRow>[]>(() => [
    { key: 'value', label: valueLabel(messages()) },
    { key: 'label', label: messages().ui.component.common.label, wide: true },
  ]);

  const lines = computed<ChartReferenceLine[]>(() =>
    rows.items().flatMap(({ value, label }) => {
      const number = cellNumber(value);
      return number === null ? [] : [{ value: number, label }];
    }),
  );

  return { rows, fields, lines };
}
