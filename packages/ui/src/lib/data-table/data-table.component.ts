import { NgTemplateOutlet, isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  PLATFORM_ID,
  type TemplateRef,
  ViewEncapsulation,
  afterRenderEffect,
  computed,
  contentChild,
  effect,
  inject,
  input,
  model,
  output,
  signal,
  untracked,
  viewChild,
  viewChildren,
} from '@angular/core';

import { CheckboxComponent } from '../checkbox/checkbox.component';
import {
  contextMenuPoint,
  isContextMenuShortcut,
} from '../context-menu/context-menu-request';
import { watchLongPress } from '../context-menu/long-press';
import { isRtl } from '../direction';
import { EagamiI18nService } from '../i18n/i18n.service';
import { ArrowDownIconComponent } from '../icons/arrow-down.component';
import { ArrowUpIconComponent } from '../icons/arrow-up.component';
import { ChevronRightIconComponent } from '../icons/chevron-right.component';
import { ChevronsUpDownIconComponent } from '../icons/chevrons-up-down.component';
import { type PopoverAnchorPoint } from '../popover/popover-positioning';
import { type EaSize } from '../sizes';
import { SkeletonComponent } from '../skeleton/skeleton.component';
import { uniqueId } from '../unique-id';
import { DataTableResizeHandleDirective } from './data-table-resize-handle.directive';

/** Vertical density preset for table rows and header cells. */
export type DataTableDensity = 'compact' | 'comfortable' | 'spacious';

/** Visual size of the table's text, paddings, and icons. */
export type DataTableSize = EaSize;

/** How column widths are worked out: from the cells' content, or from the columns' `width`s alone. */
export type DataTableLayout = 'auto' | 'fixed';

/** Sort direction; `null` means no sort is applied. */
export type DataTableSortDirection = 'asc' | 'desc' | null;

/** Edge of the table a pinned column stays in view at, following the reading direction. */
export type DataTablePin = 'start' | 'end';

/** Column widths in px by column `key`. */
export type DataTableWidths = Readonly<Record<string, number>>;

const DEFAULT_MIN_WIDTH = 64;
const MAX_WIDTH = 2000;

// Pinned columns let go once they would take up more of the visible table than this
const MAX_PINNED_SHARE = 0.6;

/** What the table draws a column's cells with, worked out once for all of them. */
interface ColumnLook {
  classes: string;
  width: string | null;
  insetStart: string | null;
  insetEnd: string | null;
}

function sameNumbers(a: readonly number[], b: readonly number[]): boolean {
  return a.length === b.length && a.every((value, i) => value === b[i]);
}

function isModifiedClick(event: MouseEvent): boolean {
  return (
    event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey
  );
}

const CELL_CONTROL_SELECTOR =
  'a[href], button, input, select, textarea, label, summary, [role="button"], [role="link"], [role="checkbox"], [role="switch"], [role="menuitem"], [role="tab"]';

// Whether the event came from a control a cell template put in the row, as opposed to
// the row's own link
function isFromCellControl(event: Event): boolean {
  const row = event.currentTarget;
  const control =
    event.target instanceof Element ? event.target.closest(CELL_CONTROL_SELECTOR) : null;
  return (
    !!control &&
    row instanceof Element &&
    row !== control &&
    row.contains(control) &&
    !control.classList.contains('ea-data-table__row-link')
  );
}

/** Column definition for the data table, including optional cell/header templates. */
export interface DataTableColumn<T = Record<string, unknown>> {
  key: string;
  label: string;
  sortable?: boolean;
  align?: 'left' | 'center' | 'right';
  width?: string;
  /**
   * Keeps the column in view at the start or end of the table while the rest scrolls
   * sideways. Meant for the first or last columns; on a table too narrow to spare the
   * room, pinned columns scroll with the others.
   */
  pin?: DataTablePin;
  /** Set to `false` to leave the column out of a `resizable` table's resizing. */
  resizable?: boolean;
  /** Narrowest the user can make the column, in px; 64 by default. */
  minWidth?: number;
  format?: (value: unknown) => string;
  cellTemplate?: TemplateRef<{ $implicit: T; value: unknown }>;
  headerTemplate?: TemplateRef<{ $implicit: DataTableColumn<T> }>;
  /** Shown in this column's cells while the table is `loading`, in place of a skeleton bar. */
  placeholderTemplate?: TemplateRef<{ $implicit: DataTableColumn<T>; index: number }>;
  /**
   * What the column shows in the table's footer row, such as a total or an average. A
   * number goes through `format`; text is shown as it is. The row appears once any column
   * has a `footer` or a `footerTemplate`.
   */
  footer?: string | number;
  /** Draws the column's footer cell, in place of the plain `footer` value. */
  footerTemplate?: TemplateRef<{
    $implicit: DataTableColumn<T>;
    value: string | number | undefined;
  }>;
  /**
   * Set to `false` for a column whose cells hold links or buttons of their own, to keep
   * them out of the link `rowHref` gives every cell: a link inside a link is invalid, and
   * the row's links after the first are hidden from assistive technology. A click
   * elsewhere in the cell still activates the row.
   */
  rowLink?: boolean;
}

