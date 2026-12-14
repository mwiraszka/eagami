import { isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  DestroyRef,
  ElementRef,
  PLATFORM_ID,
  afterRenderEffect,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
  untracked,
  viewChild,
} from '@angular/core';

import { isRtl } from '../direction';
import { PointerPressTracker } from '../pointer-press';
import { enterTopLayer, leaveTopLayer, topLayerHost } from '../top-layer';
import { uniqueId } from '../unique-id';
import {
  type PopoverAnchorPoint,
  type PopoverPlacement,
  type PopoverPositionResult,
  computePopoverPosition,
} from './popover-positioning';

export type { PopoverPlacement } from './popover-positioning';

/** What a trigger such as `[eaContextMenuTrigger]` asked for when requesting the popover open. */
export interface PopoverOpenRequest {
  /** Viewport point to open at, for the parent to bind to `[anchorPoint]`; `null` places it against the anchor. */
  readonly point: PopoverAnchorPoint | null;
}

/** ARIA role to apply to the popover surface. */
export type PopoverRole = 'menu' | 'listbox' | 'dialog' | 'tooltip' | 'grid';

/**
 * How the popover should respond to scroll / resize events while open.
 *
 * - `reposition` (default): re-measure the anchor and update the popover's
 *   coordinates so it stays attached. Suitable for menus and tooltips.
 * - `close`: request close. Suitable for dropdown lists and the colour-picker
 *   popover, where re-tracking a tall popover during a scroll feels intrusive.
 * - `ignore`: do nothing. The popover stays at its initial coordinates and
 *   may visually detach from a scrolling anchor; useful when the anchor is
 *   guaranteed not to move (e.g. inside a non-scrolling region).
 */
export type PopoverScrollBehavior = 'reposition' | 'close' | 'ignore';

/** Width cap for a popover surface: a CSS length, or `'anchor'` for the anchor's own width. */
export type PopoverMaxWidth = string;

/**
 * Floating-element primitive. Renders projected content as `position: fixed`
 * anchored to an external element, with flip-on-overflow, viewport clamping,
 * outside-click and Escape dismissal, and SSR-safe scroll / resize handling.
 *
 * The primitive is intentionally low-level: a parent component drives the
 * `[open]` state and listens for `(closeRequested)` to mirror it back. Internal
 * library components (`<ea-menu>`, `<ea-dropdown>`, `<ea-color-picker>`,
 * `<ea-date-picker>`, `[eaTooltip]`) compose on top of it; downstream apps can
 * use it directly to build their own popover-based UI. Set `contextMenu` and
 * pair it with `[eaContextMenuTrigger]` to open it as a context menu.
 *
 * @example
 * ```html
 * <button #trigger (click)="open.set(!open())">Open</button>
 * <ea-popover [anchor]="trigger" [open]="open()" (closeRequested)="open.set(false)">
 *   <div>Popover content</div>
 * </ea-popover>
 * ```
 */
@Component({
  selector: 'ea-popover',
  templateUrl: './popover.component.html',
  styleUrl: './popover.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    // Strip ARIA attributes from the host element. Angular's template parser
    // mirrors any static `role="..."` / `aria-label="..."` on `<ea-popover>` to
    // both the matching input AND the host's DOM attributes; without these
    // clears, axe sees an empty `<ea-popover role="dialog">` (even when closed,
    // since the host is always in the document) and flags it for missing names
    // / nested roles. The role and label belong on the inner `__surface` div,
    // which already applies them conditionally on `open()`.
    '[attr.role]': 'null',
    '[attr.aria-label]': 'null',
    '[attr.aria-labelledby]': 'null',
    '(document:click)': 'onDocumentClick($event)',
    '(document:keydown.escape)': 'onEscape($event)',
  },
})
export class PopoverComponent {
  private readonly destroyRef = inject(DestroyRef);
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly view = this.document.defaultView;
  private readonly press = inject(PointerPressTracker);

  private readonly surfaceEl = viewChild<ElementRef<HTMLElement>>('surfaceEl');

  /** Anchor element the popover positions itself against. */
  readonly anchor = input.required<HTMLElement | ElementRef<HTMLElement> | undefined>();

  /** Whether the popover is currently open. */
  readonly open = input<boolean>(false);

  /** Where the popover attaches relative to the anchor. */
  readonly placement = input<PopoverPlacement>('bottom-start');

  /**
   * Viewport point to position against instead of the anchor's box, such as where
   * a context menu was requested. The placement applies around the point, which
   * keeps its offset from the anchor as the page scrolls.
   */
  readonly anchorPoint = input<PopoverAnchorPoint | null>(null);

