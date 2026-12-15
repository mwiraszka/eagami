import {
  ButtonComponent,
  CheckboxComponent,
  DropdownComponent,
  InputComponent,
  PlusIconComponent,
  TooltipDirective,
  TrashIconComponent,
} from '@eagami/ui';

import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';

import { WebI18nService } from '@app/i18n/web-i18n.service';

import type { DemoRow, DemoRowField, DemoRows } from './demo-rows';

/**
 * One row of controls per item in a demo's list, with buttons to add and
 * remove items. Project it into a playground with the `customControls` attribute.
 */
@Component({
  selector: 'web-demo-rows-editor',
  templateUrl: './demo-rows-editor.component.html',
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

  protected text(row: DemoRow<T>, field: DemoRowField<T>): string {
    return String(row[field.key] ?? '');
  }

  protected checked(row: DemoRow<T>, field: DemoRowField<T>): boolean {
    return row[field.key] === true;
  }

  // A field names a key of the row and offers only the values that key takes
  protected set(id: number, field: DemoRowField<T>, value: string | boolean): void {
    this.rows().update(id, { [field.key]: value } as Partial<T>);
  }
}