/** A body row's context-menu request, as `rowContextMenu` emits it. */
export interface DataTableRowContextMenuEvent<T = Record<string, unknown>> {
  /** The row's data. */
  readonly row: T;
  /** The row's `<tr>`, for anchoring a menu or popover to the row. */
  readonly rowElement: HTMLElement;
  /** Where to open a menu: the pointer, or below the focused row or cell for a keyboard request. */
  readonly point: PopoverAnchorPoint;
  /**
   * The originating event, or a stand-in `contextmenu` event for a touch long press;
   * call `preventDefault()` on it to claim the request, which also suppresses the
   * browser's own menu.
   */
  readonly event: MouseEvent | KeyboardEvent;
}

const SELECTION_NEEDS_TRACK_BY =
  'ea-data-table: `selectable` needs `trackBy`, whose values key the selection';
const DETAILS_NEED_TRACK_BY =
  'ea-data-table: a `rowDetail` template needs `trackBy`, whose values key the expanded rows';

/** How many of the rows shown are selected. */
type VisibleSelection = 'none' | 'some' | 'all';

/** Current sort state: which column is sorted and in which direction. */
export interface DataTableSortState {
  column: string;
  direction: DataTableSortDirection;
}

/**
 * Table for tabular data with sortable columns, sticky headers, and density
 * presets. Supports striping, borders, hoverable rows, row selection, a footer row
 * for totals, and custom cell, header or footer templates via `ng-template`. Sort and
 * selection state are exposed as two-way `model()` bindings.
 */
@Component({
  selector: 'ea-data-table',
  imports: [
    ArrowDownIconComponent,
    ArrowUpIconComponent,
    CheckboxComponent,
    DataTableResizeHandleDirective,
    ChevronRightIconComponent,
    ChevronsUpDownIconComponent,
    NgTemplateOutlet,
    SkeletonComponent,
  ],
  templateUrl: './data-table.component.html',
  styleUrl: './data-table.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[attr.aria-label]': 'null',
    '[attr.aria-labelledby]': 'null',
  },
  encapsulation: ViewEncapsulation.None,
})
export class DataTableComponent<T = Record<string, unknown>> {
  private readonly i18n = inject(EagamiI18nService);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly scrollEl = viewChild.required<ElementRef<HTMLElement>>('scrollEl');
  private readonly headCells = viewChildren<ElementRef<HTMLElement>>('headCell');
  private readonly rowEls = viewChildren<ElementRef<HTMLElement>>('rowEl');
  private readonly footRow = viewChild<ElementRef<HTMLElement>>('footRow');

  // Roving-tabindex active cell for grid navigation. Row 0 is the header row;
  // body rows are 1..N, then the footer row. Only meaningful while `navigable` is true.
  private readonly activeCell = signal<{ row: number; col: number }>({ row: 0, col: 0 });

  // Rows skipped per PageUp/PageDown within the grid body
  private static readonly PAGE_JUMP = 10;

  // Set by a Shift+F10 nobody claimed, so the `contextmenu` event the browser follows
  // it with is not reported a second time; cleared by the key's release or a pointer press
  private keyboardRequestPending = false;

