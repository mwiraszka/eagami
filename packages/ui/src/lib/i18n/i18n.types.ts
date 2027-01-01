/**
 * BCP 47 locale tags supported out of the box. Consumers select one of these
 * via `provideEagamiUi({ locale })` or `EagamiI18nService.setLocale()`.
 */
export type EagamiLocale =
  | 'en'
  | 'de'
  | 'es-ES'
  | 'fr-FR'
  | 'is'
  | 'nl'
  | 'pl'
  | 'pt-BR'
  | 'el'
  | 'ru'
  | 'uk'
  | 'he'
  | 'ar'
  | 'hi'
  | 'zh-CN';

/**
 * Display metadata for a built-in locale: the language's name in its own
 * language and a representative flag emoji.
 */
export interface EagamiLocaleMeta {
  locale: EagamiLocale;
  label: string;
  flag: string;
  /** Reading direction of the locale's script, for consumers wiring `dir`. */
  dir: 'ltr' | 'rtl';
}

/**
 * Display name, flag, and reading direction for every built-in locale, in
 * language-switcher order: English first (the default fallback), then by each
 * language's own name (Latin scripts first, then Greek, Cyrillic, Hebrew,
 * Arabic, Devanagari, and Chinese by Unicode block order). Keyed by
 * `EagamiLocale` so a locale added to the union without an entry fails to
 * compile, keeping this single source exhaustive.
 */
const LOCALE_DISPLAY = {
  en: { label: 'English', flag: '🇬🇧', dir: 'ltr' },
  de: { label: 'Deutsch', flag: '🇩🇪', dir: 'ltr' },
  'es-ES': { label: 'Español', flag: '🇪🇸', dir: 'ltr' },
  'fr-FR': { label: 'Français', flag: '🇫🇷', dir: 'ltr' },
  is: { label: 'Íslenska', flag: '🇮🇸', dir: 'ltr' },
  nl: { label: 'Nederlands', flag: '🇳🇱', dir: 'ltr' },
  pl: { label: 'Polski', flag: '🇵🇱', dir: 'ltr' },
  'pt-BR': { label: 'Português (Brasil)', flag: '🇧🇷', dir: 'ltr' },
  el: { label: 'Ελληνικά', flag: '🇬🇷', dir: 'ltr' },
  ru: { label: 'Русский', flag: '🇷🇺', dir: 'ltr' },
  uk: { label: 'Українська', flag: '🇺🇦', dir: 'ltr' },
  he: { label: 'עברית', flag: '🇮🇱', dir: 'rtl' },
  ar: { label: 'العربية', flag: '🇸🇦', dir: 'rtl' },
  hi: { label: 'हिन्दी', flag: '🇮🇳', dir: 'ltr' },
  'zh-CN': { label: '中文', flag: '🇨🇳', dir: 'ltr' },
} satisfies Record<EagamiLocale, Omit<EagamiLocaleMeta, 'locale'>>;

/**
 * Display metadata for every built-in locale. The single source the Storybook
 * locale toolbar and any consumer-built language switcher derive from, so the
 * displayed list never drifts from the locales the library ships.
 */
export const EAGAMI_LOCALE_META: readonly EagamiLocaleMeta[] = (
  Object.keys(LOCALE_DISPLAY) as EagamiLocale[]
).map(locale => ({ locale, ...LOCALE_DISPLAY[locale] }));

/**
 * Supported locales for language switchers, in display order. Derived from
 * `EAGAMI_LOCALE_META` so the two never drift.
 */
export const EAGAMI_LOCALES: readonly EagamiLocale[] = EAGAMI_LOCALE_META.map(
  m => m.locale,
);

/**
 * Every user-facing string baked into the component library, grouped by
 * component. Parameterized strings are functions so each locale controls its
 * own word order and pluralization.
 */