  /** ARIA role applied to the popover surface. */
  readonly role = input<PopoverRole>('dialog');

  /** Accessible label. Falls back to nothing; consumers should provide one when no visible heading is in the popover. */
  readonly ariaLabel = input<string | undefined>(undefined, { alias: 'aria-label' });

  /** Id of the element that labels the popover surface, forwarded as `aria-labelledby`. */
  readonly ariaLabelledby = input<string | undefined>(undefined, {
    alias: 'aria-labelledby',
  });

  /** Marks the surface busy while its content updates, such as a list waiting for results. */
  readonly ariaBusy = input<boolean>(false, { alias: 'aria-busy' });

  /** Keep Tab and Shift+Tab cycling within the surface while open (dialog pattern). */
  readonly trapFocus = input<boolean>(false);

  /** DOM id for the surface so trigger elements can reference it via aria-controls. */
  readonly surfaceId = input<string>(uniqueId('ea-popover'));

  /**
   * Gap in px between the anchor and the popover. Defaults to 4, as far as the focus
   * ring reaches past its field, so an open panel never covers any of the ring.
   */
  readonly offset = input<number>(4);

  /** Flip to the opposite side when the requested side overflows the viewport. */
  readonly flip = input<boolean>(true);

  /** Clamp the popover inside the viewport when it would otherwise overflow. */
  readonly clamp = input<boolean>(true);

  /** Set the popover's `min-width` to match the anchor's width (dropdown pattern). */
  readonly matchAnchorWidth = input<boolean>(false);

  /**
   * Widest the surface may grow: a CSS length, or `anchor` to cap it at the
   * anchor's own width so long content truncates instead of widening the panel.
   */
  readonly maxWidth = input<PopoverMaxWidth | undefined>(undefined);

  /** Close on click outside the popover and the anchor. */
  readonly closeOnOutsideClick = input<boolean>(true);

  /** Close on Escape. */
  readonly closeOnEscape = input<boolean>(true);

  /** What to do on scroll / resize while open. */
  readonly scrollBehavior = input<PopoverScrollBehavior>('reposition');

  /**
   * Behaves as a context menu: moves focus to the first focusable element once
   * shown and hands it back on close, and treats clicks on the anchor and
   * context-menu requests anywhere outside the surface as outside clicks.
   */
  readonly contextMenu = input<boolean>(false);

  /** Requested close. The parent should mirror this into `[open]`. */
  readonly closeRequested = output<void>();

  /**
   * Requested open, from a trigger such as `[eaContextMenuTrigger]`. The parent
   * should mirror this into `[open]`, and the point into `[anchorPoint]`.
   */
  readonly openRequested = output<PopoverOpenRequest>();

  private readonly position = signal<PopoverPositionResult | null>(null);

  /* The side an open panel settled on, fed back in as the requested placement
     on every later reposition. Content shrinking (a filtered option list losing
     rows) frees up room on the original side again, and recomputing from the
     input placement would jump the panel back across the anchor mid-interaction;
     going through the flip logic keeps the move available for when the settled
     side genuinely stops fitting. Keyed by the requested placement so a changed
     input still wins. */
  private latched: {
    requested: PopoverPlacement;
    resolved: PopoverPlacement;
  } | null = null;

  // The anchor point held as an offset from the anchor, so it scrolls with it
  private pointOffset: { point: PopoverAnchorPoint; x: number; y: number } | null = null;

  // Where focus was when a context-menu popover opened, handed back once it closes
  private focusReturn: HTMLElement | null = null;

  /** True placement after flip, for class-based styling (e.g. arrow direction). */
  readonly effectivePlacement = computed(
    () => this.position()?.placement ?? this.placement(),
  );

  /** Latches true once the post-rAF reposition has run, so the surface is
   * only revealed after its dimensions are guaranteed stable. Reset on close. */
  private readonly stable = signal(false);

  /** True once the first `reposition()` has resolved a placement on a
   * laid-out surface. Drives the `--positioned` class. */
  readonly isPositioned = computed(
    () => this.open() && this.position() !== null && this.stable(),
  );

  /** Class list for the surface. Computed in TS so the placement key (with
   * its interpolated suffix) and the positioned modifier compose cleanly. */
  readonly surfaceClass = computed(
    () =>
      `ea-popover__surface ea-popover__surface--${this.effectivePlacement()}${
        this.isPositioned() ? ' ea-popover__surface--positioned' : ''
      }`,
  );

