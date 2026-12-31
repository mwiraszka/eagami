/// <reference types="node" />
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { AutocompleteComponent } from './autocomplete/autocomplete.component';
import { AvatarGroupComponent } from './avatar-group/avatar-group.component';
import { BarChartComponent } from './bar-chart/bar-chart.component';
import { BreadcrumbsComponent } from './breadcrumbs/breadcrumbs.component';
import { ButtonComponent } from './button/button.component';
import { CalendarComponent } from './calendar/calendar.component';
import { CandlestickChartComponent } from './candlestick-chart/candlestick-chart.component';
import { CarouselComponent } from './carousel/carousel.component';
import { CheckboxComponent } from './checkbox/checkbox.component';
import { CodeInputComponent } from './code-input/code-input.component';
import { ColorPickerComponent } from './color-picker/color-picker.component';
import { CopyButtonComponent } from './copy-button/copy-button.component';
import { DataTableComponent } from './data-table/data-table.component';
import { DatePickerComponent } from './date-picker/date-picker.component';
import { DateTimePickerComponent } from './date-time-picker/date-time-picker.component';
import { DialogComponent } from './dialog/dialog.component';
import { DrawerComponent } from './drawer/drawer.component';
import { DropdownComponent } from './dropdown/dropdown.component';
import { FileUploaderComponent } from './file-uploader/file-uploader.component';
import { GaugeComponent } from './gauge/gauge.component';
import { HeatmapComponent } from './heatmap/heatmap.component';
import { InputComponent } from './input/input.component';
import { LightboxComponent } from './lightbox/lightbox.component';
import { LineChartComponent } from './line-chart/line-chart.component';
import { MenuComponent } from './menu/menu.component';
import { MultiSelectComponent } from './multi-select/multi-select.component';
import { NumberInputComponent } from './number-input/number-input.component';
import { PieChartComponent } from './pie-chart/pie-chart.component';
import { PopoverComponent } from './popover/popover.component';
import { RadioGroupComponent } from './radio/radio-group.component';
import { RangeSliderComponent } from './range-slider/range-slider.component';
import { RatingComponent } from './rating/rating.component';
import { ScatterChartComponent } from './scatter-chart/scatter-chart.component';
import { SegmentedComponent } from './segmented/segmented.component';
import { SliderComponent } from './slider/slider.component';
import { SortableListComponent } from './sortable-list/sortable-list.component';
import { SparklineComponent } from './sparkline/sparkline.component';
import { SwitchComponent } from './switch/switch.component';
import { TableOfContentsComponent } from './table-of-contents/table-of-contents.component';
import { TabsComponent } from './tabs/tabs.component';
import { TagInputComponent } from './tag-input/tag-input.component';
import { TextareaComponent } from './textarea/textarea.component';
import { TimePickerComponent } from './time-picker/time-picker.component';
import { ToggleChipComponent } from './toggle-chip/toggle-chip.component';
import { TransferListComponent } from './transfer-list/transfer-list.component';
import { TreeComponent } from './tree/tree.component';
import { TreemapComponent } from './treemap/treemap.component';
import { VirtualListComponent } from './virtual-list/virtual-list.component';
import { WaterfallChartComponent } from './waterfall-chart/waterfall-chart.component';

/**
 * A component's host element has no role, so ARIA prohibits a name on it. Every
 * component that takes `aria-label` as an input has to clear the attribute a
 * static `aria-label="..."` leaves behind on the host.
 */

