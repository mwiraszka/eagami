import {
  ButtonComponent,
  CheckboxComponent,
  DropdownComponent,
  InputComponent,
  PlusIconComponent,
  TooltipDirective,
  TrashIconComponent,
} from '@eagami/ui';

import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
} from '@angular/core';

import { WebI18nService } from '@app/i18n/web-i18n.service';

import type {
  DemoGrid,
  DemoGridColumn,
  DemoGridColumnSeed,
  DemoGridRow,
} from './demo-grid';
import type { DemoRowField } from './demo-rows';

/**
 * A demo's data as a table of inputs laid out like the data itself, one per
 * cell, with buttons to add and remove rows and columns. Project it into a
 * playground with the `customControls` attribute.
 */
@Component({
  selector: 'web-demo-grid-editor',
  templateUrl: './demo-grid-editor.component.html',
  styleUrl: './demo-grid-editor.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ButtonComponent,
    CheckboxComponent,
    DropdownComponent,
    InputComponent,
    PlusIconComponent,
    TooltipDirective,
    TrashIconComponent,
  ],
  host: { class: 'demo-items-editor' },
})
export class DemoGridEditorComponent<C extends DemoGridColumnSeed> {
  protected readonly messages = inject(WebI18nService).messages;

  readonly grid = input.required<DemoGrid<C>>();
  readonly heading = input<string>('');
  /** What a row's own label is called; blank for rows without one. */
  readonly rowLabel = input<string>('');
  /** Controls shown under each column's label, for what else a column carries. */
  readonly columnFields = input<readonly DemoRowField<C>[]>([]);
  /**
   * How many of the first columns the component always needs, so cannot be renamed
   * or removed. When that is all of them, none can be added either.
   */
  readonly fixedColumns = input<number>(0);
  /** Narrows the cells to fit short numbers. */
  readonly compact = input<boolean>(false);

  protected readonly lockedColumns = computed(
    () => this.fixedColumns() >= this.grid().columns().length,
  );

  protected text(column: DemoGridColumn<C>, field: DemoRowField<C>): string {
    return String(column[field.key] ?? '');
  }

  protected checked(column: DemoGridColumn<C>, field: DemoRowField<C>): boolean {
    return column[field.key] === true;
  }

  protected setLabel(id: number, label: string): void {
    this.grid().updateColumn(id, { label } as Partial<C>);
  }

  // A field names a key of the column and offers only the values that key takes
  protected setField(id: number, field: DemoRowField<C>, value: string | boolean): void {
    this.grid().updateColumn(id, { [field.key]: value } as Partial<C>);
  }

  protected cellLabel(
    row: DemoGridRow,
    rowIndex: number,
    column: DemoGridColumn<C>,
  ): string {
    return `${row.label || rowIndex + 1}, ${column.label}`;
  }
}
