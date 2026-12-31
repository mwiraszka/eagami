import { ACCORDION_KNOBS } from './lib/accordion/accordion.component.knobs';
import { ALERT_KNOBS } from './lib/alert/alert.component.knobs';
import { AUTOCOMPLETE_KNOBS } from './lib/autocomplete/autocomplete.component.knobs';
import { AVATAR_EDITOR_KNOBS } from './lib/avatar-editor/avatar-editor.component.knobs';
import { AVATAR_GROUP_KNOBS } from './lib/avatar-group/avatar-group.component.knobs';
import { AVATAR_KNOBS } from './lib/avatar/avatar.component.knobs';
import { BADGE_KNOBS } from './lib/badge/badge.component.knobs';
import { BAR_CHART_KNOBS } from './lib/bar-chart/bar-chart.component.knobs';
import { BREADCRUMBS_KNOBS } from './lib/breadcrumbs/breadcrumbs.component.knobs';
import { BUTTON_KNOBS } from './lib/button/button.component.knobs';
import { CALENDAR_KNOBS } from './lib/calendar/calendar.component.knobs';
import { CANDLESTICK_CHART_KNOBS } from './lib/candlestick-chart/candlestick-chart.component.knobs';
import { CARD_KNOBS } from './lib/card/card.component.knobs';
import { CAROUSEL_KNOBS } from './lib/carousel/carousel.component.knobs';
import { CHECKBOX_KNOBS } from './lib/checkbox/checkbox.component.knobs';
import { CODE_INPUT_KNOBS } from './lib/code-input/code-input.component.knobs';
import { COLOR_PICKER_KNOBS } from './lib/color-picker/color-picker.component.knobs';
import { COMMAND_PALETTE_KNOBS } from './lib/command-palette/command-palette.component.knobs';
import { COPY_BUTTON_KNOBS } from './lib/copy-button/copy-button.component.knobs';
import { DATA_TABLE_KNOBS } from './lib/data-table/data-table.component.knobs';
import { DATE_PICKER_KNOBS } from './lib/date-picker/date-picker.component.knobs';
import { DATE_TIME_PICKER_KNOBS } from './lib/date-time-picker/date-time-picker.component.knobs';
import { DIALOG_KNOBS } from './lib/dialog/dialog.component.knobs';
import { DIVIDER_KNOBS } from './lib/divider/divider.component.knobs';
import { DRAWER_KNOBS } from './lib/drawer/drawer.component.knobs';
import { DROPDOWN_KNOBS } from './lib/dropdown/dropdown.component.knobs';
import { EAGAMI_WORDMARK_KNOBS } from './lib/eagami-wordmark/eagami-wordmark.component.knobs';
import { EMPTY_STATE_KNOBS } from './lib/empty-state/empty-state.component.knobs';
import { FORM_FIELD_KNOBS } from './lib/field/form-field.component.knobs';
import { FILE_UPLOADER_KNOBS } from './lib/file-uploader/file-uploader.component.knobs';
import { GAUGE_KNOBS } from './lib/gauge/gauge.component.knobs';
import { HEATMAP_KNOBS } from './lib/heatmap/heatmap.component.knobs';
import { INPUT_KNOBS } from './lib/input/input.component.knobs';
import { LIGHTBOX_KNOBS } from './lib/lightbox/lightbox.component.knobs';
import { LINE_CHART_KNOBS } from './lib/line-chart/line-chart.component.knobs';
import { MENU_KNOBS } from './lib/menu/menu.component.knobs';
import { MULTI_SELECT_KNOBS } from './lib/multi-select/multi-select.component.knobs';
import { NUMBER_INPUT_KNOBS } from './lib/number-input/number-input.component.knobs';
import { PAGINATOR_KNOBS } from './lib/paginator/paginator.component.knobs';
import { PIE_CHART_KNOBS } from './lib/pie-chart/pie-chart.component.knobs';
import { POPOVER_KNOBS } from './lib/popover/popover.component.knobs';
import { PROGRESS_BAR_KNOBS } from './lib/progress-bar/progress-bar.component.knobs';
import { RADIO_KNOBS } from './lib/radio/radio.component.knobs';
import { RANGE_SLIDER_KNOBS } from './lib/range-slider/range-slider.component.knobs';
import { RATING_KNOBS } from './lib/rating/rating.component.knobs';
import { SCATTER_CHART_KNOBS } from './lib/scatter-chart/scatter-chart.component.knobs';
import { SEGMENTED_KNOBS } from './lib/segmented/segmented.component.knobs';
import { SKELETON_KNOBS } from './lib/skeleton/skeleton.component.knobs';
import { SLIDER_KNOBS } from './lib/slider/slider.component.knobs';
import { SORTABLE_LIST_KNOBS } from './lib/sortable-list/sortable-list.component.knobs';
import { SPARKLINE_KNOBS } from './lib/sparkline/sparkline.component.knobs';
import { SPINNER_KNOBS } from './lib/spinner/spinner.component.knobs';
import { SPLITTER_KNOBS } from './lib/splitter/splitter.component.knobs';
import { STAT_KNOBS } from './lib/stat/stat.component.knobs';
import { STEPPER_KNOBS } from './lib/stepper/stepper.component.knobs';
import { SWITCH_KNOBS } from './lib/switch/switch.component.knobs';
import { TABLE_OF_CONTENTS_KNOBS } from './lib/table-of-contents/table-of-contents.component.knobs';
import { TABS_KNOBS } from './lib/tabs/tabs.component.knobs';
import { TAG_INPUT_KNOBS } from './lib/tag-input/tag-input.component.knobs';
import { TAG_KNOBS } from './lib/tag/tag.component.knobs';
import { TEXTAREA_KNOBS } from './lib/textarea/textarea.component.knobs';
import { TIME_PICKER_KNOBS } from './lib/time-picker/time-picker.component.knobs';
import { TIMELINE_KNOBS } from './lib/timeline/timeline.component.knobs';
import { TOAST_KNOBS } from './lib/toast/toast.component.knobs';
import { TOGGLE_CHIP_KNOBS } from './lib/toggle-chip/toggle-chip.component.knobs';
import { TOOLTIP_KNOBS } from './lib/tooltip/tooltip.directive.knobs';
import { TRANSFER_LIST_KNOBS } from './lib/transfer-list/transfer-list.component.knobs';
import { TREE_KNOBS } from './lib/tree/tree.component.knobs';
import { TREEMAP_KNOBS } from './lib/treemap/treemap.component.knobs';
import { VIRTUAL_LIST_KNOBS } from './lib/virtual-list/virtual-list.component.knobs';
import { WATERFALL_CHART_KNOBS } from './lib/waterfall-chart/waterfall-chart.component.knobs';

