import type { Routes } from '@angular/router';

import { UI_COMPONENTS } from '@app/data/ui-components';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/home/home-page.component').then(c => c.HomePageComponent),
    pathMatch: 'full',
  },
  {
    path: 'privacy',
    loadComponent: () =>
      import('./pages/legal/privacy/privacy-page.component').then(
        c => c.PrivacyPageComponent,
      ),
  },
  {
    path: 'terms',
    loadComponent: () =>
      import('./pages/legal/terms/terms-page.component').then(c => c.TermsPageComponent),
  },
  {
    path: 'ui',
    loadComponent: () =>
      import('./pages/ui/ui-shell/ui-shell.component').then(c => c.UiShellComponent),
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./pages/ui/ui-index/ui-index-page.component').then(
            c => c.UiIndexPageComponent,
          ),
        pathMatch: 'full',
      },
      {
        path: 'design-tokens',
        loadComponent: () =>
          import('./pages/ui/ui-tokens/ui-tokens-page.component').then(
            c => c.UiTokensPageComponent,
          ),
      },
      {
        path: 'setup',
        loadComponent: () =>
          import('./pages/ui/ui-setup/ui-setup-page.component').then(
            c => c.UiSetupPageComponent,
          ),
      },
      {
        path: 'theme-builder',
        loadComponent: () =>
          import('./pages/ui/ui-theme-builder/ui-theme-builder-page.component').then(
            c => c.UiThemeBuilderPageComponent,
          ),
      },
      {
        path: 'icons',
        loadComponent: () =>
          import('./pages/ui/ui-icons/ui-icons-page.component').then(
            c => c.UiIconsPageComponent,
          ),
      },
      {
        path: 'i18n',
        loadComponent: () =>
          import('./pages/ui/ui-i18n/ui-i18n-page.component').then(
            c => c.UiI18nPageComponent,
          ),
      },
      {
        path: 'accessibility',
        loadComponent: () =>
          import('./pages/ui/ui-accessibility/ui-accessibility-page.component').then(
            c => c.UiAccessibilityPageComponent,
          ),
      },
      {
        path: 'changelog',
        loadComponent: () =>
          import('./pages/ui/ui-changelog/ui-changelog-page.component').then(
            c => c.UiChangelogPageComponent,
          ),
      },
      {
        path: 'components',
        pathMatch: 'full',
        redirectTo: () => `components/${UI_COMPONENTS[0].slug}`,
      },
      {
        path: 'components/accordion',
        loadComponent: () =>
          import('./pages/ui/components/accordion/accordion-demo-page.component').then(
            c => c.AccordionDemoPageComponent,
          ),
      },
      {
        path: 'components/alert',
        loadComponent: () =>
          import('./pages/ui/components/alert/alert-demo-page.component').then(
            c => c.AlertDemoPageComponent,
          ),
      },
      {
        path: 'components/autocomplete',
        loadComponent: () =>
          import('./pages/ui/components/autocomplete/autocomplete-demo-page.component').then(
            c => c.AutocompleteDemoPageComponent,
          ),
      },
      {
        path: 'components/avatar',
        loadComponent: () =>
          import('./pages/ui/components/avatar/avatar-demo-page.component').then(
            c => c.AvatarDemoPageComponent,
          ),
      },
      {
        path: 'components/avatar-editor',
        loadComponent: () =>
          import('./pages/ui/components/avatar-editor/avatar-editor-demo-page.component').then(
            c => c.AvatarEditorDemoPageComponent,
          ),
      },
      {
        path: 'components/avatar-group',
        loadComponent: () =>
          import('./pages/ui/components/avatar-group/avatar-group-demo-page.component').then(
            c => c.AvatarGroupDemoPageComponent,
          ),
      },
      {
        path: 'components/badge',
        loadComponent: () =>
          import('./pages/ui/components/badge/badge-demo-page.component').then(
            c => c.BadgeDemoPageComponent,
          ),
      },
      {
        path: 'components/bar-chart',
        loadComponent: () =>
          import('./pages/ui/components/bar-chart/bar-chart-demo-page.component').then(
            c => c.BarChartDemoPageComponent,
          ),
      },
      {
        path: 'components/breadcrumbs',
        loadComponent: () =>
          import('./pages/ui/components/breadcrumbs/breadcrumbs-demo-page.component').then(
            c => c.BreadcrumbsDemoPageComponent,
          ),
      },
      {
        path: 'components/button',
        loadComponent: () =>
          import('./pages/ui/components/button/button-demo-page.component').then(
            c => c.ButtonDemoPageComponent,
          ),
      },
      {
        path: 'components/calendar',
        loadComponent: () =>
          import('./pages/ui/components/calendar/calendar-demo-page.component').then(
            c => c.CalendarDemoPageComponent,
          ),
      },
      {
        path: 'components/candlestick-chart',
        loadComponent: () =>
          import('./pages/ui/components/candlestick-chart/candlestick-chart-demo-page.component').then(
            c => c.CandlestickChartDemoPageComponent,
          ),
      },
      {
        path: 'components/card',
        loadComponent: () =>
          import('./pages/ui/components/card/card-demo-page.component').then(
            c => c.CardDemoPageComponent,
          ),
      },
      {
        path: 'components/carousel',
        loadComponent: () =>
          import('./pages/ui/components/carousel/carousel-demo-page.component').then(
            c => c.CarouselDemoPageComponent,
          ),
      },
      {
        path: 'components/checkbox',
        loadComponent: () =>
          import('./pages/ui/components/checkbox/checkbox-demo-page.component').then(
            c => c.CheckboxDemoPageComponent,
          ),
      },
      {
        path: 'components/code-input',
        loadComponent: () =>
          import('./pages/ui/components/code-input/code-input-demo-page.component').then(
            c => c.CodeInputDemoPageComponent,
          ),
      },
      {
        path: 'components/color-picker',
        loadComponent: () =>
          import('./pages/ui/components/color-picker/color-picker-demo-page.component').then(
            c => c.ColorPickerDemoPageComponent,
          ),
      },
      {
        path: 'components/command-palette',
        loadComponent: () =>
          import('./pages/ui/components/command-palette/command-palette-demo-page.component').then(
            c => c.CommandPaletteDemoPageComponent,
          ),
      },
      {
        path: 'components/copy-button',
        loadComponent: () =>
          import('./pages/ui/components/copy-button/copy-button-demo-page.component').then(
            c => c.CopyButtonDemoPageComponent,
          ),
      },
      {
        path: 'components/data-table',
        loadComponent: () =>
          import('./pages/ui/components/data-table/data-table-demo-page.component').then(
            c => c.DataTableDemoPageComponent,
          ),
      },
      {
        path: 'components/date-picker',
        loadComponent: () =>
          import('./pages/ui/components/date-picker/date-picker-demo-page.component').then(
            c => c.DatePickerDemoPageComponent,
          ),
      },
      {
        path: 'components/date-time-picker',
        loadComponent: () =>
          import('./pages/ui/components/date-time-picker/date-time-picker-demo-page.component').then(
            c => c.DateTimePickerDemoPageComponent,
          ),
      },
      {
        path: 'components/dialog',
        loadComponent: () =>
          import('./pages/ui/components/dialog/dialog-demo-page.component').then(
            c => c.DialogDemoPageComponent,
          ),
      },
      {
        path: 'components/divider',
        loadComponent: () =>
          import('./pages/ui/components/divider/divider-demo-page.component').then(
            c => c.DividerDemoPageComponent,
          ),
      },
      {
        path: 'components/drawer',
        loadComponent: () =>
          import('./pages/ui/components/drawer/drawer-demo-page.component').then(
            c => c.DrawerDemoPageComponent,
          ),
      },
      {
        path: 'components/dropdown',
        loadComponent: () =>
          import('./pages/ui/components/dropdown/dropdown-demo-page.component').then(
            c => c.DropdownDemoPageComponent,
          ),
      },
      {
        path: 'components/eagami-wordmark',
        loadComponent: () =>
          import('./pages/ui/components/eagami-wordmark/eagami-wordmark-demo-page.component').then(
            c => c.EagamiWordmarkDemoPageComponent,
          ),
      },
      {
        path: 'components/empty-state',
        loadComponent: () =>
          import('./pages/ui/components/empty-state/empty-state-demo-page.component').then(
            c => c.EmptyStateDemoPageComponent,
          ),
      },
      {
        path: 'components/file-uploader',
        loadComponent: () =>
          import('./pages/ui/components/file-uploader/file-uploader-demo-page.component').then(
            c => c.FileUploaderDemoPageComponent,
          ),
      },
      {
        path: 'components/form-field',
        loadComponent: () =>
          import('./pages/ui/components/form-field/form-field-demo-page.component').then(
            c => c.FormFieldDemoPageComponent,
          ),
      },
      {
        path: 'components/gauge',
        loadComponent: () =>
          import('./pages/ui/components/gauge/gauge-demo-page.component').then(
            c => c.GaugeDemoPageComponent,
          ),
      },
      {
        path: 'components/heatmap',
        loadComponent: () =>
          import('./pages/ui/components/heatmap/heatmap-demo-page.component').then(
            c => c.HeatmapDemoPageComponent,
          ),
      },
      {
        path: 'components/input',
        loadComponent: () =>
          import('./pages/ui/components/input/input-demo-page.component').then(
            c => c.InputDemoPageComponent,
          ),
      },
      {
        path: 'components/lightbox',
        loadComponent: () =>
          import('./pages/ui/components/lightbox/lightbox-demo-page.component').then(
            c => c.LightboxDemoPageComponent,
          ),
      },
      {
        path: 'components/line-chart',
        loadComponent: () =>
          import('./pages/ui/components/line-chart/line-chart-demo-page.component').then(
            c => c.LineChartDemoPageComponent,
          ),
      },
      {
        path: 'components/menu',
        loadComponent: () =>
          import('./pages/ui/components/menu/menu-demo-page.component').then(
            c => c.MenuDemoPageComponent,
          ),
      },
      {
        path: 'components/multi-select',
        loadComponent: () =>
          import('./pages/ui/components/multi-select/multi-select-demo-page.component').then(
            c => c.MultiSelectDemoPageComponent,
          ),
      },
      {
        path: 'components/number-input',
        loadComponent: () =>
          import('./pages/ui/components/number-input/number-input-demo-page.component').then(
            c => c.NumberInputDemoPageComponent,
          ),
      },
      {
        path: 'components/paginator',
        loadComponent: () =>
          import('./pages/ui/components/paginator/paginator-demo-page.component').then(
            c => c.PaginatorDemoPageComponent,
          ),
      },
      {
        path: 'components/pie-chart',
        loadComponent: () =>
          import('./pages/ui/components/pie-chart/pie-chart-demo-page.component').then(
            c => c.PieChartDemoPageComponent,
          ),
      },
      {
        path: 'components/popover',
        loadComponent: () =>
          import('./pages/ui/components/popover/popover-demo-page.component').then(
            c => c.PopoverDemoPageComponent,
          ),
      },
      {
        path: 'components/progress-bar',
        loadComponent: () =>
          import('./pages/ui/components/progress-bar/progress-bar-demo-page.component').then(
            c => c.ProgressBarDemoPageComponent,
          ),
      },
      {
        path: 'components/radio',
        loadComponent: () =>
          import('./pages/ui/components/radio/radio-demo-page.component').then(
            c => c.RadioDemoPageComponent,
          ),
      },
      {
        path: 'components/range-slider',
        loadComponent: () =>
          import('./pages/ui/components/range-slider/range-slider-demo-page.component').then(
            c => c.RangeSliderDemoPageComponent,
          ),
      },
      {
        path: 'components/rating',
        loadComponent: () =>
          import('./pages/ui/components/rating/rating-demo-page.component').then(
            c => c.RatingDemoPageComponent,
          ),
      },
      {
        path: 'components/scatter-chart',
        loadComponent: () =>
          import('./pages/ui/components/scatter-chart/scatter-chart-demo-page.component').then(
            c => c.ScatterChartDemoPageComponent,
          ),
      },
      {
        path: 'components/segmented',
        loadComponent: () =>
          import('./pages/ui/components/segmented/segmented-demo-page.component').then(
            c => c.SegmentedDemoPageComponent,
          ),
      },
      {
        path: 'components/skeleton',
        loadComponent: () =>
          import('./pages/ui/components/skeleton/skeleton-demo-page.component').then(
            c => c.SkeletonDemoPageComponent,
          ),
      },
      {
        path: 'components/slider',
        loadComponent: () =>
          import('./pages/ui/components/slider/slider-demo-page.component').then(
            c => c.SliderDemoPageComponent,
          ),
      },
      {
        path: 'components/sortable-list',
        loadComponent: () =>
          import('./pages/ui/components/sortable-list/sortable-list-demo-page.component').then(
            c => c.SortableListDemoPageComponent,
          ),
      },
      {
        path: 'components/sparkline',
        loadComponent: () =>
          import('./pages/ui/components/sparkline/sparkline-demo-page.component').then(
            c => c.SparklineDemoPageComponent,
          ),
      },
      {
        path: 'components/spinner',
        loadComponent: () =>
          import('./pages/ui/components/spinner/spinner-demo-page.component').then(
            c => c.SpinnerDemoPageComponent,
          ),
      },
      {
        path: 'components/splitter',
        loadComponent: () =>
          import('./pages/ui/components/splitter/splitter-demo-page.component').then(
            c => c.SplitterDemoPageComponent,
          ),
      },
      {
        path: 'components/stat',
        loadComponent: () =>
          import('./pages/ui/components/stat/stat-demo-page.component').then(
            c => c.StatDemoPageComponent,
          ),
      },
      {
        path: 'components/stepper',
        loadComponent: () =>
          import('./pages/ui/components/stepper/stepper-demo-page.component').then(
            c => c.StepperDemoPageComponent,
          ),
      },
      {
        path: 'components/switch',
        loadComponent: () =>
          import('./pages/ui/components/switch/switch-demo-page.component').then(
            c => c.SwitchDemoPageComponent,
          ),
      },
      {
        path: 'components/table-of-contents',
        loadComponent: () =>
          import('./pages/ui/components/table-of-contents/table-of-contents-demo-page.component').then(
            c => c.TableOfContentsDemoPageComponent,
          ),
      },
      {
        path: 'components/tabs',
        loadComponent: () =>
          import('./pages/ui/components/tabs/tabs-demo-page.component').then(
            c => c.TabsDemoPageComponent,
          ),
      },
      {
        path: 'components/tag',
        loadComponent: () =>
          import('./pages/ui/components/tag/tag-demo-page.component').then(
            c => c.TagDemoPageComponent,
          ),
      },
      {
        path: 'components/tag-input',
        loadComponent: () =>
          import('./pages/ui/components/tag-input/tag-input-demo-page.component').then(
            c => c.TagInputDemoPageComponent,
          ),
      },
      {
        path: 'components/textarea',
        loadComponent: () =>
          import('./pages/ui/components/textarea/textarea-demo-page.component').then(
            c => c.TextareaDemoPageComponent,
          ),
      },
      {
        path: 'components/time-picker',
        loadComponent: () =>
          import('./pages/ui/components/time-picker/time-picker-demo-page.component').then(
            c => c.TimePickerDemoPageComponent,
          ),
      },
      {
        path: 'components/timeline',
        loadComponent: () =>
          import('./pages/ui/components/timeline/timeline-demo-page.component').then(
            c => c.TimelineDemoPageComponent,
          ),
      },
      {
        path: 'components/toast',
        loadComponent: () =>
          import('./pages/ui/components/toast/toast-demo-page.component').then(
            c => c.ToastDemoPageComponent,
          ),
      },
      {
        path: 'components/toggle-chip',
        loadComponent: () =>
          import('./pages/ui/components/toggle-chip/toggle-chip-demo-page.component').then(
            c => c.ToggleChipDemoPageComponent,
          ),
      },
      {
        path: 'components/tooltip',
        loadComponent: () =>
          import('./pages/ui/components/tooltip/tooltip-demo-page.component').then(
            c => c.TooltipDemoPageComponent,
          ),
      },
      {
        path: 'components/transfer-list',
        loadComponent: () =>
          import('./pages/ui/components/transfer-list/transfer-list-demo-page.component').then(
            c => c.TransferListDemoPageComponent,
          ),
      },
      {
        path: 'components/tree',
        loadComponent: () =>
          import('./pages/ui/components/tree/tree-demo-page.component').then(
            c => c.TreeDemoPageComponent,
          ),
      },
      {
        path: 'components/treemap',
        loadComponent: () =>
          import('./pages/ui/components/treemap/treemap-demo-page.component').then(
            c => c.TreemapDemoPageComponent,
          ),
      },
      {
        path: 'components/virtual-list',
        loadComponent: () =>
          import('./pages/ui/components/virtual-list/virtual-list-demo-page.component').then(
            c => c.VirtualListDemoPageComponent,
          ),
      },
      {
        path: 'components/waterfall-chart',
        loadComponent: () =>
          import('./pages/ui/components/waterfall-chart/waterfall-chart-demo-page.component').then(
            c => c.WaterfallChartDemoPageComponent,
          ),
      },
    ],
  },
  {
    path: '**',
    loadComponent: () =>
      import('./pages/not-found/not-found-page.component').then(
        c => c.NotFoundPageComponent,
      ),
  },
];
