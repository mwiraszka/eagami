import {
  type SelectOption,
  type SelectOptionGroup,
  type SelectOptions,
  isGrouped,
} from '@eagami/ui';

import { DEMO_ICONS } from './demo-icons';
import { iconComponentName, literal, quoted, raw } from './snippet';

/** The option-group knobs shared by the select-like demos. */
export interface OptionGroupState {
  groupedOptions: boolean;
  firstGroup: string;
  firstGroupLabel: string;
  secondGroup: string;
  secondGroupLabel: string;
}

// An option's icon is a component class, which the snippet names
function optionLiteral(option: SelectOption): string {
  const slug = DEMO_ICONS.find(icon => icon === option.icon)?.slug;
  return literal({ ...option, icon: slug && raw(iconComponentName(slug)) });
}

function groupLiteral(group: SelectOptionGroup): string {
  const options = `options: [${group.options.map(optionLiteral).join(', ')}]`;
  return group.label ? `{ label: ${quoted(group.label)}, ${options} }` : `{ ${options} }`;
}

/**
 * Splits a demo's option list into the two sections its group knobs describe.
 * A group set to anything other than `heading` gives up its label, which is
 * what leaves the second group a rule and the first group nothing at all.
 */
export function demoOptionGroups(
  options: readonly SelectOption[],
  state: OptionGroupState,
): SelectOptionGroup[] {
  return [
    {
      label: state.firstGroup === 'heading' ? state.firstGroupLabel : undefined,
      options: options.slice(0, 2),
    },
    {
      label: state.secondGroup === 'heading' ? state.secondGroupLabel : undefined,
      options: options.slice(2),
    },
  ];
}

/** The `[options]` binding for the generated snippet, mirroring the live one. */
export function optionsAttribute(options: SelectOptions): string {
  const list = isGrouped(options)
    ? options.map(groupLiteral).join(', ')
    : options.map(optionLiteral).join(', ');
  return `[options]="[${list}]"`;
}