  readonly columns = input.required<readonly DataTableColumn<T>[]>();
  readonly data = input.required<readonly T[]>();
  /**
   * Rows holding each column's widest content. They are laid out but never shown,
   * so column widths come from them rather than from whichever rows are in `data`,
   * and stay put across pages and while data loads. Moot with `stickyHeader`, whose
   * columns share the width equally unless given a `width`.
   */
  readonly sizingRows = input<readonly T[]>([]);
  /** Accessible name for the table, announced when it takes focus as a grid. */
  readonly ariaLabel = input<string | undefined>(undefined, { alias: 'aria-label' });
  /** Space-separated ids of the elements whose text names the table, such as a heading; wins over `ariaLabel`. */
  readonly ariaLabelledby = input<string | undefined>(undefined, {
    alias: 'aria-labelledby',
  });
  /** Visible caption rendered above the table; also names it for assistive technology. */
  readonly caption = input<string | undefined>(undefined);
  readonly trackBy = input<keyof T | undefined>(undefined);
  readonly density = input<DataTableDensity>('comfortable');
  /** Visual size of the table; density paddings and icons scale with it. */
  readonly size = input<DataTableSize>('md');
  readonly stickyHeader = input<boolean>(false);
  readonly striped = input<boolean>(false);
  readonly hoverable = input<boolean>(true);
  readonly bordered = input<boolean>(false);
  /** Keeps every cell on one line, so a narrow viewport scrolls the table sideways instead of wrapping its text. */
  readonly nowrap = input<boolean>(false);
  /**
   * How column widths are worked out. `auto` sizes columns by their content. `fixed`
   * holds every column at its `width` whatever its cells hold, at any viewport width,
   * scrolling the table sideways when they don't fit and sharing what is left among
   * columns without one, so the table keeps its shape while loading and as data changes.
   * Content wider than its column overflows it, so cells in a fixed layout should fit
   * or truncate. Moot with `stickyHeader`, whose rows always lay out this way.
   */
  readonly layout = input<DataTableLayout>('auto');
  /**
   * Lets the user resize columns from a handle at each header cell's edge: by dragging
   * it, by clicking it and then where the edge should go, or with the arrow keys.
   */
  readonly resizable = input<boolean>(false);
  readonly noDataText = input<string | undefined>(undefined);
  /** Enables grid keyboard navigation: `role="grid"`, roving tabindex, and arrow-key cell movement. */
  readonly navigable = input<boolean>(false);
  /** Marks body rows as clickable: shows a pointer cursor and emits `rowActivate` on click or Enter/Space. Independent of `hoverable` and `navigable`. */
  readonly clickable = input<boolean>(false);
  /**
   * Gives a row its link target, or `null` for none. Every cell of the row then holds
   * a real link, unless its column sets `rowLink: false`, so the browser shows the
   * target on hover and a modified click opens it elsewhere, while a plain click still
   * emits `rowActivate` for the app to route. A row given `null` is inert: no link,
   * hover highlight, focus or activation.
   */
  readonly rowHref = input<((row: T) => string | null) | undefined>(undefined);
  /**
   * Shows placeholder rows in place of the data while it loads, and marks the table
   * busy for assistive technology. A placeholder row stands as tall as a row of text,
   * and `sizingRows` keep the columns at their loaded widths.
   */
  readonly loading = input<boolean>(false);
  /** How many placeholder rows to show while `loading`. */
  readonly loadingRowCount = input<number>(5);
  /**
   * Adds a leading checkbox column for selecting rows, headed by a checkbox that
   * selects or clears every row shown. Needs `trackBy`, whose values key the selection.
   */
  readonly selectable = input<boolean>(false);
  /** Names a row in its selection checkbox's label; defaults to the row's first column. */
  readonly rowLabel = input<((row: T) => string) | undefined>(undefined);

  /**
   * Leaves sorting to the app, for rows that come from a server: they stay in the order
   * `data` gives them, while the headers still show the sort and report it through
   * `sorted`. Without it a page of server-sorted rows would be sorted again by itself.
   */
  readonly remoteSort = input<boolean>(false);

  readonly sort = model<DataTableSortState>({ column: '', direction: null });

  /**
   * The `trackBy` values of the selected rows, two-way bindable via `[(selection)]`.
   * Rows that leave `data`, such as those on another page, stay selected.
   */
  readonly selection = model<readonly T[keyof T][]>([]);
  /**
   * The `trackBy` values of the rows whose `rowDetail` is showing, two-way bindable
   * via `[(expanded)]`.
   */
  readonly expanded = model<readonly T[keyof T][]>([]);
  /**
   * Column widths in px by column `key`, two-way bindable via `[(widths)]` to save and
   * restore them. Empty until the user first resizes a column, which records them all;
   * a column listed here is held at that width, ahead of its own `width`.
   */
  readonly widths = model<DataTableWidths>({});
  /** Keeps one row's detail open at a time; opening another closes the one before. */
  readonly expandOne = input<boolean>(false);

  /** Fires whenever the sort column or direction changes via header click. */
  readonly sorted = output<DataTableSortState>();

  /** Fires with the row's data when a body row is activated by click or Enter/Space while `clickable` is set. */
  readonly rowActivate = output<T>();

  /**
   * Fires when a body row's context menu is requested: by right-click or long press,
   * or by Shift+F10 or the context-menu key with focus in the row. Call
   * `event.preventDefault()` when opening a menu of your own.
   */
  readonly rowContextMenu = output<DataTableRowContextMenuEvent<T>>();