  /** Inline style applied to the surface element. */
  readonly surfaceStyle = computed<Record<string, string>>(() => {
    if (!this.open()) {
      return { display: 'none' };
    }
    const p = this.position();
    if (!p) {
      return {};
    }
    const style: Record<string, string> = {
      top: `${p.top}px`,
      left: `${p.left}px`,
    };
    if (p.width !== undefined) {
      style['min-width'] = `${p.width}px`;
    }
    const cap = this.maxWidth();
    if (cap !== undefined) {
      style['max-width'] = cap === 'anchor' ? `${p.anchorWidth}px` : cap;
    }
    return style;
  });

  constructor() {
    // Re-measure and reposition whenever the anchor, placement, surface, or
    // open state changes. Reading `surfaceEl()` here makes it a tracked signal
    // dependency, so the effect re-runs once Angular has rendered the `@if`
    // block and the viewChild signal has updated; at that point both the
    // anchor and the surface have a `getBoundingClientRect`, and the position
    // can be computed. This is more reliable than `afterNextRender` because it
    // doesn't depend on a single render cycle landing in the expected order
    // (some host environments, Storybook docs mode for example, defer that
    // callback in a way that leaves the surface stuck at `visibility: hidden`).
    // Naturally SSR-safe: the surface never renders on the server, so the
    // effect always early-returns during prerender.
    // Teleport the surface to `document.body` as soon as it exists so
    // `position: fixed` is always relative to the actual viewport (escaping
    // any transformed/contained ancestor that would otherwise create a new
    // containing block). Doing the move on init, not on open, also means
    // the first `getBoundingClientRect` call inside `reposition()` reads a
    // surface that's already in its final DOM home, so the browser's layout
    // is settled and dimensions are accurate. Skipped in SSR (no `document`).
    effect(() => {
      const surface = this.surfaceEl()?.nativeElement;
      const anchor = this.resolveAnchor();
      const isOpen = this.open();
      if (!surface || !this.isBrowser) {
        return;
      }
      const host = topLayerHost(anchor, this.document);
      if (surface.parentNode === host) {
        return;
      }
      // Moving a raised surface drops it out of the top layer, so it goes back
      // up once it has reached its new home
      leaveTopLayer(surface);
      host.appendChild(surface);
      if (isOpen && anchor) {
        enterTopLayer(surface, anchor);
      }
    });

    effect(() => {
      const surface = this.surfaceEl()?.nativeElement;
      const anchor = this.resolveAnchor();
      const isOpen = this.open();
      if (!surface || !anchor || !isOpen) {
        if (surface) {
          leaveTopLayer(surface);
        }
        this.position.set(null);
        this.stable.set(false);
        this.latched = null;
        this.pointOffset = null;
        return;
      }
      // Join the top layer before the first measurement below, so a popover
      // opened from inside a modal is not painted behind it. Promoting first
      // also gives the surface layout: a `popover` element is `display: none`
      // until shown, and would measure as a zero-sized box.
      enterTopLayer(surface, anchor);
      // Re-read inputs so signal subscriptions stay current after a re-open
      this.placement();
      this.anchorPoint();
      this.offset();
      this.flip();
      this.clamp();
      this.matchAnchorWidth();
      // First reposition runs synchronously off the open effect (fast), but
      // the surface is still transitioning out of `display: none` and the
      // first `getBoundingClientRect` can report the surface's natural width
      // even when that overflows the viewport. We deliberately keep the
      // surface hidden (`visibility: hidden` from CSS) until the next rAF
      // when the browser has finished laying it out at its real dimensions;
      // the second reposition then uses accurate measurements and the
      // `stable` latch flips, revealing the surface at the final position
      // with no visible jump. SSR / non-browser hosts fall back to flipping
      // `stable` synchronously.
      this.reposition();
      if (typeof requestAnimationFrame !== 'undefined') {
        requestAnimationFrame(() => {
          if (!this.open()) {
            return;
          }
          this.reposition();
          this.stable.set(true);
        });
      } else {
        this.stable.set(true);
      }
    });

    // Watch the surface's own size and reposition whenever it changes. The
    // first `reposition()` after open fires synchronously inside the open
    // effect, while the surface is still transitioning out of `display: none`;
    // in some browsers the layout pass hasn't completed, so the
    // `getBoundingClientRect` width can read as the surface's natural width
    // even when that overflows the viewport, so the clamp can't kick in. The
    // ResizeObserver fires once the surface has been laid out with its real
    // dimensions, giving us a second, accurate measurement to clamp against.
    // Also catches projected-content size changes while the popover is open
    // (e.g. virtualised lists adding rows).
    if (typeof ResizeObserver !== 'undefined') {
      const surfaceResizeObserver = new ResizeObserver(() => {
        if (this.open()) {
          this.reposition();
        }
      });
      effect(() => {
        const surface = this.surfaceEl()?.nativeElement;
        surfaceResizeObserver.disconnect();
        if (surface) {
          surfaceResizeObserver.observe(surface);
        }
      });
      this.destroyRef.onDestroy(() => surfaceResizeObserver.disconnect());
    }

    // Listen for scroll / resize while open. The `scrollBehavior` input picks
    // the response. SSR guard is required because the website prerenders pages
    // that mount popovers.
    const view = this.view;
    if (this.isBrowser && view) {
      const onViewportChange = (event?: Event): void => {
        if (!this.open()) {
          return;
        }
        // Scrolling within the popover's own surface (e.g. a long dropdown list)
        // must not dismiss or re-track it; only outside/viewport scroll should.
        // A scroll event dispatched straight at `window` has a non-Node target,
        // which `contains` rejects outright
        const rawTarget = event?.target;
        const target = rawTarget instanceof Node ? rawTarget : null;
        if (
          event?.type === 'scroll' &&
          target &&
          this.surfaceEl()?.nativeElement.contains(target)
        ) {
          return;
        }
        const behavior = this.scrollBehavior();
        if (behavior === 'close') {
          this.closeRequested.emit();
        } else if (behavior === 'reposition') {
          this.reposition();
        }
      };
      view.addEventListener('scroll', onViewportChange, {
        capture: true,
        passive: true,
      });
      view.addEventListener('resize', onViewportChange);
      this.destroyRef.onDestroy(() => {
        view.removeEventListener('scroll', onViewportChange, { capture: true });
        view.removeEventListener('resize', onViewportChange);
      });
    }

    if (this.isBrowser) {
      effect(() => {
        const isOpen = this.open();
        const asContextMenu = this.contextMenu();
        untracked(() => this.trackFocusReturn(isOpen && asContextMenu));
      });

      // The surface stays invisible until it has measured itself, and an invisible
      // element cannot take focus, so this waits on that signal from the render phase
      afterRenderEffect(() => {
        if (this.contextMenu() && this.isPositioned()) {
          untracked(() => this.focusFirstElement());
        }
      });

      // Capture phase, so the popover has closed before a trigger further in reopens
      // it at the new spot
      const onContextMenu = (event: Event): void => {
        if (!this.open() || !this.contextMenu() || !this.closeOnOutsideClick()) {
          return;
        }
        const target = event.target instanceof Node ? event.target : null;
        if (target && this.surfaceEl()?.nativeElement.contains(target)) {
          return;
        }
        this.closeRequested.emit();
      };
      this.document.addEventListener('contextmenu', onContextMenu, true);
      this.destroyRef.onDestroy(() =>
        this.document.removeEventListener('contextmenu', onContextMenu, true),
      );
    }

    // Explicitly remove the portaled surface on destroy. Angular's view
    // destruction normally removes nodes the renderer created, but moving the
    // surface via raw `appendChild` (out of its original anchor slot) is
    // enough to break that tracking in some host environments: Storybook's
    // SPA navigation between docs pages, for one, leaves the surface stranded
    // in `document.body` after the parent component is gone. Removing it here
    // guarantees cleanup regardless of how Angular's view destruction handles
    // the relocated node.
    this.destroyRef.onDestroy(() => {
      const surface = this.surfaceEl()?.nativeElement;
      surface?.parentNode?.removeChild(surface);
    });
  }

