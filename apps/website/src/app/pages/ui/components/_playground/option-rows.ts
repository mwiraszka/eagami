import type { SelectOption } from '@eagami/ui';

import { type Signal, computed, inject } from '@angular/core';

import { WebI18nService } from '@app/i18n/web-i18n.service';
import type { WebMessages } from '@app/i18n/web-messages.types';

import { DEMO_ICONS, type DemoIconSlug } from './demo-icons';
import { type DemoRowField, DemoRows } from './demo-rows';
import { ICON_NONE, iconComponentForSlug } from './icon-knob';

export interface OptionRow {
  label: string;
  value: string;
  disabled: boolean;
  icon: string;
  description: string;
}

/** A sample option, with the icon it starts with named by its slug. */
export interface OptionSample {
  value: string;
  label: string;
  icon?: DemoIconSlug;
  description?: string;
}

type SharedOptions = WebMessages['ui']['component']['sharedOptions'];

/** The choices of an option row's icon picker, each showing its icon. */
export const ICON_CHOICES: SelectOption[] = [
  { value: ICON_NONE, label: ICON_NONE },
  ...DEMO_ICONS.map(icon => ({ value: icon.slug, label: icon.slug, icon })),
];

/** The fruit samples, with an icon and descriptions to show the options' detail. */
export function fruitSamples(shared: SharedOptions): OptionSample[] {
  return shared.fruitOptions.map(option => {
    switch (option.value) {
      case 'apple':
        return { ...option, icon: 'star', description: shared.appleDescription };
      case 'banana':
        return { ...option, description: shared.bananaDescription };
      default:
        return option;
    }
  });
}

/** A select-like demo's options as editable rows, and the option list they make. */
export interface OptionRows {
  rows: DemoRows<OptionRow>;
  fields: Signal<readonly DemoRowField<OptionRow>[]>;
  options: Signal<SelectOption[]>;
}

/**
 * @param details Adds an icon and a description to each row, for the controls
 *   that show them.
 */
export function injectOptionRows(
  samples: (shared: SharedOptions) => readonly OptionSample[],
  { details = false } = {},
): OptionRows {
  const messages = inject(WebI18nService).messages;

  const rows = new DemoRows<OptionRow>(
    () =>
      samples(messages().ui.component.sharedOptions).map(sample => ({
        label: sample.label,
        value: sample.value,
        disabled: false,
        icon: sample.icon ?? ICON_NONE,
        description: sample.description ?? '',
      })),
    id => ({
      label: messages().ui.component.common.newItem,
      value: `option-${id}`,
      disabled: false,
      icon: ICON_NONE,
      description: '',
    }),
  );

  const fields = computed<readonly DemoRowField<OptionRow>[]>(() => {
    const common = messages().ui.component.common;
    return [
      { key: 'label', label: common.label, wide: true },
      { key: 'value', label: common.value, wide: true },
      ...(details
        ? ([
            { key: 'icon', label: common.icon, control: 'select', options: ICON_CHOICES },
            { key: 'description', label: common.description, wide: true },
          ] satisfies DemoRowField<OptionRow>[])
        : []),
      { key: 'disabled', label: common.disabled, control: 'checkbox' },
    ];
  });

  const options = computed<SelectOption[]>(() =>
    rows.items().map(({ value, label, disabled, icon, description }) => ({
      value,
      label,
      ...(disabled && { disabled }),
      ...(details && {
        icon: iconComponentForSlug(icon),
        description: description || undefined,
      }),
    })),
  );

  return { rows, fields, options };
}