  readonly noDataTemplate = contentChild<TemplateRef<unknown>>('noData');
  /** Detail shown below a row behind its toggle button, from an `ng-template #rowDetail let-row`. */
  readonly rowDetailTemplate = contentChild<TemplateRef<{ $implicit: T }>>('rowDetail');

  /** Empty-state text, falling back to the active locale's translation. */
  readonly resolvedNoDataText = computed(
    () => this.noDataText() ?? this.i18n.messages().dataTable.noData,
  );

  // The one row link assistive technology announces, so a row reads as a single link
  protected readonly announcedLinkColumn = computed(() =>
    this.columns().findIndex(col => col.rowLink !== false),
  );

  readonly placeholderRows = computed(() =>
    Array.from({ length: Math.max(0, Math.floor(this.loadingRowCount())) }, (_, i) => i),
  );

  protected readonly detailColumn = computed(() => {
    if (this.rowDetailTemplate() && this.trackBy() === undefined) {
      throw new Error(DETAILS_NEED_TRACK_BY);
    }
    return !!this.rowDetailTemplate();
  });

  private readonly expandedKeys = computed(() => new Set<unknown>(this.expanded()));

  // A row's open detail is a grid row of its own, so the rows after it move down one
  protected readonly gridRows = computed(() => {
    let next = 1;
    return this.sortedData().map(row => {
      const gridRow = next;
      next += this.detailColumn() && this.isExpanded(row) ? 2 : 1;
      return gridRow;
    });
  });

  // Placeholder rows hold nothing to navigate to, so a loading grid is its header alone
  private readonly bodyRowCount = computed(() =>
    this.loading()
      ? 0
      : this.sortedData().length +
        (this.detailColumn()
          ? this.sortedData().filter(row => this.isExpanded(row)).length
          : 0),
  );

  protected readonly hasFooter = computed(() =>
    this.columns().some(col => col.footer !== undefined || col.footerTemplate),
  );

  protected readonly footerGridRow = computed(() => this.bodyRowCount() + 1);

  private readonly lastGridRow = computed(
    () => this.bodyRowCount() + (this.hasFooter() ? 1 : 0),
  );

  protected readonly selectionColumn = computed(() => {
    if (this.selectable() && this.trackBy() === undefined) {
      throw new Error(SELECTION_NEEDS_TRACK_BY);
    }
    return this.selectable();
  });

  // The detail toggles lead the grid, then the selection boxes, then the data columns
  protected readonly selectColumnIndex = computed(() => (this.detailColumn() ? 1 : 0));
  protected readonly dataColumnOffset = computed(
    () => this.selectColumnIndex() + (this.selectionColumn() ? 1 : 0),
  );

  private readonly detailIdPrefix = uniqueId('ea-data-table-detail');

  protected readonly gridColumnCount = computed(
    () => this.columns().length + this.dataColumnOffset(),
  );

  private readonly selectedKeys = computed(() => new Set<unknown>(this.selection()));

  private readonly visibleKeys = computed(() =>
    this.selectionColumn() && !this.loading()
      ? this.sortedData().map(row => this.rowKey(row))
      : [],
  );

  protected readonly visibleSelection = computed<VisibleSelection>(() => {
    const keys = this.visibleKeys();
    const selected = this.selectedKeys();
    const count = keys.filter(key => selected.has(key)).length;
    return count === 0 ? 'none' : count === keys.length ? 'all' : 'some';
  });

  protected readonly noRowsToSelect = computed(() => this.visibleKeys().length === 0);

  protected readonly selectAllLabel = computed(
    () => this.i18n.messages().dataTable.selectAllRows,
  );

  protected readonly detailsLabel = computed(
    () => this.i18n.messages().dataTable.detailsColumn,
  );

  protected readonly maxWidth = MAX_WIDTH;
  protected readonly headIdPrefix = uniqueId('ea-data-table-head');

  // Measured from the header cells, the detail and selection ones included
  private readonly headWidths = signal<readonly number[]>([], { equal: sameNumbers });
  private readonly headHeight = signal(0);
  private readonly footHeight = signal(0);
  private readonly viewWidth = signal(0);

  private readonly hasPins = computed(() => this.columns().some(col => col.pin));

  // The detail toggles and selection boxes stay with the columns pinned at the start
  private readonly pins = computed<(DataTablePin | null)[]>(() => {
    const leads = this.columns().some(col => col.pin === 'start') ? 'start' : null;
    return [
      ...Array.from({ length: this.dataColumnOffset() }, () => leads),
      ...this.columns().map(col => col.pin ?? null),
    ];
  });

