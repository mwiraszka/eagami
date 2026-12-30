import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  DestroyRef,
  type ElementRef,
  Injector,
  type TemplateRef,
  afterNextRender,
  computed,
  contentChild,
  forwardRef,
  inject,
  input,
  model,
  output,
  signal,
  viewChild,
  viewChildren,
} from '@angular/core';
import { type ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

import { LabelledFieldControlBase } from '../field/field-base.directive';
import { FieldLabelComponent } from '../field/field-label.component';
import { FieldMessagesComponent } from '../field/field-messages.component';
import { injectControlErrorState } from '../forms/control-error-state';
import { EagamiI18nService } from '../i18n/i18n.service';
import { GripVerticalIconComponent } from '../icons/grip-vertical.component';
import { type EaSize } from '../sizes';
import { uniqueId } from '../unique-id';

/** Visual size of the sortable list. */
export type SortableListSize = EaSize;

/** An item of an `<ea-sortable-list>`. */
export interface SortableListItem {
  /** Stable, unique identifier, which the list's value is made of. */
  id: string;
  /** Names the item, and is what it shows without an `#item` template. */
  label: string;
  /** Leaves the item without a way to move it, though others still move around it. */
  disabled?: boolean;
}

// Pixels a press may wander and still count as a click rather than a drag
const CLICK_SLOP = 3;

// How near an edge of the view a drag scrolls it, and by how much a frame at most
const SCROLL_EDGE = 48;
const SCROLL_STEP = 14;

/** A drag under way, over rows that stay where they are in the DOM until it ends. */
interface Drag {
  /** Position the item was dragged from. */
  from: number;
  /** Position it would take if dropped now. */
  to: number;
  /** How far it has been dragged, in px. */
  offset: number;
  /** How far the rows it passes step aside, in px. */
  step: number;
}

function moved<T>(list: readonly T[], from: number, to: number): T[] {
  const next = [...list];
  next.splice(to, 0, ...next.splice(from, 1));
  return next;
}

/**
 * List the user puts in order. Each item has a handle to drag it by; or a click on the
 * handle, or Space with it focused, picks the item up, and then a click on another item
 * or the arrow keys move it, Space or Enter drops it and Escape puts it back. Moves are
 * announced to screen readers. An `<ng-template #item let-item>` draws the items'
 * content. Implements `ControlValueAccessor`, with the ids in order as the form value.
 */
@Component({
  selector: 'ea-sortable-list',
  imports: [
    FieldLabelComponent,
    FieldMessagesComponent,
    GripVerticalIconComponent,
    NgTemplateOutlet,
  ],
  templateUrl: './sortable-list.component.html',
  styleUrl: './sortable-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // The name belongs on the list, which forwards it, not on the host element
  host: {
    '[attr.aria-label]': 'null',
    '[attr.aria-labelledby]': 'null',
  },
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SortableListComponent),
      multi: true,
    },
  ],
})
export class SortableListComponent
  extends LabelledFieldControlBase
  implements ControlValueAccessor
{
  private readonly document = inject(DOCUMENT);
  private readonly injector = inject(Injector);
  private readonly i18n = inject(EagamiI18nService);
  private readonly listEl = viewChild.required<ElementRef<HTMLElement>>('listEl');
  private readonly rowEls = viewChildren<ElementRef<HTMLElement>>('rowEl');

  /** The items to put in order. */
  readonly items = input.required<readonly SortableListItem[]>();
  readonly id = input<string>(uniqueId('ea-sortable-list'));
  readonly size = input<SortableListSize>('md');
  readonly disabled = input<boolean>(false);
  /** Shows the order without a way to change it, unlike `disabled` leaving it undimmed. */
  readonly readonly = input<boolean>(false);
  /** Accessible name for the list when no visible label is provided. */
  readonly ariaLabel = input<string | undefined>(undefined, { alias: 'aria-label' });
  /** Space-separated ids of the elements whose text names the list, such as a label outside the component. */
  readonly ariaLabelledby = input<string | undefined>(undefined, {
    alias: 'aria-labelledby',
  });

  /** Ids of the items in order. Items it leaves out follow in the order of `items`. */
  readonly value = model<readonly string[]>([]);

  /** Fires with the ids in their new order once the user has moved an item. */
  readonly changed = output<readonly string[]>();

  /** Content of an item, from an `ng-template #item let-item`. */
  protected readonly itemTemplate =
    contentChild<TemplateRef<{ $implicit: SortableListItem; index: number }>>('item');

  private readonly formDisabled = signal(false);
  private onChange: (value: readonly string[]) => void = () => {};
  private onTouched: () => void = () => {};

  protected readonly messages = computed(() => this.i18n.messages().sortableList);
  protected readonly isDisabled = computed(() => this.disabled() || this.formDisabled());
  protected readonly announcement = signal('');

  // The order with a picked-up item where it is held, until it is dropped
  private readonly draft = signal<readonly string[] | null>(null);
  protected readonly liftedId = signal<string | null>(null);
  protected readonly drag = signal<Drag | null>(null);

  // Set while rows change places in the DOM, where the focused one can lose focus
  private rearranging = false;
  // The press that ends a drag is followed by a click, which is not one on the handle
  private ignoreClick = false;
  private listeners: AbortController | null = null;

  private readonly errorState = injectControlErrorState({
    errorMsg: this.errorMsg,
    errorMessages: this.errorMessages,
    showErrorsOn: this.showErrorsOn,
  });
  protected readonly errorText = this.errorState.error;
  protected readonly hasError = this.errorState.hasError;
  protected readonly showHint = computed(() => !!this.hint() && !this.hasError());
  protected readonly describedBy = computed(() =>
    this.hasError() ? `${this.id()}-error` : this.showHint() ? `${this.id()}-hint` : null,
  );

  protected readonly ordered = computed<readonly SortableListItem[]>(() => {
    const items = new Map(this.items().map(item => [item.id, item]));
    const listed = (this.draft() ?? this.value()).flatMap(id => {
      const item = items.get(id);
      items.delete(id);
      return item ? [item] : [];
    });
    return [...listed, ...items.values()];
  });

  constructor() {
    super();
    inject(DestroyRef).onDestroy(() => this.listeners?.abort());
  }

  writeValue(val: readonly string[] | null | undefined): void {
    this.value.set(val ?? []);
  }

  registerOnChange(fn: (value: readonly string[]) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.formDisabled.set(isDisabled);
  }

  // The dragged row follows the pointer, and those it passes step aside for it
  protected shiftOf(index: number): string | null {
    const drag = this.drag();
    if (!drag) {
      return null;
    }
    const { from, to, offset, step } = drag;
    if (index === from) {
      return `translateY(${offset}px)`;
    }
    if (index > from && index <= to) {
      return `translateY(${-step}px)`;
    }
    return index < from && index >= to ? `translateY(${step}px)` : null;
  }

  protected onHandleClick(event: MouseEvent, item: SortableListItem): void {
    event.stopPropagation();
    // A click from the keyboard has no press behind it, so it is never a drag's
    if (this.ignoreClick && event.detail > 0) {
      this.ignoreClick = false;
      return;
    }
    if (this.liftedId() === item.id) {
      this.drop();
    } else if (this.liftedId()) {
      this.placeAt(this.indexOf(item.id));
    } else {
      this.lift(item);
    }
  }

  protected onHandleKeydown(event: KeyboardEvent, item: SortableListItem): void {
    if (this.liftedId() !== item.id) {
      return;
    }
    const index = this.indexOf(item.id);
    const last = this.ordered().length - 1;
    switch (event.key) {
      case 'ArrowDown':
        this.moveLifted(Math.min(index + 1, last));
        break;
      case 'ArrowUp':
        this.moveLifted(Math.max(index - 1, 0));
        break;
      case 'Home':
        this.moveLifted(0);
        break;
      case 'End':
        this.moveLifted(last);
        break;
      case 'Escape':
        this.putBack();
        break;
      default:
        return;
    }
    event.preventDefault();
  }

  // With an item picked up, a click on another row places it there
  protected onRowClick(index: number): void {
    if (this.liftedId()) {
      this.placeAt(index);
    }
  }

  // Leaves focus on the handle, which losing it would drop the item
  protected onRowMousedown(event: MouseEvent): void {
    if (this.liftedId()) {
      event.preventDefault();
    }
  }

  protected onFocusOut(event: FocusEvent): void {
    if (
      this.rearranging ||
      (event.relatedTarget instanceof Node &&
        this.listEl().nativeElement.contains(event.relatedTarget))
    ) {
      return;
    }
    if (this.liftedId()) {
      this.drop();
    }
    this.onTouched();
  }

  protected onHandlePointerDown(event: PointerEvent, item: SortableListItem): void {
    this.ignoreClick = false;
    if (event.button !== 0 || this.liftedId() || this.listeners) {
      return;
    }
    // Keeps the drag from selecting text, and focus from moving off the handle
    event.preventDefault();
    if (event.currentTarget instanceof HTMLElement) {
      event.currentTarget.focus({ preventScroll: true });
    }
    this.startDrag(this.indexOf(item.id), event.clientY);
  }

  private startDrag(from: number, startY: number): void {
    const list = this.listEl().nativeElement;
    const rects = this.rowEls().map(({ nativeElement }) =>
      nativeElement.getBoundingClientRect(),
    );
    const listTop = list.getBoundingClientRect().top;
    const gap = rects.length > 1 ? rects[1].top - rects[0].bottom : 0;
    const scroller = this.scrollerOf(list);
    let pointerY = startY;
    let frame = 0;

    const follow = (): void => {
      if (!this.drag() && Math.abs(pointerY - startY) <= CLICK_SLOP) {
        return;
      }
      // Whatever scrolled the list since the drag began counts towards it
      const offset = pointerY - startY - (list.getBoundingClientRect().top - listTop);
      const top = rects[from].top + offset;
      const bottom = rects[from].bottom + offset;
      const middles = rects.map(rect => (rect.top + rect.bottom) / 2);
      const below = middles.filter((middle, i) => i > from && bottom > middle).length;
      const above = middles.filter((middle, i) => i < from && top < middle).length;
      const to = from + below - above;
      this.drag.set({ from, to, offset, step: rects[from].height + gap });
      if (!frame) {
        frame = requestAnimationFrame(scroll);
      }
    };
    const scroll = (): void => {
      frame = 0;
      const { top, bottom } = this.viewOf(scroller);
      const past =
        Math.max(0, pointerY - (bottom - SCROLL_EDGE)) -
        Math.max(0, top + SCROLL_EDGE - pointerY);
      const before = scroller.scrollTop;
      const listed = list.getBoundingClientRect();
      // No further than it takes to bring the list's own end into view
      const more =
        past > 0 ? listed.bottom > bottom - SCROLL_EDGE : listed.top < top + SCROLL_EDGE;
      if (past !== 0 && more) {
        scroller.scrollTop +=
          Math.sign(past) * Math.min(1, Math.abs(past) / SCROLL_EDGE) * SCROLL_STEP;
      }
      if (scroller.scrollTop !== before) {
        follow();
      }
    };

    this.listeners = new AbortController();
    const { signal } = this.listeners;
    this.document.addEventListener(
      'pointermove',
      event => {
        pointerY = event.clientY;
        follow();
      },
      { signal },
    );
    this.document.addEventListener('scroll', () => this.drag() && follow(), {
      signal,
      capture: true,
      passive: true,
    });
    this.document.addEventListener('pointerup', () => this.endDrag(true), { signal });
    this.document.addEventListener('pointercancel', () => this.endDrag(false), {
      signal,
    });
    this.document.addEventListener(
      'keydown',
      event => {
        if (event.key === 'Escape' && this.drag()) {
          event.preventDefault();
          event.stopPropagation();
          this.endDrag(false);
        }
      },
      { signal, capture: true },
    );
    signal.addEventListener('abort', () => cancelAnimationFrame(frame));
  }

  private endDrag(keep: boolean): void {
    this.listeners?.abort();
    this.listeners = null;
    const drag = this.drag();
    if (!drag) {
      return;
    }
    this.ignoreClick = true;
    this.drag.set(null);
    const ids = this.ordered().map(({ id }) => id);
    const { label, id } = this.ordered()[drag.from];
    if (keep && drag.to !== drag.from) {
      this.rearrange(id, () => this.commit(moved(ids, drag.from, drag.to)));
      this.announcement.set(this.messages().dropped(label, drag.to + 1, ids.length));
    }
  }

  private scrollerOf(list: HTMLElement): Element {
    for (let el = list.parentElement; el; el = el.parentElement) {
      if (
        el.scrollHeight > el.clientHeight &&
        /auto|scroll/.test(getComputedStyle(el).overflowY)
      ) {
        return el;
      }
    }
    return this.document.scrollingElement ?? this.document.documentElement;
  }

  private viewOf(scroller: Element): { top: number; bottom: number } {
    const height = this.document.documentElement.clientHeight;
    if (scroller === this.document.scrollingElement) {
      return { top: 0, bottom: height };
    }
    const { top, bottom } = scroller.getBoundingClientRect();
    return { top: Math.max(0, top), bottom: Math.min(height, bottom) };
  }

  private indexOf(id: string): number {
    return this.ordered().findIndex(item => item.id === id);
  }

  private lift(item: SortableListItem): void {
    this.draft.set(this.ordered().map(({ id }) => id));
    this.liftedId.set(item.id);
    this.announce('lifted');
  }

  private moveLifted(to: number): void {
    const id = this.liftedId();
    const from = id === null ? -1 : this.indexOf(id);
    if (id === null || from < 0) {
      return;
    }
    if (to !== from) {
      this.rearrange(id, () =>
        this.draft.set(
          moved(
            this.ordered().map(item => item.id),
            from,
            to,
          ),
        ),
      );
    }
    this.announce('moved');
  }

  private placeAt(index: number): void {
    this.moveLifted(index);
    this.drop();
  }

  private drop(): void {
    const draft = this.draft();
    this.announce('dropped');
    const before = this.settle();
    if (draft && draft.some((id, i) => id !== before[i])) {
      this.commit(draft);
    }
  }

  private putBack(): void {
    const id = this.liftedId();
    if (id === null) {
      return;
    }
    this.rearrange(id, () => this.settle());
    const item = this.ordered().find(other => other.id === id);
    if (item) {
      this.announcement.set(
        this.messages().cancelled(
          item.label,
          this.indexOf(id) + 1,
          this.ordered().length,
        ),
      );
    }
  }

  // Lets go of the picked-up item, and returns the order from before it was
  private settle(): string[] {
    this.draft.set(null);
    this.liftedId.set(null);
    return this.ordered().map(({ id }) => id);
  }

  private commit(ids: readonly string[]): void {
    this.value.set(ids);
    this.onChange(ids);
    this.changed.emit(ids);
  }

  private announce(what: 'lifted' | 'moved' | 'dropped'): void {
    const index = this.indexOf(this.liftedId() ?? '');
    const item = this.ordered()[index];
    if (item) {
      this.announcement.set(
        this.messages()[what](item.label, index + 1, this.ordered().length),
      );
    }
  }

  // Changes the order, and gives the item's handle back the focus that moving it can lose
  private rearrange(id: string, change: () => void): void {
    const focused = this.listEl().nativeElement.contains(this.document.activeElement);
    this.rearranging = true;
    change();
    afterNextRender(
      () => {
        const row = this.rowEls()[this.indexOf(id)]?.nativeElement;
        if (focused) {
          row?.querySelector('button')?.focus({ preventScroll: true });
          row?.scrollIntoView({ block: 'nearest' });
        }
        this.rearranging = false;
      },
      { injector: this.injector },
    );
  }
}
