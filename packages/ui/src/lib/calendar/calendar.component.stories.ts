import type { Meta, StoryObj } from '@storybook/angular';

import { DATE_PICKER_WEEKDAY_KNOBS, parseDateListKnob } from '../../playground-knobs';
import { CalendarComponent } from './calendar.component';
import { CALENDAR_KNOBS } from './calendar.component.knobs';

function dateKnob(text: unknown): Date | null {
  const [entry] = parseDateListKnob(String(text ?? ''));
  return entry instanceof Date ? entry : null;
}

const meta: Meta<CalendarComponent> = {
  title: 'Components/Calendar',
  component: CalendarComponent,
  tags: ['autodocs'],
  render: args => {
    const knobs: Record<string, unknown> = args;
    return {
      props: {
        ...args,
        value: args.value ?? new Date(2026, 5, 15),
        minDate: dateKnob(knobs['minDate']),
        maxDate: dateKnob(knobs['maxDate']),
        disabledDates: parseDateListKnob(String(knobs['disabledDates'] ?? '')),
        disabledWeekdays: DATE_PICKER_WEEKDAY_KNOBS.flatMap((knob, day) =>
          knobs[knob] ? [day] : [],
        ),
      },
      template: `
        <ea-calendar
          [label]="label"
          [required]="required"
          [optional]="optional"
          [readonly]="readonly"
          [errorMsg]="triggerError ? 'Choose a date' : errorMsg"
          (monthChanged)="monthChanged?.($event)"
          [mode]="mode"
          [size]="size"
          [disabled]="disabled"
          [weekStartsOn]="weekStartsOn"
          [minDate]="minDate"
          [maxDate]="maxDate"
          [disabledDates]="disabledDates"
          [disabledWeekdays]="disabledWeekdays"
          [value]="value"
          [range]="range" />
      `,
    };
  },
  argTypes: {
    ...CALENDAR_KNOBS.argTypes,
    weekStartsOn: {
      ...CALENDAR_KNOBS.argTypes['weekStartsOn'],
      mapping: { Sunday: 0, Monday: 1 },
    },
  },
  args: CALENDAR_KNOBS.args,
};

export default meta;
type Story = StoryObj<CalendarComponent>;

export const Playground: Story = {};

export const DateRange: Story = {
  args: {
    mode: 'range',
    range: { start: new Date(2026, 5, 9), end: new Date(2026, 5, 13) },
  },
};

export const WithError: Story = {
  args: { label: 'Arrival', required: true, errorMsg: 'Choose an arrival date' },
};

export const Disabled: Story = { args: { disabled: true } };

/** An `ng-template #day` draws under each day's number, here the price of a night. */
export const DayTemplate: Story = {
  render: () => ({
    props: {
      value: new Date(2026, 5, 15),
      price: (date: Date) => ([5, 6].includes(date.getDay()) ? 120 : 85),
    },
    template: `
      <ea-calendar aria-label="Cabin nights" [value]="value">
        <ng-template #day let-date>€{{ price(date) }}</ng-template>
      </ea-calendar>
    `,
  }),
};