  private pinnedWidth(pin: DataTablePin, from: number, to: number): number {
    const pins = this.pins();
    return this.headWidths()
      .slice(from, to)
      .reduce((sum, width, i) => (pins[from + i] === pin ? sum + width : sum), 0);
  }

  private readonly pinnedStart = computed(() =>
    this.pinnedWidth('start', 0, this.pins().length),
  );
  private readonly pinnedEnd = computed(() =>
    this.pinnedWidth('end', 0, this.pins().length),
  );

  private readonly pinning = computed(
    () =>
      this.hasPins() &&
      this.pinnedStart() + this.pinnedEnd() <=
        (this.viewWidth() || Infinity) * MAX_PINNED_SHARE,
  );

  // Every column has a width of its own, so the table is exactly as wide as they add up to
  private readonly sized = computed(() =>
    this.columns().every(col => this.widths()[col.key] !== undefined),
  );
  private readonly anySized = computed(() =>
    this.columns().some(col => this.widths()[col.key] !== undefined),
  );

  private readonly overflows = computed(
    () => this.headWidths().reduce((sum, width) => sum + width, 0) > this.viewWidth() + 1,
  );

  // Keeps a cell that takes focus from ending up underneath the pinned ones
  protected readonly scrollPadding = computed(() =>
    this.pinning()
      ? [
          this.stickyHeader() ? this.headHeight() : 0,
          this.pinnedEnd(),
          this.stickyHeader() ? this.footHeight() : 0,
          this.pinnedStart(),
        ]
          .map(inset => `${inset}px`)
          .join(' ')
      : null,
  );

  protected readonly leadLooks = computed(() =>
    Array.from({ length: this.dataColumnOffset() }, (_, i) => this.lookAt(i, null)),
  );

  protected readonly looks = computed(() =>
    this.columns().map((col, i) => {
      const width = this.widths()[col.key];
      return this.lookAt(
        i + this.dataColumnOffset(),
        width === undefined ? (col.width ?? null) : `${width}px`,
      );
    }),
  );

  private lookAt(index: number, width: string | null): ColumnLook {
    const pins = this.pins();
    const pin = this.pinning() ? pins[index] : null;
    if (!pin) {
      return { classes: '', width, insetStart: null, insetEnd: null };
    }
    const edge = pin === 'start' ? pins.lastIndexOf('start') : pins.indexOf('end');
    const classes = [
      'ea-data-table__cell--pinned',
      index === edge && this.overflows() ? `ea-data-table__cell--pin-edge-${pin}` : '',
    ];
    return {
      classes: classes.join(' '),
      width,
      insetStart: pin === 'start' ? `${this.pinnedWidth('start', 0, index)}px` : null,
      insetEnd:
        pin === 'end' ? `${this.pinnedWidth('end', index + 1, pins.length)}px` : null,
    };
  }

  readonly hostClasses = computed(() => ({
    [`ea-data-table--${this.density()}`]: true,
    [`ea-data-table--${this.size()}`]: true,
    'ea-data-table--sticky': this.stickyHeader(),
    'ea-data-table--striped': this.striped(),
    'ea-data-table--hoverable': this.hoverable(),
    'ea-data-table--bordered': this.bordered(),
    'ea-data-table--nowrap': this.nowrap(),
    'ea-data-table--fixed': this.layout() === 'fixed',
    'ea-data-table--pinnable': this.hasPins() || this.resizable() || this.anySized(),
    'ea-data-table--part-sized': this.anySized() && !this.sized(),
    'ea-data-table--sized': this.anySized() && this.sized(),
    'ea-data-table--navigable': this.navigable(),
    'ea-data-table--clickable': this.clickable(),
    'ea-data-table--linked': !!this.rowHref(),
  }));