export interface EagamiMessages {
  alert: {
    dismiss: string;
  };
  autocomplete: {
    empty: string;
    /** Shown and announced in the suggestion list while results are loading. */
    loading: string;
  };
  avatarEditor: {
    upload: string;
    dropzone: string;
    canvas: string;
    canvasInstructions: string;
    change: string;
    revert: string;
    zoomOut: string;
    zoom: string;
    zoomIn: string;
    remove: string;
    invalidType: string;
    tooLarge: (maxMb: number) => string;
    lowResolution: string;
  };
  avatarGroup: {
    /** Accessible name of the avatar standing in for the ones a group hides. */
    more: (count: number) => string;
  };
  breadcrumbs: {
    label: string;
    showHidden: string;
  };
  chart: {
    /** Announced role of a chart's plot, in place of the generic "group". */
    roleDescription: string;
    lineChart: string;
    barChart: string;
    pieChart: string;
    candlestickChart: string;
    waterfallChart: string;
    /** Header of the data table's label column. */
    category: string;
    value: string;
    /** Header of a pie chart's percentage column. */
    share: string;
    noData: string;
    /** Header of a candlestick chart's period column. */
    period: string;
    /** A candle's opening, highest, lowest, and closing prices. */
    open: string;
    high: string;
    low: string;
    close: string;
    /** Title of a candlestick chart's price pane, shown once it has a volume pane too. */
    price: string;
    /** Header of a candlestick chart's volume column, its volume tooltip row, and the title of its volume pane. */
    volume: string;
    /** Headers of a waterfall chart's change and running total columns. */
    change: string;
    runningTotal: string;
    /** Announces the highlighted point of a line or bar chart. */
    point: (series: string, label: string, value: string) => string;
    /** Announces the highlighted slice of a pie chart. */
    slice: (label: string, value: string, percent: string) => string;
    /** Announces the highlighted candle of a candlestick chart. */
    candle: (
      label: string,
      open: string,
      high: string,
      low: string,
      close: string,
    ) => string;
    /** Adds a period's volume to the announcement `candle` makes for it. */
    candleVolume: (candle: string, volume: string) => string;
    /** Announces the highlighted change of a waterfall chart. */
    step: (label: string, change: string, runningTotal: string) => string;
    /** Announces the highlighted total of a waterfall chart. */
    stepTotal: (label: string, total: string) => string;
    /** Caption beneath the total in a donut's hole. */
    total: string;
    /** Default accessible name of a sparkline. */
    trend: string;
    /** Describes a sparkline by its first, last, lowest, and highest values. */
    trendSummary: (first: string, last: string, low: string, high: string) => string;
    /** Reads out a reference line; `label` is empty when the line has none. */
    referenceLine: (label: string, value: string) => string;
    /** Default accessible name of a gauge. */
    gauge: string;
    /** Reads out a gauge's value; `band` is the label of the band it falls in, or empty. */
    gaugeValue: (value: string, band: string) => string;
    /** Describes one band of a gauge; `label` is empty when the band has none. */
    gaugeBand: (label: string, from: string, to: string) => string;
    /** Default accessible name of a heatmap. */
    heatmap: string;
    /** Default accessible name of a treemap. */
    treemap: string;
    /** Announces the highlighted tile of a treemap that is coloured by change. */
    tileChange: (label: string, value: string, share: string, change: string) => string;
    /** Default accessible name of a scatter chart. */
    scatterChart: string;
    /** Header of a scatter chart's series column. */
    series: string;
    /** Default names of a scatter chart's horizontal and vertical axes and bubble size. */
    xValue: string;
    yValue: string;
    bubbleSize: string;
    /** Pairs a scatter chart axis name with a value, such as "Risk 12%". */
    axisValue: (name: string, value: string) => string;
    /**
     * Announces the highlighted point of a scatter chart. `x`, `y`, and `size` come
     * from `axisValue`; `label` and `size` are empty when the point has none.
     */
    scatterPoint: (
      series: string,
      label: string,
      x: string,
      y: string,
      size: string,
    ) => string;
  };
  codeInput: {
    groupLabel: (length: number) => string;
    digitLabel: (index: number, length: number) => string;
  };
  commandPalette: {
    dialogLabel: string;
    searchPlaceholder: string;
    empty: string;
  };
  colorPicker: {
    dialogLabel: string;
    placeholder: string;
    clear: string;
    hue: string;
    saturationAndValue: string;
    saturationAndValueStatus: (saturation: number, value: number) => string;
    alpha: string;
    eyedropper: string;
    presets: string;
    toggleFormat: string;
  };
  copyButton: {
    /** Default accessible name of a copy button. */
    copy: string;
    /** Announced once the value is on the clipboard. */
    copied: string;
    /** Announced when the clipboard refuses the value. */
    failed: string;
  };
  carousel: {
    /** Role descriptions read out in place of "region" and "group". */
    carousel: string;
    slide: string;
    position: (n: number, total: number) => string;
    previous: string;
    next: string;
    choose: string;
    goTo: (n: number) => string;
    pause: string;
    play: string;
  };
  lightbox: {
    /** Name of the gallery when it is given none. */
    label: string;
    /** Names a thumbnail's button by what the photo shows. */
    open: (name: string) => string;
    /** Stands in for a photo without a description. */
    photo: (n: number) => string;
    zoom: string;
  };
  dataTable: {
    /** Names the handle that resizes a column. */
    resizeColumn: (label: string) => string;
    noData: string;
    selectAllRows: string;
    selectRow: (label: string) => string;
    /** Hidden heading of the column of detail toggles. */
    detailsColumn: string;
    /** Name of the button that shows or hides a row's detail. */
    rowDetails: (label: string) => string;
  };
  /** Locale numeric formatting rules, used to group numbers even when the
   *  runtime's `Intl` lacks this locale's data (some browsers ship a reduced
   *  ICU that drops long-tail locales). */
  numberFormat: {
    /** Decimal mark, e.g. `.` (en) or `,` (de). */
    decimal: string;
    /** Grouping separator, e.g. `,` (en), `.` (de), or a no-break space (fr). */
    group: string;
    /** Digit-group sizes from the right: `[3]` for most locales, `[3, 2]` for
     *  Indian-style lakh/crore grouping. */
    grouping: readonly number[];
    /** Places an already formatted number in the locale's percent pattern, e.g.
     *  `12,5 %` (de), for runtimes whose `Intl` lacks this locale. */
    percent: (value: string) => string;
  };
  datePicker: {
    placeholder: string;
    dialogLabel: string;
    clear: string;
    previousYear: string;
    previousMonth: string;
    nextMonth: string;
    nextYear: string;
    today: string;
    rangePlaceholder: string;
    rangeDialogLabel: string;
    clearRange: string;
    rangeStartDay: (day: number) => string;
    rangeEndDay: (day: number) => string;
    chooseEndDate: string;
    /** Names the list of shortcuts beside the calendar. */
    shortcutsLabel: string;
    shortcuts: {
      yesterday: string;
      tomorrow: string;
      thisWeek: string;
      lastWeek: string;
      last7Days: string;
      last30Days: string;
      thisMonth: string;
      lastMonth: string;
      thisYear: string;
    };
    /** Names the date picker's months, and follows the heading of the button that shows them. */
    chooseMonth: string;
    /** Names the date picker's years, and follows the heading of the button that shows them. */
    chooseYear: string;
    /** Buttons that turn a page of years. */
    previousYears: string;
    nextYears: string;
    /** Abbreviated weekday names, Sunday first (index 0), for the calendar
     *  header. Bundled so the calendar localizes even when the runtime's
     *  `Intl` lacks this locale's date data. */
    weekdaysShort: readonly string[];
    /** Full month names, January first (index 0), for the calendar heading and
     *  formatted values when `Intl` cannot localize this locale. */
    months: readonly string[];
  };
  dateTimePicker: {
    placeholder: string;
    dialogLabel: string;
    clear: string;
    /** Closes the popover once a date and time are set. */
    done: string;
  };
  dialog: {
    close: string;
    confirm: string;
    cancel: string;
  };
  drawer: {
    close: string;
  };
  dropdown: {
    placeholder: string;
    clear: string;
    dialogLabel: string;
    searchPlaceholder: string;
    searchEmpty: string;
  };
  fieldLabel: {
    /** Accessible name of the button that reveals a field label's help. */
    help: (label: string) => string;
    /** Note after the label of a field that may be left empty, parentheses included. */
    optional: string;
  };
  fileUploader: {
    prompt: string;
    promptSingle: string;
    browse: string;
    removeFile: (name: string) => string;
    fileListLabel: string;
    /** Note screen readers hear on the picker when the uploader is read-only. */
    readonly: string;
    constraintsAccept: (accept: string) => string;
    constraintsMaxSize: (size: string) => string;
    constraintsMaxFiles: (count: number) => string;
    rejectionType: (name: string) => string;
    rejectionSize: (name: string, max: string) => string;
    rejectionCount: (max: number) => string;
    bytesUnit: {
      b: string;
      kb: string;
      mb: string;
      gb: string;
      tb: string;
    };
  };
  input: {
    showPassword: string;
    hidePassword: string;
    clear: string;
  };
  menu: {
    label: string;
  };
  multiSelect: {
    dialogLabel: string;
    placeholder: string;
    searchPlaceholder: string;
    searchEmpty: string;
    selectAll: string;
    clearAll: string;
    removeOption: (label: string) => string;
    selectedCount: (count: number) => string;
    create: (text: string) => string;
  };
  paginator: {
    label: string;
    rowsPerPage: string;
    itemsPerPage: string;
    resultsPerPage: string;
    productsPerPage: string;
    recordsPerPage: string;
    entriesPerPage: string;
    postsPerPage: string;
    articlesPerPage: string;
    monthsPerPage: string;
    all: string;
    range: (start: string, end: string, total: string) => string;
    previousPage: string;
    nextPage: string;
    page: (page: string) => string;
  };
  progressBar: {
    label: string;
  };
  rangeSlider: {
    lowThumbLabel: string;
    highThumbLabel: string;
  };
  rating: {
    label: string;
    valueLabel: (value: number, max: number) => string;
    clear: string;
  };
  spinner: {
    label: string;
  };
  stat: {
    /** Reads out a stat tile's rise, given its size. */
    up: (change: string) => string;
    /** Reads out a stat tile's fall, given its size. */
    down: (change: string) => string;
    unchanged: string;
  };
  stepper: {
    stepsLabel: string;
    optional: string;
    stepCompleted: string;
    stepError: string;
  };
  tag: {
    remove: string;
  };
  sortableList: {
    /** Names the handle that moves an item. */
    handle: (label: string) => string;
    /** Read after a handle's name, for both ways of moving an item without dragging. */
    instructions: string;
    /** Announced as an item is picked up, with its position counted from 1. */
    lifted: (label: string, position: number, count: number) => string;
    moved: (label: string, position: number, count: number) => string;
    dropped: (label: string, position: number, count: number) => string;
    cancelled: (label: string, position: number, count: number) => string;
  };
  splitter: {
    /** Names the handle that resizes a pane. */
    resize: (label: string) => string;
    /** Stands in for the name of a pane that has none. */
    pane: (n: number) => string;
  };
  tableOfContents: {
    /** Title over the links, when it is given none. */
    heading: string;
  };
  tagInput: {
    /** Names the list of tags already added. */
    tags: string;
    remove: (tag: string) => string;
    /** Announced as tags are added, with several joined by commas. */
    added: (tag: string) => string;
    removed: (tag: string) => string;
    /** Shown for a tag the field already holds. */
    duplicate: (tag: string) => string;
    /** Shown for a tag past the most the field takes. */
    max: (max: number) => string;
  };
  timePicker: {
    placeholder: string;
    dialogLabel: string;
    clear: string;
    hoursLabel: string;
    minutesLabel: string;
    secondsLabel: string;
    incrementHours: string;
    decrementHours: string;
    incrementMinutes: string;
    decrementMinutes: string;
    incrementSeconds: string;
    decrementSeconds: string;
    amLabel: string;
    pmLabel: string;
  };
  toast: {
    dismiss: string;
  };
  transferList: {
    sourceLabel: string;
    targetLabel: string;
    controlsLabel: string;
    moveSelectedToTarget: string;
    moveAllToTarget: string;
    moveSelectedToSource: string;
    moveAllToSource: string;
    empty: string;
    moved: (count: string, listLabel: string) => string;
  };
  tree: {
    /** Announced while a node's children are fetched. */
    loading: (label: string) => string;
    /** Announced once they are in, with how many there are. */
    loaded: (label: string, count: number) => string;
    /** Note screen readers hear on the tree when it is read-only. */
    readonly: string;
  };
  validation: {
    required: string;
    email: string;
    min: (min: number) => string;
    max: (max: number) => string;
    minlength: (requiredLength: number) => string;
    maxlength: (requiredLength: number) => string;
    pattern: string;
    invalid: string;
  };
  wordmark: {
    overline: string;
    tagline: string;
  };
}

