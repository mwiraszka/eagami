import { Directive, ElementRef, inject, input, output } from '@angular/core';

import { isRtl } from '../direction';
import { EdgeDrag } from '../edge-drag';

const KEY_STEP = 8;
const KEY_STEP_LARGE = 40;

/**
 * Edge of a `<ea-data-table>` column that resizes it. Drag it; or click it, then click
 * where the edge should go; or focus it and press the arrow keys, with Shift for larger
 * steps, or Home for the narrowest. Escape puts the edge back while it is moving.
 */
@Directive({
  selector: '[eaDataTableResizeHandle]',
  host: {
    role: 'separator',
    'aria-orientation': 'vertical',
    '[attr.aria-valuenow]': 'rounded()',
    '[attr.aria-valuemin]': 'min()',
    '[attr.aria-valuemax]': 'max()',
    '[class.ea-data-table__resize--active]': 'drag.active()',
    '(pointerdown)': 'drag.onPointerDown($event)',
    '(click)': 'drag.onClick($event)',
    '(keydown)': 'onKeydown($event)',
  },
})
export class DataTableResizeHandleDirective {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  /** Width of the column now, in px. */
  readonly width = input.required<number>({ alias: 'eaDataTableResizeHandle' });
  readonly min = input.required<number>();
  readonly max = input.required<number>();
  /** The handle is on the column's leading edge, so moving it forwards narrows the column. */
  readonly leading = input<boolean>(false);

  readonly resized = output<number>();

  private startWidth = 0;
  protected readonly drag = new EdgeDrag({
    start: () => (this.startWidth = this.width()),
    move: delta => this.resized.emit(this.startWidth + delta * this.direction()),
  });

  protected rounded(): number {
    return Math.round(this.width());
  }

  protected onKeydown(event: KeyboardEvent): void {
    const step = event.shiftKey ? KEY_STEP_LARGE : KEY_STEP;
    let width: number;
    if (event.key === 'ArrowRight') {
      width = this.width() + step * this.direction();
    } else if (event.key === 'ArrowLeft') {
      width = this.width() - step * this.direction();
    } else if (event.key === 'Home') {
      width = this.min();
    } else {
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    this.resized.emit(width);
  }

  private direction(): 1 | -1 {
    return isRtl(this.el) === this.leading() ? 1 : -1;
  }
}
