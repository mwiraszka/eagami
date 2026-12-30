import {
  type DataTableColumn,
  DataTableComponent,
  type DataTableDensity,
  type DataTableLayout,
  type DataTablePin,
  type DataTableRowContextMenuEvent,
  type DataTableSize,
  type DataTableSortState,
  type DataTableWidths,
  MenuComponent,
  MenuItemComponent,
  ToastService,
} from '@eagami/ui';
import { PLAYGROUND_KNOBS } from '@eagami/ui-knobs';

import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';

import { UI_API } from '@app/data/ui-api.generated';
import { WebI18nService } from '@app/i18n/web-i18n.service';

import { UiComponentDemoLayoutComponent } from '../_layout/ui-component-demo-layout.component';
import {
  ComponentPlaygroundComponent,
  type KnobChange,
} from '../_playground/component-playground.component';
import { DemoGrid, cellNumber } from '../_playground/demo-grid';
import { DemoGridEditorComponent } from '../_playground/demo-grid-editor.component';
import { type DemoRowField, valueOptions } from '../_playground/demo-rows';
import { LOADING_TIME_KNOB, injectDemoRequest } from '../_playground/demo-server';
import {
  type KnobValue,
  type PlaygroundKnob,
  buildKnobs,
  initialKnobState,
} from '../_playground/knob';
import { dataMember } from '../_playground/snippet';

interface DataTableKnobState {
  // Index signature lets this typed state satisfy the playground's generic
  // KnobState input; the explicit fields below still drive checked bindings.
  [key: string]: KnobValue;
  caption: string;
  density: DataTableDensity;
  size: DataTableSize;
  striped: boolean;
  bordered: boolean;
  nowrap: boolean;
  layout: DataTableLayout;
  resizable: boolean;
  hoverable: boolean;
  stickyHeader: boolean;
  navigable: boolean;
  clickable: boolean;
  selectable: boolean;
  expandOne: boolean;
  rowDetails: boolean;
  loading: boolean;
  loadingRowCount: number;
  remoteSort: boolean;
  loadingTime: number;
}

const SLUG = 'data-table';

const UNSORTED: DataTableSortState = { column: '', direction: null };

type DemoRow = Record<string, string | number>;

interface TableColumn {
  label: string;
  align: NonNullable<DataTableColumn['align']>;
  sortable: boolean;
  pin: DataTablePin | 'none';
  footer: 'none' | 'total' | 'average';
}

const PINS = valueOptions(['none', 'start', 'end'] satisfies TableColumn['pin'][]);

const FOOTERS = valueOptions([
  'none',
  'total',
  'average',
] satisfies TableColumn['footer'][]);

const ALIGNMENTS = valueOptions([
  'left',
  'center',
  'right',
] satisfies TableColumn['align'][]);

const PEOPLE = [
  ['1', 'Alice', 'Johnson', '', '847'],
  ['2', 'René', 'Dupont', '✓', '12'],
  ['3', 'Charlie', 'García', '', '503'],
  ['4', 'Diana', 'Müller', '', '1291'],
  ['5', 'Zoë', 'Davis', '', '68'],
  ['6', 'Frank', 'Østergaard', '✓', '245'],
  ['7', 'Chloé', 'Lefèvre', '', '1034'],
  ['8', 'Søren', 'Berg', '', '4'],
];

/** `First Name` -> `firstName`; blank for a label without letters a key can take. */
function camelCase(label: string): string {
  const words = label.toLowerCase().match(/[a-z][a-z0-9]*/g) ?? [];
  return words
    .map((word, i) => (i === 0 ? word : word[0].toUpperCase() + word.slice(1)))
    .join('');
}

@Component({
  selector: 'web-data-table-demo-page',
  templateUrl: './data-table-demo-page.component.html',
  styleUrl: './data-table-demo-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    DataTableComponent,
    MenuComponent,
    MenuItemComponent,
    UiComponentDemoLayoutComponent,
    ComponentPlaygroundComponent,
    DemoGridEditorComponent,
  ],
})
export class DataTableDemoPageComponent {
  private readonly toastService = inject(ToastService);
  private readonly i18n = inject(WebI18nService);
  protected readonly messages = this.i18n.messages;

