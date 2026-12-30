import {
  ChangeDetectionStrategy,
  Component,
  type ElementRef,
  computed,
  inject,
  input,
  viewChild,
} from '@angular/core';

import { isRtl } from '../direction';
import { EdgeDrag } from '../edge-drag';
import { EagamiI18nService } from '../i18n/i18n.service';
import { uniqueId } from '../unique-id';
import { EA_SPLITTER } from './splitter.token';

const KEY_STEP = 2;
const KEY_STEP_LARGE = 10;

/**
 * One pane of an `ea-splitter`, holding any content and scrolling it when it does not
 * fit. Every pane but the last ends in the handle that resizes it against the next.
 */
@Component({
  selector: 'ea-splitter-pane',
  templateUrl: './splitter-pane.component.html',
  styleUrl: './splitter-pane.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SplitterPaneComponent {
  private readonly splitter = inject(EA_SPLITTER);
  private readonly i18n = inject(EagamiI18nService);
  private readonly paneEl = viewChild.required<ElementRef<HTMLElement>>('paneEl');

  /** Names the pane in its handle's label; its position does otherwise. */
  readonly label = input<string>('');
  /** Smallest the pane gets, in percent of the splitter. */
  readonly minSize = input<number>(10);
  /** Largest the pane gets, in percent of the splitter. */
  readonly maxSize = input<number>(100);
  /** Lets the pane close altogether, by moving its handle well past `minSize` or pressing Enter on it. */
  readonly collapsible = input<boolean>(false);

  protected readonly paneId = uniqueId('ea-splitter-pane');

  private readonly index = computed(() => this.splitter.panes().indexOf(this));
  protected readonly size = computed(() => this.splitter.sizes()[this.index()] ?? 0);
  protected readonly isLast = computed(
    () => this.index() === this.splitter.panes().length - 1,
  );
  protected readonly vertical = computed(
    () => this.splitter.orientation() === 'vertical',
  );
  protected readonly disabled = this.splitter.disabled;
  protected readonly limits = computed(() => this.splitter.limits(this.index()));
  protected readonly rounded = computed(() => ({
    now: Math.round(this.size()),
    min: Math.round(this.limits().min),
    max: Math.round(this.limits().max),
  }));

  protected readonly handleLabel = computed(() => {
    const messages = this.i18n.messages().splitter;
    return messages.resize(this.label() || messages.pane(this.index() + 1));
  });

  protected readonly edge = new EdgeDrag({
    axis: () => (this.vertical() ? 'y' : 'x'),
    start: () => this.splitter.startDrag(),
    move: delta => this.splitter.drag(this.index(), delta * this.direction()),
    end: () => this.splitter.endDrag(),
  });

  // Length along the splitter in px, which the splitter turns a drag into percent with
  length(): number {
    const { width, height } = this.paneEl().nativeElement.getBoundingClientRect();
    return this.vertical() ? height : width;
  }

  protected onPointerDown(event: PointerEvent): void {
    if (!this.disabled()) {
      this.edge.onPointerDown(event);
    }
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (this.disabled()) {
      return;
    }
    const step = event.shiftKey ? KEY_STEP_LARGE : KEY_STEP;
    const [back, forward] = this.vertical()
      ? ['ArrowUp', 'ArrowDown']
      : ['ArrowLeft', 'ArrowRight'];
    switch (event.key) {
      case forward:
        this.splitter.step(this.index(), step * this.direction());
        break;
      case back:
        this.splitter.step(this.index(), -step * this.direction());
        break;
      case 'Home':
        this.splitter.toEdge(this.index(), 'min');
        break;
      case 'End':
        this.splitter.toEdge(this.index(), 'max');
        break;
      case 'Enter':
        this.splitter.toggle(this.index());
        break;
      default:
        return;
    }
    event.preventDefault();
  }

  // Side by side, the panes run from right to left in a right-to-left page
  private direction(): 1 | -1 {
    return !this.vertical() && isRtl(this.paneEl().nativeElement) ? -1 : 1;
  }
}
