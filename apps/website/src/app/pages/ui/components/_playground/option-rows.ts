import type { SelectOption } from '@eagami/ui';

import { type Signal, computed, inject } from '@angular/core';

import { WebI18nService } from '@app/i18n/web-i18n.service';
import type { WebMessages } from '@app/i18n/web-messages.types';

import { type DemoRowField, DemoRows } from './demo-rows';

export interface OptionRow {
  label: string;
  value: string;
  disabled: boolean;
}

/** A select-like demo's options as editable rows, and the option list they make. */
export interface OptionRows {
  rows: DemoRows<OptionRow>;
  fields: Signal<readonly DemoRowField<OptionRow>[]>;
  options: Signal<SelectOption[]>;
}

export function injectOptionRows(
  samples: (
    shared: WebMessages['ui']['component']['sharedOptions'],
  ) => readonly SelectOption[],
): OptionRows {
  const messages = inject(WebI18nService).messages;

  const rows = new DemoRows<OptionRow>(
    () =>
      samples(messages().ui.component.sharedOptions).map(({ value, label }) => ({
        label,
        value,
        disabled: false,
      })),
    id => ({
      label: messages().ui.component.common.newItem,
      value: `option-${id}`,
      disabled: false,
    }),
  );

  const fields = computed<readonly DemoRowField<OptionRow>[]>(() => {
    const common = messages().ui.component.common;
    return [
      { key: 'label', label: common.label, wide: true },
      { key: 'value', label: common.value, wide: true },
      { key: 'disabled', label: common.disabled, control: 'checkbox' },
    ];
  });

  const options = computed<SelectOption[]>(() =>
    rows.items().map(({ value, label, disabled }) => ({
      value,
      label,
      ...(disabled && { disabled }),
    })),
  );

  return { rows, fields, options };
}