  protected readonly slug = SLUG;
  protected readonly knobs: PlaygroundKnob[] = [
    ...buildKnobs(PLAYGROUND_KNOBS['data-table'], UI_API[SLUG]),
    LOADING_TIME_KNOB,
    // demoOnly: row details come from a projected template rather than an input
    {
      name: 'rowDetails',
      control: 'boolean',
      options: [],
      default: false,
      demoOnly: true,
    },
  ];
  protected readonly state = signal<DataTableKnobState>(
    initialKnobState(this.knobs, PLAYGROUND_KNOBS['data-table']) as DataTableKnobState,
  );

  /** The required `columns`/`data` are sample bindings the snippet should reflect. */
  protected readonly extraAttributes = computed(() => [
    '[columns]="columns"',
    '[data]="data"',
    ...(this.state().selectable || this.state().rowDetails ? ['trackBy="id"'] : []),
    ...(this.state().selectable ? ['[(selection)]="selection"'] : []),
    ...(this.state().rowDetails ? ['[(expanded)]="expanded"'] : []),
    ...(this.state().resizable ? ['[(widths)]="widths"'] : []),
    ...(this.state().remoteSort ? ['(sorted)="fetchSorted($event)"'] : []),
  ]);

  protected readonly childMarkup = computed(() =>
    this.state().rowDetails
      ? [
          '<ng-template #rowDetail let-row>',
          ...this.plainColumns().map(
            ({ key, label }) => `  <p>${label}: {{ row.${key} }}</p>`,
          ),
          '</ng-template>',
        ].join('\n')
      : '',
  );

  protected readonly trackBy = 'id';
  protected readonly selection = signal<readonly (string | number)[]>([]);
  protected readonly expanded = signal<readonly (string | number)[]>([]);
  protected readonly widths = signal<DataTableWidths>({});

  protected readonly grid = new DemoGrid<TableColumn>({
    seed: () => {
      const m = this.messages().ui.component.demos.dataTable;
      return {
        columns: [
          {
            label: m.tableColumnId,
            align: 'center',
            sortable: true,
            pin: 'start',
            footer: 'none',
          },
          {
            label: m.tableColumnFirstName,
            align: 'left',
            sortable: true,
            pin: 'none',
            footer: 'none',
          },
          {
            label: m.tableColumnLastName,
            align: 'left',
            sortable: true,
            pin: 'none',
            footer: 'none',
          },
          {
            label: m.tableColumnAdmin,
            align: 'center',
            sortable: true,
            pin: 'none',
            footer: 'none',
          },
          {
            label: m.tableColumnPosts,
            align: 'right',
            sortable: true,
            pin: 'none',
            footer: 'total',
          },
        ],
        rows: PEOPLE.map(cells => ({ label: '', cells })),
      };
    },
    newColumn: () => ({
      label: this.messages().ui.component.common.newItem,
      align: 'left',
      sortable: true,
      pin: 'none',
      footer: 'none',
    }),
    newRow: (_, columnCount) => ({ label: '', cells: Array(columnCount).fill('') }),
  });

  protected readonly columnFields = computed<readonly DemoRowField<TableColumn>[]>(() => {
    const common = this.messages().ui.component.common;
    return [
      { key: 'align', label: common.alignment, control: 'select', options: ALIGNMENTS },
      { key: 'sortable', label: common.sortable, control: 'checkbox' },
      {
        key: 'pin',
        label: this.messages().ui.component.demos.dataTable.pinField,
        control: 'select',
        options: PINS,
      },
      {
        key: 'footer',
        label: this.messages().ui.component.demos.dataTable.footerField,
        control: 'select',
        options: FOOTERS,
      },
    ];
  });

  // Named after the labels for the snippet's sake, unless that gives two columns one key
  private readonly columnKeys = computed(() =>
    this.grid.columns().reduce<string[]>((keys, { id, label }) => {
      const key = camelCase(label);
      return [...keys, key && !keys.includes(key) ? key : `column${id}`];
    }, []),
  );

  private readonly numberFormat = computed(
    () => new Intl.NumberFormat(this.i18n.locale(), { maximumFractionDigits: 1 }),
  );

