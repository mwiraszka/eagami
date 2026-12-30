import type { Meta, StoryObj } from '@storybook/angular';

import { MenuItemComponent } from '../menu/menu-item.component';
import { MenuComponent } from '../menu/menu.component';
import {
  type DataTableColumn,
  DataTableComponent,
  type DataTableRowContextMenuEvent,
} from './data-table.component';
import { DATA_TABLE_KNOBS } from './data-table.component.knobs';

interface User {
  id: number;
  firstName: string;
  lastName: string;
  admin: string;
  posts: number;
}

const sampleData: User[] = [
  { id: 1, firstName: 'Alice', lastName: 'Johnson', admin: '', posts: 847 },
  { id: 2, firstName: 'René', lastName: 'Dupont', admin: '✓', posts: 12 },
  { id: 3, firstName: 'Charlie', lastName: 'García', admin: '', posts: 503 },
  { id: 4, firstName: 'Diana', lastName: 'Müller', admin: '', posts: 1291 },
  { id: 5, firstName: 'Zoë', lastName: 'Davis', admin: '', posts: 68 },
  { id: 6, firstName: 'Frank', lastName: 'Østergaard', admin: '✓', posts: 245 },
  { id: 7, firstName: 'Chloé', lastName: 'Lefèvre', admin: '', posts: 1034 },
  { id: 8, firstName: 'Søren', lastName: 'Berg', admin: '', posts: 4 },
];

const columns: DataTableColumn<User>[] = [
  { key: 'id', label: 'ID', sortable: true, width: '60px', align: 'center' },
  { key: 'firstName', label: 'First Name', sortable: true },
  { key: 'lastName', label: 'Last Name', sortable: true },
  { key: 'admin', label: 'Admin', sortable: true, align: 'center' },
  {
    key: 'posts',
    label: 'Posts',
    sortable: true,
    align: 'right',
    format: v => (v as number).toLocaleString('en-US'),
  },
];

const meta: Meta<DataTableComponent<User>> = {
  title: 'Components/Data Table',
  component: DataTableComponent,
  tags: ['autodocs'],
  argTypes: DATA_TABLE_KNOBS.argTypes,
  args: {
    ...DATA_TABLE_KNOBS.args,
    columns,
    data: sampleData,
    trackBy: 'id',
    noDataText: 'No data available',
  },
};

export default meta;
type Story = StoryObj<DataTableComponent<User>>;

export const Playground: Story = {};

/**
 * The column widths come from `sizingRows`, which hold the widest content each
 * column will ever show, so paging from these short names to longer ones never
 * shifts the layout.
 */
/**
 * With `rowHref`, every row is a real link: the browser shows its target on
 * hover and a modified click opens it in a new tab, while a plain click emits
 * `rowActivate` for the app's own router.
 */
export const RowLinks: Story = {
  args: {
    clickable: true,
    rowHref: (user: User) => `/users/${user.id}`,
  },
};

export const SizingRows: Story = {
  args: {
    data: sampleData.slice(0, 3),
    sizingRows: [
      {
        id: 999,
        firstName: 'Maximilian-Alexander',
        lastName: 'Featherstonehaugh',
        admin: '✓',
        posts: 1000000,
      },
    ],
  },
};

/**
 * While `loading`, placeholder rows stand in for the data and the table is marked
 * busy. The sizing rows keep the columns at the widths the data will need, so
 * nothing moves once it arrives.
 */
export const Loading: Story = {
  args: {
    loading: true,
    loadingRowCount: 5,
    sizingRows: [
      {
        id: 999,
        firstName: 'Maximilian-Alexander',
        lastName: 'Featherstonehaugh',
        admin: '✓',
        posts: 1000000,
      },
    ],
  },
};

/**
 * With `layout: 'fixed'`, every column holds its `width` whatever its cells contain,
 * so the table keeps its shape while loading and as its data changes, and scrolls
 * sideways when the columns are wider than the viewport.
 */