  // Raised by a trigger such as `[eaContextMenuTrigger]`; the parent decides whether to open
  requestOpen(point: PopoverAnchorPoint | null): void {
    this.openRequested.emit({ point });
  }

  private resolveAnchor(): HTMLElement | null {
    const a = this.anchor();
    if (!a) {
      return null;
    }
    return a instanceof ElementRef ? a.nativeElement : a;
  }

  private reposition(): void {
    const view = this.view;
    if (!this.isBrowser || !view) {
      return;
    }
    const anchor = this.resolveAnchor();
    const surface = this.surfaceEl()?.nativeElement;
    if (!anchor || !surface) {
      return;
    }
    // The surface is portaled to <body>, escaping the anchor's dir context, so
    // mirror the anchor's resolved direction onto it explicitly.
    surface.dir = isRtl(anchor) ? 'rtl' : 'ltr';
    // For the same reason, mirror the anchor's resolved font-family custom
    // properties so panel content honours a consumer's font override set on the
    // trigger's ancestor instead of falling back to the root font.
    const anchorStyle = view.getComputedStyle(anchor);
    for (const name of [
      '--font-family-sans',
      '--font-family-mono',
      '--font-family-serif',
      '--font-family-brand',
    ]) {
      const value = anchorStyle.getPropertyValue(name).trim();
      if (value) {
        surface.style.setProperty(name, value);
      }
    }
    const anchorRect = anchor.getBoundingClientRect();
    const surfaceRect = surface.getBoundingClientRect();
    const point = this.anchorPoint();
    if (point && this.pointOffset?.point !== point) {
      this.pointOffset = {
        point,
        x: point.x - anchorRect.left,
        y: point.y - anchorRect.top,
      };
      // A new point is a new request, so it resolves its side afresh
      this.latched = null;
    }
    const tracked = point ? this.pointOffset : null;
    const requested = this.placement();
    // The opening measurements can read the surface at its natural size, so the
    // side they resolve is only worth holding on to once `stable` has latched
    const placement =
      untracked(this.stable) && this.latched?.requested === requested
        ? this.latched.resolved
        : requested;
    const result = computePopoverPosition(
      anchorRect,
      { width: surfaceRect.width, height: surfaceRect.height },
      { width: view.innerWidth, height: view.innerHeight },
      {
        placement,
        offset: this.offset(),
        flip: this.flip(),
        clamp: this.clamp(),
        matchAnchorWidth: this.matchAnchorWidth(),
        rtl: isRtl(anchor),
        point: tracked
          ? { x: anchorRect.left + tracked.x, y: anchorRect.top + tracked.y }
          : null,
      },
    );
    this.latched = { requested, resolved: result.placement };
    this.position.set(result);
  }