export type {
  ComponentKnobs,
  KnobArgType,
  KnobArgValue,
  KnobCondition,
} from './playground-knobs.types';

/**
 * Registry of component knob specs keyed by website slug. The website's
 * component playground looks up the active component's knobs here. Deliberately
 * NOT re-exported from `public-api`: this is demo metadata for the docs site,
 * not part of the published `@eagami/ui` surface.
 */
export const PLAYGROUND_KNOBS = {
  accordion: ACCORDION_KNOBS,
  alert: ALERT_KNOBS,
  autocomplete: AUTOCOMPLETE_KNOBS,
  avatar: AVATAR_KNOBS,
  'avatar-editor': AVATAR_EDITOR_KNOBS,
  'avatar-group': AVATAR_GROUP_KNOBS,
  badge: BADGE_KNOBS,
  'bar-chart': BAR_CHART_KNOBS,
  breadcrumbs: BREADCRUMBS_KNOBS,
  button: BUTTON_KNOBS,
  calendar: CALENDAR_KNOBS,
  'candlestick-chart': CANDLESTICK_CHART_KNOBS,
  card: CARD_KNOBS,
  carousel: CAROUSEL_KNOBS,
  checkbox: CHECKBOX_KNOBS,
  'code-input': CODE_INPUT_KNOBS,
  'color-picker': COLOR_PICKER_KNOBS,
  'command-palette': COMMAND_PALETTE_KNOBS,
  'copy-button': COPY_BUTTON_KNOBS,
  'data-table': DATA_TABLE_KNOBS,
  'date-picker': DATE_PICKER_KNOBS,
  'date-time-picker': DATE_TIME_PICKER_KNOBS,
  dialog: DIALOG_KNOBS,
  divider: DIVIDER_KNOBS,
  drawer: DRAWER_KNOBS,
  dropdown: DROPDOWN_KNOBS,
  'eagami-wordmark': EAGAMI_WORDMARK_KNOBS,
  'empty-state': EMPTY_STATE_KNOBS,
  'file-uploader': FILE_UPLOADER_KNOBS,
  'form-field': FORM_FIELD_KNOBS,
  gauge: GAUGE_KNOBS,
  heatmap: HEATMAP_KNOBS,
  input: INPUT_KNOBS,
  lightbox: LIGHTBOX_KNOBS,
  'line-chart': LINE_CHART_KNOBS,
  menu: MENU_KNOBS,
  'multi-select': MULTI_SELECT_KNOBS,
  'number-input': NUMBER_INPUT_KNOBS,
  paginator: PAGINATOR_KNOBS,
  'pie-chart': PIE_CHART_KNOBS,
  popover: POPOVER_KNOBS,
  'progress-bar': PROGRESS_BAR_KNOBS,
  radio: RADIO_KNOBS,
  'range-slider': RANGE_SLIDER_KNOBS,
  rating: RATING_KNOBS,
  'scatter-chart': SCATTER_CHART_KNOBS,
  segmented: SEGMENTED_KNOBS,
  skeleton: SKELETON_KNOBS,
  slider: SLIDER_KNOBS,
  'sortable-list': SORTABLE_LIST_KNOBS,
  sparkline: SPARKLINE_KNOBS,
  spinner: SPINNER_KNOBS,
  splitter: SPLITTER_KNOBS,
  stat: STAT_KNOBS,
  stepper: STEPPER_KNOBS,
  switch: SWITCH_KNOBS,
  'table-of-contents': TABLE_OF_CONTENTS_KNOBS,
  tabs: TABS_KNOBS,
  tag: TAG_KNOBS,
  'tag-input': TAG_INPUT_KNOBS,
  textarea: TEXTAREA_KNOBS,
  'time-picker': TIME_PICKER_KNOBS,
  timeline: TIMELINE_KNOBS,
  toast: TOAST_KNOBS,
  'toggle-chip': TOGGLE_CHIP_KNOBS,
  tooltip: TOOLTIP_KNOBS,
  'transfer-list': TRANSFER_LIST_KNOBS,
  tree: TREE_KNOBS,
  treemap: TREEMAP_KNOBS,
  'virtual-list': VIRTUAL_LIST_KNOBS,
  'waterfall-chart': WATERFALL_CHART_KNOBS,
} as const;