  constructor() {
    // Keep the active cell in range as columns or row count change (sort, paging,
    // data swaps) so a stale index can't strand focus outside the grid.
    effect(() => {
      const rows = this.lastGridRow();
      const cols = this.gridColumnCount();
      const { row, col } = untracked(this.activeCell);
      const nextRow = Math.min(row, rows);
      const nextCol = Math.min(col, Math.max(0, cols - 1));
      if (nextRow !== row || nextCol !== col) {
        this.activeCell.set({ row: nextRow, col: nextCol });
      }
    });

    afterRenderEffect(onCleanup => {
      const cells = this.headCells().map(ref => ref.nativeElement);
      const foot = this.footRow()?.nativeElement;
      if (!this.hasPins() && !this.resizable()) {
        return;
      }
      const scroll = this.scrollEl().nativeElement;
      const measure = (): void => {
        this.headWidths.set(cells.map(cell => cell.getBoundingClientRect().width));
        this.headHeight.set(cells[0]?.getBoundingClientRect().height ?? 0);
        this.footHeight.set(foot?.getBoundingClientRect().height ?? 0);
        this.viewWidth.set(scroll.clientWidth);
      };
      untracked(measure);
      if (typeof ResizeObserver !== 'undefined') {
        const observer = new ResizeObserver(measure);
        [scroll, ...cells, ...(foot ? [foot] : [])].forEach(element =>
          observer.observe(element),
        );
        onCleanup(() => observer.disconnect());
      }
    });

    if (isPlatformBrowser(inject(PLATFORM_ID))) {
      inject(DestroyRef).onDestroy(
        watchLongPress(this.host.nativeElement, (point, target) =>
          this.onRowLongPress(point, target),
        ),
      );
    }
  }

  readonly sortedData = computed(() => {
    const items = this.data();
    const { column, direction } = this.sort();
    if (!column || !direction || this.remoteSort()) {
      return items;
    }

    return [...items].sort((a, b) => {
      const valA = (a as Record<string, unknown>)[column];
      const valB = (b as Record<string, unknown>)[column];

      if (valA == null && valB == null) {
        return 0;
      }
      if (valA == null) {
        return direction === 'asc' ? -1 : 1;
      }
      if (valB == null) {
        return direction === 'asc' ? 1 : -1;
      }

      let comparison: number;
      if (typeof valA === 'number' && typeof valB === 'number') {
        comparison = valA - valB;
      } else if (typeof valA === 'string' && typeof valB === 'string') {
        comparison = valA.localeCompare(valB);
      } else {
        comparison = String(valA).localeCompare(String(valB));
      }

      return direction === 'asc' ? comparison : -comparison;
    });
  });

  protected isResizable(col: DataTableColumn<T>): boolean {
    return this.resizable() && col.resizable !== false;
  }

  protected minWidthOf(col: DataTableColumn<T>): number {
    return col.minWidth ?? DEFAULT_MIN_WIDTH;
  }

  protected widthOf(col: DataTableColumn<T>, index: number): number {
    return (
      this.widths()[col.key] ?? this.headWidths()[index + this.dataColumnOffset()] ?? 0
    );
  }

  protected resizeLabel(col: DataTableColumn<T>): string {
    return this.i18n.messages().dataTable.resizeColumn(col.label);
  }

  // Outside grid mode each handle is a tab stop; within it, only the active header cell's
  protected resizeTabindex(gridColumn: number): number {
    return this.headerTabindex(gridColumn) ?? 0;
  }

  // Records every column at its current width, so the others hold still
  protected resizeColumn(col: DataTableColumn<T>, width: number): void {
    const min = this.minWidthOf(col);
    const next: Record<string, number> = { ...this.widths() };
    this.columns().forEach((other, i) => {
      next[other.key] = Math.round(this.widthOf(other, i));
    });
    next[col.key] = Math.round(Math.min(Math.max(width, min), MAX_WIDTH));
    this.widths.set(next);
  }

  protected footerText(col: DataTableColumn<T>): string {
    const { footer, format } = col;
    return typeof footer === 'number' && format ? format(footer) : String(footer ?? '');
  }

  getCellValue(row: T, key: string): unknown {
    return (row as Record<string, unknown>)[key];
  }

  onHeaderClick(col: DataTableColumn<T>): void {
    if (!col.sortable) {
      return;
    }

    const current = this.sort();
    let direction: DataTableSortDirection;

    if (current.column === col.key) {
      direction =
        current.direction === 'asc'
          ? 'desc'
          : current.direction === 'desc'
            ? null
            : 'asc';
    } else {
      direction = 'asc';
    }

    const next: DataTableSortState = { column: direction ? col.key : '', direction };
    this.sort.set(next);
    this.sorted.emit(next);
  }

  trackByFn(_index: number, item: T): unknown {
    const key = this.trackBy();
    return key ? (item as Record<string, unknown>)[key as string] : _index;
  }

  // Roving tabindex for a header cell in grid mode; outside grid mode the
  // sortable header's inner sort button is the natural tab stop
  headerTabindex(colIndex: number): number | null {
    if (!this.navigable()) {
      return null;
    }
    const active = this.activeCell();
    return active.row === 0 && active.col === colIndex ? 0 : -1;
  }

