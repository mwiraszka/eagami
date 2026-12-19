import { ChangeDetectionStrategy, Component } from '@angular/core';

/** Rule between sets of items in an `ea-menu`, which arrow keys and typeahead pass by. */
@Component({
  selector: 'ea-menu-separator',
  template: '',
  styleUrl: './menu-separator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: 'separator' },
})
export class MenuSeparatorComponent {}