export const FixedLayout: Story = {
  args: {
    layout: 'fixed',
    nowrap: true,
    columns: [
      { key: 'id', label: 'ID', sortable: true, width: '60px', align: 'center' },
      { key: 'firstName', label: 'First Name', sortable: true, width: '160px' },
      { key: 'lastName', label: 'Last Name', sortable: true, width: '160px' },
      { key: 'admin', label: 'Admin', sortable: true, width: '80px', align: 'center' },
      {
        key: 'posts',
        label: 'Posts',
        sortable: true,
        width: '100px',
        align: 'right',
        format: v => (v as number).toLocaleString('en-US'),
      },
    ],
  },
};

/**
 * `selectable` leads each row with a checkbox, and the selection holds the rows'
 * `trackBy` values. The header checkbox selects or clears every row shown, reading
 * as partly checked while only some are, and Shift+Space selects a focused row.
 */
export const RowSelection: Story = {
  args: {
    selectable: true,
    selection: [2, 5],
    rowLabel: (user: User) => `${user.firstName} ${user.lastName}`,
  },
};

/**
 * `rowContextMenu` reports a right-click, long press, or Shift+F10 on a row, here
 * opening a menu at the pointer, or below the focused cell from the keyboard.
 */
export const RowContextMenu: Story = {
  render: args => ({
    props: {
      ...args,
      openRowMenu: (menu: MenuComponent, request: DataTableRowContextMenuEvent<User>) => {
        request.event.preventDefault();
        menu.openAsContextMenu(request.rowElement, request.point);
      },
    },
    moduleMetadata: { imports: [DataTableComponent, MenuComponent, MenuItemComponent] },
    template: `
      <ea-data-table
        [columns]="columns"
        [data]="data"
        [navigable]="navigable"
        (rowContextMenu)="openRowMenu(rowMenu, $event)" />
      <ea-menu #rowMenu aria-label="Row actions">
        <ea-menu-item>View profile</ea-menu-item>
        <ea-menu-item variant="danger">Delete</ea-menu-item>
      </ea-menu>
    `,
  }),
  args: { navigable: true },
};

/**
 * A `#rowDetail` template adds a toggle to each row that shows the detail below it.
 * `expanded` holds the `trackBy` values of the open rows, and `expandOne` keeps one open.
 */
export const RowDetails: Story = {
  render: args => ({
    props: args,
    moduleMetadata: { imports: [DataTableComponent] },
    template: `
      <ea-data-table
        trackBy="id"
        [columns]="columns"
        [data]="data"
        [navigable]="navigable"
        [expandOne]="expandOne"
        [expanded]="[2]">
        <ng-template #rowDetail let-user>
          {{ user.firstName }} has written {{ user.posts }} posts.
        </ng-template>
      </ea-data-table>
    `,
  }),
};

/** The ID stays in view at the start and the posts at the end; every column resizes. */
export const PinnedAndResizable: Story = {
  args: {
    selectable: true,
    resizable: true,
    widths: { id: 72, firstName: 320, lastName: 320, admin: 240, posts: 140 },
    columns: columns.map(column =>
      column.key === 'id'
        ? { ...column, pin: 'start' as const }
        : column.key === 'posts'
          ? { ...column, pin: 'end' as const }
          : column,
    ),
  },
};

/** A page as a server sorted it, by posts: the rows keep that order. */
export const SortedByServer: Story = {
  args: {
    remoteSort: true,
    sort: { column: 'posts', direction: 'desc' },
    data: [...sampleData].sort((a, b) => b.posts - a.posts).slice(0, 4),
  },
};

/** A count and a total in the footer row, which a sticky header keeps in view. */
export const FooterRow: Story = {
  render: args => ({
    props: args,
    moduleMetadata: { imports: [DataTableComponent] },
    template: `
      <ea-data-table
        class="story-short"
        [stickyHeader]="stickyHeader"
        [resizable]="resizable"
        [selectable]="selectable"
        [navigable]="navigable"
        trackBy="id"
        [columns]="columns"
        [data]="data" />
    `,
  }),
  args: {
    stickyHeader: true,
    columns: columns.map(column =>
      column.key === 'admin'
        ? {
            ...column,
            footer: `${sampleData.filter(({ admin }) => admin).length} admins`,
          }
        : column.key === 'posts'
          ? { ...column, footer: sampleData.reduce((sum, { posts }) => sum + posts, 0) }
          : column,
    ),
  },
};
