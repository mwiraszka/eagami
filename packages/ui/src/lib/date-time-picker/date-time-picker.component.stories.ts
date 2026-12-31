import { type Meta, type StoryObj, argsToTemplate } from '@storybook/angular';

import { LABEL_ICON_STORY_ARGTYPE } from '../../label-icon-story';
import { DATE_PICKER_WEEKDAY_KNOBS, parseDateListKnob } from '../../playground-knobs';
import { DateTimePickerComponent } from './date-time-picker.component';
import { DATE_TIME_PICKER_KNOBS } from './date-time-picker.component.knobs';

// The weekday toggles and the date text are demo knobs, not inputs: they are read
// into the two list inputs and kept out of the generated bindings
const DEMO_KNOBS = new Set<string>([...DATE_PICKER_WEEKDAY_KNOBS, 'disabledDates']);

const meta: Meta<DateTimePickerComponent> = {
  title: 'Components/Date Time Picker',
  component: DateTimePickerComponent,
  tags: ['autodocs'],
  parameters: {
    docs: { story: { height: '30rem' } },
  },
  render: args => {
    const knobs: Record<string, unknown> = args;
    const inputs = Object.fromEntries(
      Object.entries(knobs).filter(([name]) => !DEMO_KNOBS.has(name)),
    );
    return {
      props: {
        ...inputs,
        disabledWeekdays: DATE_PICKER_WEEKDAY_KNOBS.flatMap((knob, day) =>
          knobs[knob] ? [day] : [],
        ),
        disabledDates: parseDateListKnob(String(knobs['disabledDates'] ?? '')),
      },
      template: `<ea-date-time-picker ${argsToTemplate(inputs)} [disabledWeekdays]="disabledWeekdays" [disabledDates]="disabledDates" class="story-narrow"></ea-date-time-picker>`,
    };
  },
  argTypes: {
    ...DATE_TIME_PICKER_KNOBS.argTypes,
    labelIcon: LABEL_ICON_STORY_ARGTYPE,
    weekStartsOn: {
      ...DATE_TIME_PICKER_KNOBS.argTypes['weekStartsOn'],
      mapping: { Sunday: 0, Monday: 1 },
    },
  },
  args: DATE_TIME_PICKER_KNOBS.args,
};

export default meta;
type Story = StoryObj<DateTimePickerComponent>;

export const Playground: Story = {};

export const TwelveHourClock: Story = {
  render: () => ({
    props: { value: new Date(2027, 4, 14, 18, 30) },
    template: `<ea-date-time-picker label="Garden party" timeFormat="12h" [value]="value" class="story-narrow"></ea-date-time-picker>`,
  }),
};

export const FromNowOn: Story = {
  render: () => ({
    props: { now: new Date() },
    template: `<ea-date-time-picker label="Table for two" hint="Any time from now on" defaultTime="19:00" [minDate]="now" [minuteStep]="15" class="story-narrow"></ea-date-time-picker>`,
  }),
};

export const WithSeconds: Story = {
  render: () => ({
    props: { value: new Date(2027, 7, 2, 10, 7, 30) },
    template: `<ea-date-time-picker label="Eclipse begins" [includeSeconds]="true" [value]="value" class="story-narrow"></ea-date-time-picker>`,
  }),
};

export const ErrorState: Story = {
  render: () => ({
    template: `<ea-date-time-picker label="Arrival" errorMsg="Choose when you arrive" [required]="true" class="story-narrow"></ea-date-time-picker>`,
  }),
};

export const Disabled: Story = {
  render: () => ({
    props: { value: new Date(2027, 2, 6, 9, 0) },
    template: `<ea-date-time-picker label="Swimming lesson" [disabled]="true" [value]="value" class="story-narrow"></ea-date-time-picker>`,
  }),
};

export const RightToLeft: Story = {
  render: () => ({
    props: { value: new Date(2027, 2, 6, 9, 0) },
    template: `<div dir="rtl"><ea-date-time-picker label="Book club" [value]="value" class="story-narrow"></ea-date-time-picker></div>`,
  }),
};