  // Grid-mode cell activation; ignores keydowns bubbling up from the sort
  // button, whose native Enter/Space activation already fires its click handler
  onHeaderKeydown(event: Event, col: DataTableColumn<T>): void {
    if (event.target !== event.currentTarget) {
      return;
    }
    event.preventDefault();
    this.onHeaderClick(col);
  }

  // Roving tabindex for a body cell; never focusable outside grid mode
  bodyCellTabindex(row: number, colIndex: number): number | null {
    if (!this.navigable()) {
      return null;
    }
    const active = this.activeCell();
    return active.row === row && active.col === colIndex ? 0 : -1;
  }

  // A row that `rowHref` gives no target leads nowhere, so it is left inert
  isInert(row: T): boolean {
    const href = this.rowHref();
    return !!href && href(row) === null;
  }

  // Body rows are keyboard-focusable for activation only in clickable mode, and
  // only when grid navigation (which owns cell-level focus) is off.
  rowTabindex(row: T): number | null {
    return this.clickable() && !this.navigable() && !this.isInert(row) ? 0 : null;
  }

  // Suppresses the default of Enter/Space and of a row link's plain click, which
  // the app routes itself. A modified click on a row link is the browser's to open
  // elsewhere, and a link or button of a cell's own does what it does instead. In
  // navigable mode the keydown bubbles up from the focused cell.
  onRowActivate(row: T, event?: Event): void {
    if (!this.clickable() || this.isInert(row)) {
      return;
    }
    if (event instanceof MouseEvent && isModifiedClick(event)) {
      return;
    }
    if (event && isFromCellControl(event)) {
      return;
    }
    event?.preventDefault();
    this.rowActivate.emit(row);
  }

  // Reports a row's context-menu request. A `contextmenu` event trailing a Shift+F10
  // that was already reported unclaimed is the browser's own follow-up, not a new request
  onRowContextMenu(
    row: T,
    rowElement: HTMLElement,
    event: MouseEvent | KeyboardEvent,
  ): void {
    if (event instanceof KeyboardEvent) {
      if (!isContextMenuShortcut(event)) {
        return;
      }
    } else if (this.keyboardRequestPending) {
      this.keyboardRequestPending = false;
      return;
    }
    this.rowContextMenu.emit({
      row,
      rowElement,
      point: contextMenuPoint(event, rowElement),
      event,
    });
    if (event instanceof KeyboardEvent && !event.defaultPrevented) {
      this.keyboardRequestPending = true;
    }
  }

  // A held touch reports a row's context-menu request as a right-click does, since iOS
  // sends no `contextmenu` event of its own. Whether a listener claimed it decides
  // whether the press keeps its click
  private onRowLongPress(point: PopoverAnchorPoint, target: EventTarget | null): boolean {
    if (!(target instanceof Node)) {
      return false;
    }
    const index = this.rowEls().findIndex(ref => ref.nativeElement.contains(target));
    const row = this.sortedData()[index];
    if (index < 0 || row === undefined) {
      return false;
    }
    const event = new MouseEvent('contextmenu', {
      cancelable: true,
      clientX: point.x,
      clientY: point.y,
    });
    this.rowContextMenu.emit({
      row,
      rowElement: this.rowEls()[index].nativeElement,
      point,
      event,
    });
    return event.defaultPrevented;
  }

  // Ends the window in which a browser follows an unclaimed Shift+F10 with `contextmenu`
  clearKeyboardRequest(): void {
    this.keyboardRequestPending = false;
  }

  protected isExpanded(row: T): boolean {
    return this.expandedKeys().has(this.detailKey(row));
  }

  protected rowDetailLabel(row: T): string {
    return this.i18n
      .messages()
      .dataTable.rowDetails(this.rowLabel()?.(row) ?? this.firstColumnText(row));
  }

  protected detailId(rowIndex: number): string {
    return `${this.detailIdPrefix}-${rowIndex}`;
  }

  // The detail cell spans every column, so it is the tab stop whichever column is active
  protected detailTabindex(gridRow: number): number | null {
    if (!this.navigable()) {
      return null;
    }
    return this.activeCell().row === gridRow ? 0 : -1;
  }

  protected onDetailFocus(gridRow: number): void {
    this.onCellFocus(gridRow, this.activeCell().col);
  }

  protected toggleDetail(row: T): void {
    const key = this.detailKey(row);
    if (this.expandedKeys().has(key)) {
      this.expanded.set(this.expanded().filter(k => k !== key));
    } else {
      this.expanded.set(this.expandOne() ? [key] : [...this.expanded(), key]);
    }
  }

  protected isSelected(row: T): boolean {
    return this.selectedKeys().has(this.rowKey(row));
  }