  onDocumentClick(event: MouseEvent): void {
    if (!this.open() || !this.closeOnOutsideClick()) {
      return;
    }
    const target = event.target as Node | null;
    if (!target) {
      return;
    }
    // A context menu's anchor does not toggle it, so a click there dismisses it too
    const anchor = this.contextMenu() ? null : this.resolveAnchor();
    const surface = this.surfaceEl()?.nativeElement;
    if (anchor?.contains(target) || surface?.contains(target)) {
      return;
    }
    // A drag that started or ended on the panel (selecting text, dragging a
    // slider) lands its click on an ancestor of both, which is not a dismissal
    if (this.press.touchedInside(anchor) || this.press.touchedInside(surface)) {
      return;
    }
    this.closeRequested.emit();
  }

  onSurfaceKeydown(event: KeyboardEvent): void {
    if (event.key !== 'Tab' || !this.open() || !this.trapFocus()) {
      return;
    }
    const surface = this.surfaceEl()?.nativeElement;
    if (!surface) {
      return;
    }
    const focusable = this.focusableElements(surface);
    if (focusable.length === 0) {
      event.preventDefault();
      return;
    }
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = this.document.activeElement;
    if (event.shiftKey) {
      if (active === first || !surface.contains(active)) {
        event.preventDefault();
        last.focus();
      }
    } else if (active === last || !surface.contains(active)) {
      event.preventDefault();
      first.focus();
    }
  }

  private focusableElements(surface: HTMLElement): HTMLElement[] {
    return Array.from(
      surface.querySelectorAll<HTMLElement>(
        'a[href], button, input, select, textarea, [tabindex]',
      ),
    ).filter(
      el =>
        el.tabIndex >= 0 &&
        !el.hasAttribute('disabled') &&
        el.getClientRects().length > 0,
    );
  }

  private focusFirstElement(): void {
    const surface = this.surfaceEl()?.nativeElement;
    if (!surface || surface.contains(this.document.activeElement)) {
      return;
    }
    this.focusableElements(surface)[0]?.focus({ preventScroll: true });
  }

  // Records where focus was as a context-menu popover opens, and returns it there
  // on close unless the user has already moved it somewhere else
  private trackFocusReturn(active: boolean): void {
    if (active) {
      const focused = this.document.activeElement;
      this.focusReturn ??=
        focused instanceof HTMLElement && focused !== this.document.body ? focused : null;
      return;
    }
    const target = this.focusReturn;
    this.focusReturn = null;
    if (!target || this.open()) {
      return;
    }
    const focused = this.document.activeElement;
    const surface = this.surfaceEl()?.nativeElement;
    if (!focused || focused === this.document.body || surface?.contains(focused)) {
      target.focus({ preventScroll: true });
    }
  }

  onEscape(event: Event): void {
    if (!this.open() || !this.closeOnEscape()) {
      return;
    }
    // Consume the key, or a native modal hosting this popover reads the same
    // Escape as its own close request and both shut at once
    event.preventDefault();
    this.closeRequested.emit();
  }
}