/** A partial set of message overrides, applied per component group. */
export type EagamiMessagesOverride = {
  [G in keyof EagamiMessages]?: Partial<EagamiMessages[G]>;
};

/**
 * A self-identifying locale dictionary. Import the ones you need and register
 * them via `provideEagamiUi({ locales: [...] })` so only those ship in your
 * bundle; English is always available without registration.
 */
export interface EagamiLocaleBundle {
  locale: EagamiLocale;
  messages: EagamiMessages;
}

/** Lazily resolves a locale's dictionary, typically via a dynamic `import()`. */
export type EagamiLocaleLoader = () => Promise<EagamiLocaleBundle>;

/** Configuration accepted by `provideEagamiUi()`. */
export interface EagamiI18nConfig {
  /** Initial locale. Defaults to `'en'`. Falls back to English if not registered. */
  locale?: EagamiLocale;
  /**
   * Locale dictionaries to make available at runtime, beyond the built-in
   * English. Pass `EAGAMI_ALL_LOCALES` for every shipped language, or a subset
   * to keep your bundle lean.
   */
  locales?: readonly EagamiLocaleBundle[];
  /**
   * Lazy loaders for locale dictionaries, keyed by locale. A locale with a
   * loader stays out of the initial bundle and is fetched the first time it
   * is activated via `setLocale()` (or preloaded via `loadLocale()`). Point
   * each loader at a module that re-exports a single locale bundle so the
   * bundler emits one chunk per locale.
   */
  localeLoaders?: Partial<Record<EagamiLocale, EagamiLocaleLoader>>;
  /** Optional per-string overrides merged over the active locale's messages. */
  messages?: EagamiMessagesOverride;
}