@Component({
  imports: [
    AutocompleteComponent,
    SortableListComponent,
    TableOfContentsComponent,
    TagInputComponent,
    AvatarGroupComponent,
    BarChartComponent,
    BreadcrumbsComponent,
    ButtonComponent,
    CalendarComponent,
    CandlestickChartComponent,
    CarouselComponent,
    CheckboxComponent,
    CodeInputComponent,
    ColorPickerComponent,
    CopyButtonComponent,
    DataTableComponent,
    DatePickerComponent,
    DateTimePickerComponent,
    DialogComponent,
    DrawerComponent,
    DropdownComponent,
    FileUploaderComponent,
    GaugeComponent,
    HeatmapComponent,
    InputComponent,
    LightboxComponent,
    LineChartComponent,
    MenuComponent,
    MultiSelectComponent,
    NumberInputComponent,
    PieChartComponent,
    PopoverComponent,
    RadioGroupComponent,
    RangeSliderComponent,
    RatingComponent,
    ScatterChartComponent,
    SegmentedComponent,
    SliderComponent,
    SparklineComponent,
    SwitchComponent,
    TabsComponent,
    TextareaComponent,
    TimePickerComponent,
    ToggleChipComponent,
    TransferListComponent,
    TreeComponent,
    TreemapComponent,
    VirtualListComponent,
    WaterfallChartComponent,
  ],
  template: `
    <ea-autocomplete aria-label="Name" />
    <ea-sortable-list
      aria-label="Name"
      [items]="[]" />
    <ea-table-of-contents aria-label="Name" />
    <ea-tag-input aria-label="Name" />
    <ea-avatar-group aria-label="Name" />
    <ea-bar-chart aria-label="Name" />
    <ea-breadcrumbs aria-label="Name" />
    <ea-button aria-label="Name" />
    <ea-calendar aria-label="Name" />
    <ea-carousel aria-label="Name" />
    <ea-candlestick-chart aria-label="Name" />
    <ea-checkbox aria-label="Name" />
    <ea-code-input aria-label="Name" />
    <ea-color-picker aria-label="Name" />
    <ea-copy-button
      aria-label="Name"
      value="" />
    <ea-data-table
      aria-label="Name"
      [columns]="[]"
      [data]="[]" />
    <ea-date-picker aria-label="Name" />
    <ea-date-time-picker aria-label="Name" />
    <ea-dialog aria-label="Name" />
    <ea-drawer aria-label="Name" />
    <ea-dropdown aria-label="Name" />
    <ea-file-uploader aria-label="Name" />
    <ea-gauge aria-label="Name" />
    <ea-heatmap aria-label="Name" />
    <ea-input aria-label="Name" />
    <ea-lightbox aria-label="Name" />
    <ea-line-chart aria-label="Name" />
    <ea-menu aria-label="Name" />
    <ea-multi-select aria-label="Name" />
    <ea-number-input aria-label="Name" />
    <ea-pie-chart aria-label="Name" />
    <ea-popover
      aria-label="Name"
      [anchor]="undefined" />
    <ea-radio-group aria-label="Name" />
    <ea-range-slider aria-label="Name" />
    <ea-rating aria-label="Name" />
    <ea-scatter-chart aria-label="Name" />
    <ea-segmented
      aria-label="Name"
      [options]="[]" />
    <ea-slider aria-label="Name" />
    <ea-sparkline aria-label="Name" />
    <ea-switch aria-label="Name" />
    <ea-tabs aria-label="Name" />
    <ea-textarea aria-label="Name" />
    <ea-time-picker aria-label="Name" />
    <ea-toggle-chip aria-label="Name" />
    <ea-transfer-list
      aria-label="Name"
      [items]="[]" />
    <ea-tree
      aria-label="Name"
      [nodes]="[]" />
    <ea-treemap aria-label="Name" />
    <ea-virtual-list
      aria-label="Name"
      [items]="[]"
      [itemHeight]="40"
      [viewportHeight]="200">
      <ng-template #item />
    </ea-virtual-list>
    <ea-waterfall-chart aria-label="Name" />
  `,
})
class NamedHostsComponent {}

function selectorsTakingAriaLabel(): string[] {
  const lib = join(process.cwd(), 'src/lib');
  return readdirSync(lib, { recursive: true, encoding: 'utf8' })
    .filter(file => file.endsWith('.component.ts'))
    .map(file => readFileSync(join(lib, file), 'utf8'))
    .filter(source => source.includes("alias: 'aria-label'"))
    .map(source => source.match(/selector: '([^']+)'/)?.[1] ?? '')
    .sort();
}

describe('Static aria-label on a component host', () => {
  let hosts: HTMLElement[];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NamedHostsComponent],
    }).compileComponents();
    const fixture = TestBed.createComponent(NamedHostsComponent);
    fixture.detectChanges();
    hosts = Array.from(fixture.nativeElement.children);
  });

  it('covers every component that takes aria-label', () => {
    const covered = hosts.map(host => host.localName).sort();

    expect(covered).toEqual(selectorsTakingAriaLabel());
  });

  it('is cleared from the host element', () => {
    const named = hosts.filter(host => host.hasAttribute('aria-label'));

    expect(named.map(host => host.localName)).toEqual([]);
  });
});
