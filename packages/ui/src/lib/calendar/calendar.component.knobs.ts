import type { ComponentKnobs } from '../../playground-knobs.types';

/**
 * Single source of truth for the Calendar demo's interactive controls.
 * Consumed by `calendar.component.stories.ts` (as Storybook `argTypes`/`args`)
 * and by the website's component playground. The bounds and `disabledDates` are
 * text parsed into dates, `weekStartsOn` offers the day by name, and the seven
 * `disable*` toggles build the `disabledWeekdays` list.
 */
export const CALENDAR_KNOBS: ComponentKnobs = {
  argTypes: {
    mode: {
      control: 'select',
      options: ['single', 'range'],
    },
    size: {
      control: 'select',
      options: ['2xs', 'xs', 'sm', 'md', 'lg', 'xl'],
    },
    weekStartsOn: {
      control: 'select',
      options: ['Sunday', 'Monday'],
      demoOnly: true,
    },
    minDate: { control: 'text', demoOnly: true },
    maxDate: { control: 'text', demoOnly: true },
    disabledDates: { control: 'text', demoOnly: true },
    disabled: { control: 'boolean' },
    readonly: { control: 'boolean' },
    required: { control: 'boolean' },
    optional: { control: 'boolean' },
    disableMondays: { control: 'boolean', demoOnly: true },
    disableTuesdays: { control: 'boolean', demoOnly: true },
    disableWednesdays: { control: 'boolean', demoOnly: true },
    disableThursdays: { control: 'boolean', demoOnly: true },
    disableFridays: { control: 'boolean', demoOnly: true },
    disableSaturdays: { control: 'boolean', demoOnly: true },
    disableSundays: { control: 'boolean', demoOnly: true },
    changed: { action: 'changed' },
    rangeChanged: { action: 'rangeChanged' },
    monthChanged: { action: 'monthChanged' },
    triggerError: { control: 'boolean', demoOnly: true },
  },
  args: {
    label: 'Community events',
    mode: 'single',
    size: 'md',
    weekStartsOn: 'Monday',
    minDate: '',
    maxDate: '',
    disabledDates: '',
    disabled: false,
    readonly: false,
    required: false,
    optional: false,
    disableMondays: false,
    disableTuesdays: false,
    disableWednesdays: false,
    disableThursdays: false,
    disableFridays: false,
    disableSaturdays: false,
    disableSundays: false,
    triggerError: false,
  },
};