export type PlaygroundKnobSlug = keyof typeof PLAYGROUND_KNOBS;

/**
 * Shared slug set for `labelIcon` knobs, one list across every labelled
 * field's demo and story so the pickers all offer the same icons.
 */
export const LABEL_ICON_SLUGS = [
  'sun',
  'contrast',
  'droplet',
  'user',
  'mail',
  'calendar',
] as const;

/**
 * Calendar and date picker weekday toggles in `Date.getDay()` order, so a knob's position
 * is the weekday it disables.
 */
export const DATE_PICKER_WEEKDAY_KNOBS = [
  'disableSundays',
  'disableMondays',
  'disableTuesdays',
  'disableWednesdays',
  'disableThursdays',
  'disableFridays',
  'disableSaturdays',
] as const;

/** A date, or a span of dates that includes both of its ends. */
export type DateListKnobEntry = Date | { start: Date; end: Date };

function parseIsoDate(text: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text.trim());
  if (!match) {
    return null;
  }
  const month = Number(match[2]) - 1;
  const date = new Date(Number(match[1]), month, Number(match[3]));
  // A day past the end of its month rolls into the next one
  return date.getMonth() === month ? date : null;
}

/**
 * Reads the date picker's `disabledDates` text knob: comma-separated ISO dates,
 * with `..` between the two ends of a range. An entry that is not a date yet is
 * skipped, so text still being typed disables nothing.
 */
export function parseDateListKnob(text: string): DateListKnobEntry[] {
  const entries: DateListKnobEntry[] = [];
  for (const token of text.split(',')) {
    const parts = token.split('..').map(parseIsoDate);
    const [start, end] = parts;
    if (!start) {
      continue;
    }
    if (parts.length === 1) {
      entries.push(start);
    } else if (parts.length === 2 && end) {
      entries.push({ start, end });
    }
  }
  return entries;
}