  private readonly plainColumns = computed<DataTableColumn<DemoRow>[]>(() =>
    this.grid.columns().map(({ label, align, sortable, pin, footer }, c) => ({
      key: this.columnKeys()[c],
      label,
      align,
      sortable,
      ...(pin !== 'none' && { pin }),
      ...(footer !== 'none' && { footer: this.footerText(footer, c) }),
    })),
  );

  private footerText(footer: 'total' | 'average', column: number): string {
    const m = this.messages().ui.component.demos.dataTable;
    const numbers = this.grid
      .rows()
      .map(({ cells }) => cellNumber(cells[column]))
      .filter(value => value !== null);
    const total = numbers.reduce((sum, value) => sum + value, 0);
    const { format } = this.numberFormat();
    return footer === 'total'
      ? m.footerTotal(format(total))
      : m.footerAverage(format(total / (numbers.length || 1)));
  }

  protected readonly tableColumns = computed<DataTableColumn<DemoRow>[]>(() => {
    const number = new Intl.NumberFormat(this.i18n.locale());
    const format = (value: unknown) =>
      typeof value === 'number' ? number.format(value) : String(value);
    return this.plainColumns().map(column => ({ ...column, format }));
  });

  // Numbers stay numbers, so a column of them sorts by size rather than as text
  protected readonly tableData = computed<DemoRow[]>(() =>
    this.grid.rows().map(({ id, cells }) => {
      const row: DemoRow = Object.fromEntries(
        cells.map((cell, c) => [this.columnKeys()[c], cellNumber(cell) ?? cell]),
      );
      // The table tracks its rows by id, so one without an id of its own takes its number
      return { ...row, id: row['id'] || id };
    }),
  );

  protected readonly sort = signal<DataTableSortState>(UNSORTED);
  // The sort the demo's stand-in for a server last answered with
  private readonly serverSort = signal<DataTableSortState>(UNSORTED);
  protected readonly server = injectDemoRequest(() => this.state().loadingTime);

  protected readonly shownData = computed<DemoRow[]>(() => {
    const { column, direction } = this.serverSort();
    const rows = this.tableData();
    if (!this.state().remoteSort || !direction) {
      return rows;
    }
    const order = new Intl.Collator(this.i18n.locale(), { numeric: true });
    const sign = direction === 'asc' ? 1 : -1;
    return [...rows].sort(
      (a, b) => sign * order.compare(String(a[column]), String(b[column])),
    );
  });

  protected onSorted(sort: DataTableSortState): void {
    if (this.state().remoteSort) {
      this.server.send(() => this.serverSort.set(sort));
    }
  }

  protected readonly dataSnippet = computed(() =>
    [
      dataMember('columns', this.plainColumns()),
      dataMember('data', this.tableData()),
    ].join('\n'),
  );

  // The row whose actions the menu is showing
  private readonly menuRow = signal<DemoRow | null>(null);

  protected openRowMenu(
    menu: MenuComponent,
    request: DataTableRowContextMenuEvent<DemoRow>,
  ): void {
    request.event.preventDefault();
    this.menuRow.set(request.row);
    menu.openAsContextMenu(request.rowElement, request.point);
  }

  protected chooseRowAction(action: string): void {
    const row = this.menuRow();
    if (row) {
      const name = this.columnKeys()
        .map(key => row[key])
        .filter(value => typeof value === 'string' && value.length > 1)
        .slice(0, 2)
        .join(' ');
      this.toastService.info(
        this.messages().ui.component.demos.dataTable.rowMenuToast(action, name),
      );
    }
  }

  protected onKnob({ name, value }: KnobChange): void {
    if (name === 'remoteSort') {
      this.serverSort.set(this.sort());
    }
    this.state.update(current => ({ ...current, [name]: value }) as DataTableKnobState);
  }

  protected reset(): void {
    this.grid.reset();
    this.selection.set([]);
    this.expanded.set([]);
    this.widths.set({});
    this.sort.set(UNSORTED);
    this.serverSort.set(UNSORTED);
    this.state.set(
      initialKnobState(this.knobs, PLAYGROUND_KNOBS['data-table']) as DataTableKnobState,
    );
  }
}
