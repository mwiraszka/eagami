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

import type { DemoRow, DemoRowField, DemoRows } from './demo-rows';

/**
 * A demo's list as a table, one row of controls per item under a heading per
 * field, with buttons to add and remove items. Project it into a playground with
 * the `customControls` attribute.
 */
@Component({
  selector: 'web-demo-rows-editor',
  templateUrl: './demo-rows-editor.component.html',
  styleUrl: './demo-rows-editor.component.scss',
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
export class DemoRowsEditorComponent<T extends object> {
  protected readonly messages = inject(WebI18nService).messages;

  readonly rows = input.required<DemoRows<T>>();
  readonly fields = input.required<readonly DemoRowField<T>[]>();
  readonly heading = input<string>('');
  /** Fewest rows the component makes sense with; the last ones cannot be removed. */
  readonly minRows = input<number>(0);
  /** Names the add button; "Add item" by default. */
  readonly addLabel = input<string>('');
  /** Names each row's delete button; "Delete item" by default. */
  readonly deleteLabel = input<string>('');

  protected readonly addText = computed(
    () => this.addLabel() || this.messages().ui.component.common.addItem,
  );
  protected readonly deleteText = computed(
    () => this.deleteLabel() || this.messages().ui.component.common.deleteItem,
  );

  protected columnClass(field: DemoRowField<T>): string {
    if (field.control === 'checkbox' || field.control === 'select') {
      return `demo-rows__cell--${field.control}`;
    }
    return field.wide ? 'demo-rows__cell--wide' : 'demo-rows__cell';
  }

  protected text(row: DemoRow<T>, field: DemoRowField<T>): string {
    return String(row[field.key] ?? '');
  }

  protected checked(row: DemoRow<T>, field: DemoRowField<T>): boolean {
    return row[field.key] === true;
  }

  // A field names a key of the row and offers only the values that key takes
  protected set(id: number, field: DemoRowField<T>, value: string | boolean): void {
    if (field.exclusive && value === true) {
      this.rows().updateOnly(id, field.key);
      return;
    }
    this.rows().update(id, { [field.key]: value } as Partial<T>);
  }
}