  protected rowSelectLabel(row: T): string {
    return this.i18n
      .messages()
      .dataTable.selectRow(this.rowLabel()?.(row) ?? this.firstColumnText(row));
  }

  protected toggleRow(row: T): void {
    const key = this.rowKey(row);
    const current = this.selection();
    this.selection.set(
      this.selectedKeys().has(key) ? current.filter(k => k !== key) : [...current, key],
    );
  }

  // Selects every row shown unless they all are already, in which case it clears them;
  // rows outside `data` keep their state either way
  protected toggleVisibleRows(): void {
    const visible = this.visibleKeys();
    const current = this.selection();
    if (this.visibleSelection() === 'all') {
      const shown = new Set<unknown>(visible);
      this.selection.set(current.filter(key => !shown.has(key)));
      return;
    }
    const selected = this.selectedKeys();
    this.selection.set([...current, ...visible.filter(key => !selected.has(key))]);
  }

  // Cancelling the click keeps the box from ticking while there is nothing to select
  protected onSelectAllClick(event: MouseEvent): void {
    if (this.noRowsToSelect()) {
      event.preventDefault();
    }
  }

  // Shift+Space selects the focused row, as in the grid pattern, unless a control of the
  // cell's own has focus and takes the key itself
  protected onRowSelectKey(row: T, event: Event): void {
    if (!this.selectionColumn() || isFromCellControl(event)) {
      return;
    }
    event.preventDefault();
    this.toggleRow(row);
  }

  private detailKey(row: T): T[keyof T] {
    const key = this.trackBy();
    if (key === undefined) {
      throw new Error(DETAILS_NEED_TRACK_BY);
    }
    return row[key];
  }

  private rowKey(row: T): T[keyof T] {
    const key = this.trackBy();
    if (key === undefined) {
      throw new Error(SELECTION_NEEDS_TRACK_BY);
    }
    return row[key];
  }

  private firstColumnText(row: T): string {
    const col = this.columns()[0];
    if (!col) {
      return '';
    }
    const value = this.getCellValue(row, col.key);
    return col.format ? col.format(value) : String(value ?? '');
  }

  // Syncs roving focus when a cell is focused by mouse or keyboard tab
  onCellFocus(row: number, col: number): void {
    if (!this.navigable()) {
      return;
    }
    const active = this.activeCell();
    if (active.row !== row || active.col !== col) {
      this.activeCell.set({ row, col });
    }
  }

  onGridKeydown(event: KeyboardEvent): void {
    if (!this.navigable()) {
      return;
    }
    const cols = this.gridColumnCount();
    const rows = this.lastGridRow();
    if (cols === 0) {
      return;
    }

    const { row, col } = this.activeCell();
    let nextRow = row;
    let nextCol = col;
    const rtl = isRtl(event.currentTarget as Element);

    switch (event.key) {
      case 'ArrowRight':
        nextCol = rtl ? Math.max(0, col - 1) : Math.min(cols - 1, col + 1);
        break;
      case 'ArrowLeft':
        nextCol = rtl ? Math.min(cols - 1, col + 1) : Math.max(0, col - 1);
        break;
      case 'ArrowDown':
        nextRow = Math.min(rows, row + 1);
        break;
      case 'ArrowUp':
        nextRow = Math.max(0, row - 1);
        break;
      case 'Home':
        nextCol = 0;
        if (event.ctrlKey) {
          nextRow = 0;
        }
        break;
      case 'End':
        nextCol = cols - 1;
        if (event.ctrlKey) {
          nextRow = rows;
        }
        break;
      case 'PageDown':
        nextRow = Math.min(rows, row + DataTableComponent.PAGE_JUMP);
        break;
      case 'PageUp':
        nextRow = Math.max(0, row - DataTableComponent.PAGE_JUMP);
        break;
      default:
        return;
    }

    event.preventDefault();
    if (nextRow !== row || nextCol !== col) {
      this.focusCell(nextRow, nextCol);
    }
  }

  // A row's detail is one cell across the grid, which takes focus whichever column
  // the arrow keys come from; the column is kept for the rows either side of it
  private focusCell(row: number, col: number): void {
    this.activeCell.set({ row, col });
    const host = this.host.nativeElement;
    const cell =
      host.querySelector<HTMLElement>(`[data-ea-cell="${row}-${col}"]`) ??
      host.querySelector<HTMLElement>(`[data-ea-cell="${row}-detail"]`);
    cell?.focus();
    // Focus alone leaves a cell that shows in part where it is, even with the rest of it
    // underneath the pinned columns
    if (this.pinning()) {
      cell?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
  }
}
