import type { ComponentKnobs } from '../../playground-knobs.types';

/**
 * Single source of truth for the Date and Time Picker demo's interactive controls.
 * Consumed by `date-time-picker.component.stories.ts` (as Storybook `argTypes`/`args`)
 * and by the website's component playground. `weekStartsOn` offers the day by name in
 * place of the input's 0 or 1, the seven `disable*` toggles build the `disabledWeekdays`
 * list, and the `disabledDates` text is parsed into dates and ranges, since neither
 * input is a value a flat knob can hold.
 */
export const DATE_TIME_PICKER_KNOBS: ComponentKnobs = {
  argTypes: {
    size: {
      control: 'select',
      options: ['2xs', 'xs', 'sm', 'md', 'lg', 'xl'],
    },
    format: {
      control: 'select',
      options: ['short', 'medium', 'long'],
    },
    timeFormat: {
      control: 'select',
      options: ['12h', '24h'],
    },
    includeSeconds: { control: 'boolean' },
    minuteStep: { control: 'number', min: 1, max: 30, maxLength: 2 },
    secondStep: { control: 'number', min: 1, max: 30, maxLength: 2 },
    defaultTime: { control: 'text' },
    disabled: { control: 'boolean' },
    readonly: { control: 'boolean' },
    required: { control: 'boolean' },
    optional: { control: 'boolean' },
    weekStartsOn: {
      control: 'select',
      options: ['Sunday', 'Monday'],
      demoOnly: true,
    },
    disableMondays: { control: 'boolean', demoOnly: true },
    disableTuesdays: { control: 'boolean', demoOnly: true },
    disableWednesdays: { control: 'boolean', demoOnly: true },
    disableThursdays: { control: 'boolean', demoOnly: true },
    disableFridays: { control: 'boolean', demoOnly: true },
    disableSaturdays: { control: 'boolean', demoOnly: true },
    disableSundays: { control: 'boolean', demoOnly: true },
    disabledDates: { control: 'text', demoOnly: true },
    changed: { action: 'changed' },
    triggerError: { control: 'boolean', demoOnly: true },
  },
  args: {
    label: 'Rehearsal',
    placeholder: 'Select date and time…',
    size: 'md',
    format: 'medium',
    timeFormat: '24h',
    includeSeconds: false,
    minuteStep: 5,
    secondStep: 1,
    defaultTime: '12:00',
    disabled: false,
    readonly: false,
    required: false,
    optional: false,
    weekStartsOn: 'Monday',
    disableMondays: false,
    disableTuesdays: false,
    disableWednesdays: false,
    disableThursdays: false,
    disableFridays: false,
    disableSaturdays: false,
    disableSundays: false,
    disabledDates: '',
    triggerError: false,
  },
};
