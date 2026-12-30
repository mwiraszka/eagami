import { axe } from 'vitest-axe';

import { Component, signal } from '@angular/core';
import { type ComponentFixture, TestBed } from '@angular/core/testing';

import { SplitterPaneComponent } from './splitter-pane.component';
import { SplitterComponent, type SplitterOrientation } from './splitter.component';

const LENGTH = 1000;

@Component({
  imports: [SplitterComponent, SplitterPaneComponent],
  template: `
    <ea-splitter
      [orientation]="orientation()"
      [disabled]="disabled()"
      [(paneSizes)]="sizes"
      (changed)="changes.push($event)">
      <ea-splitter-pane
        label="Folders"
        [collapsible]="true"
        [minSize]="20">
        <button>Inbox</button>
      </ea-splitter-pane>
      <ea-splitter-pane [maxSize]="60">Messages</ea-splitter-pane>
      @if (third()) {
        <ea-splitter-pane
          label="Message"
          [minSize]="20">
          Text
        </ea-splitter-pane>
      }
    </ea-splitter>
  `,
})
class HostComponent {
  readonly orientation = signal<SplitterOrientation>('horizontal');
  readonly disabled = signal(false);
  readonly third = signal(true);
  readonly sizes = signal<readonly number[]>([30, 40, 30]);
  readonly changes: (readonly number[])[] = [];
}

describe('SplitterComponent', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;

  function handles(): HTMLElement[] {
    return Array.from(fixture.nativeElement.querySelectorAll('[role="separator"]'));
  }

  function panes(): HTMLElement[] {
    return Array.from(fixture.nativeElement.querySelectorAll('.ea-splitter-pane'));
  }

  function sizes(): number[] {
    return panes().map(pane => Math.round(Number(pane.style.flexGrow) * 10) / 10);
  }

  function values(index: number): (string | null)[] {
    return ['now', 'min', 'max'].map(value =>
      handles()[index].getAttribute(`aria-value${value}`),
    );
  }

  function press(index: number, key: string, init: KeyboardEventInit = {}): void {
    handles()[index].dispatchEvent(
      new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, ...init }),
    );
    fixture.detectChanges();
  }

  function pointer(
    target: EventTarget,
    type: string,
    position: { clientX?: number; clientY?: number },
    buttons = 1,
  ): void {
    target.dispatchEvent(
      new PointerEvent(type, { bubbles: true, cancelable: true, buttons, ...position }),
    );
    fixture.detectChanges();
  }

  function drag(index: number, by: number): void {
    pointer(handles()[index], 'pointerdown', { clientX: 300 });
    pointer(document, 'pointermove', { clientX: 300 + by });
    pointer(document, 'pointerup', { clientX: 300 + by }, 0);
  }

  beforeEach(() => {
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (
      this: HTMLElement,
    ) {
      const length = (Number(this.style.flexGrow) / 100) * LENGTH;
      return new DOMRect(0, 0, length, length);
    });
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    document.body.appendChild(fixture.nativeElement);
    fixture.detectChanges();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    fixture.nativeElement.remove();
    fixture.destroy();
  });

  it('puts a named, controllable separator between each two panes', async () => {
    const results = await axe(fixture.nativeElement as HTMLElement);

    expect(handles().map(handle => handle.getAttribute('aria-label'))).toEqual([
      'Resize Folders',
      'Resize pane 2',
    ]);
    expect(handles()[0].getAttribute('aria-controls')).toBe(panes()[0].id);
    expect(handles()[0].getAttribute('aria-orientation')).toBe('vertical');
    expect(values(0)).toEqual(['30', '0', '60']);
    expect(values(1)).toEqual(['40', '10', '50']);
    expect(results).toHaveNoViolations();
  });

  it('shares the room equally until there is a size for each pane', () => {
    host.sizes.set([50, 50]);
    fixture.detectChanges();
    const three = sizes();
    host.third.set(false);
    fixture.detectChanges();

    expect(three).toEqual([33.3, 33.3, 33.3]);
    expect(sizes()).toEqual([50, 50]);
  });

  it('takes sizes that do not add up to 100 in proportion', () => {
    host.sizes.set([1, 2, 1]);
    fixture.detectChanges();

    expect(sizes()).toEqual([25, 50, 25]);
  });

  it('moves with the arrow keys, by more with Shift, leaving other panes alone', () => {
    press(0, 'ArrowRight');
    const right = sizes();
    press(0, 'ArrowLeft', { shiftKey: true });

    expect(right).toEqual([32, 38, 30]);
    expect(sizes()).toEqual([22, 48, 30]);
    expect(host.changes).toHaveLength(2);
  });

  it('keeps both panes within their limits', () => {
    press(0, 'Home');
    const smallest = sizes();
    press(0, 'End');
    const largest = sizes();
    press(1, 'End');

    expect(smallest).toEqual([20, 50, 30]);
    expect(largest).toEqual([60, 10, 30]);
    expect(sizes()).toEqual([60, 20, 20]);
  });

  it('closes a collapsible pane with Enter and opens it as it was', () => {
    press(0, 'Enter');
    const closed = sizes();
    const inert = panes()[0].hasAttribute('inert');
    press(0, 'ArrowLeft');
    press(0, 'Enter');

    expect(closed).toEqual([0, 70, 30]);
    expect(inert).toBe(true);
    expect(sizes()).toEqual([30, 40, 30]);
    expect(panes()[0].hasAttribute('inert')).toBe(false);
  });

  it('opens a closed pane to its smallest with the arrow key away from it', () => {
    press(0, 'Enter');
    press(0, 'ArrowRight');

    expect(sizes()).toEqual([20, 50, 30]);
  });

  it('does nothing on Enter without a pane to close', () => {
    press(1, 'Enter');

    expect(host.changes).toEqual([]);
  });

  it('follows a drag and reports it once it ends', () => {
    pointer(handles()[0], 'pointerdown', { clientX: 300 });
    pointer(document, 'pointermove', { clientX: 350 });
    pointer(document, 'pointermove', { clientX: 400 });
    const during = [sizes(), host.changes.length];
    pointer(document, 'pointerup', { clientX: 400 }, 0);

    expect(during).toEqual([[40, 30, 30], 0]);
    expect(host.changes).toEqual([[40, 30, 30]]);
  });

  it('stops at the smallest size, and closes when dragged well past it', () => {
    drag(0, -150);
    const stopped = sizes();
    host.sizes.set([30, 40, 30]);
    fixture.detectChanges();
    drag(0, -250);
    const closed = sizes();
    press(0, 'Enter');

    expect(stopped).toEqual([20, 50, 30]);
    expect(closed).toEqual([0, 70, 30]);
    expect(sizes()).toEqual([30, 40, 30]);
  });

  it('moves with two clicks in place of a drag', () => {
    pointer(handles()[0], 'pointerdown', { clientX: 300 });
    pointer(document, 'pointerup', { clientX: 300 }, 0);
    handles()[0].dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: 300 }));
    document.body.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: 380 }));
    fixture.detectChanges();

    expect(sizes()).toEqual([38, 32, 30]);
    expect(host.changes).toHaveLength(1);
  });

  it('puts the panes back on Escape', () => {
    pointer(handles()[0], 'pointerdown', { clientX: 300 });
    pointer(document, 'pointermove', { clientX: 400 });
    press(0, 'Escape');

    expect(sizes()).toEqual([30, 40, 30]);
    expect(host.changes).toEqual([]);
  });

  it('runs up and down when vertical', () => {
    host.orientation.set('vertical');
    fixture.detectChanges();
    press(0, 'ArrowRight');
    press(0, 'ArrowDown');
    pointer(handles()[1], 'pointerdown', { clientY: 100 });
    pointer(document, 'pointermove', { clientY: 150 });
    pointer(document, 'pointerup', { clientY: 150 }, 0);

    expect(handles()[0].getAttribute('aria-orientation')).toBe('horizontal');
    expect(sizes()).toEqual([32, 43, 25]);
  });

  it('swaps the arrow keys and the drag in a right-to-left page', () => {
    fixture.nativeElement.style.direction = 'rtl';
    panes().forEach(pane => (pane.style.direction = 'rtl'));

    press(0, 'ArrowLeft');
    const byKey = sizes();
    drag(0, -50);

    expect(byKey).toEqual([32, 38, 30]);
    expect(sizes()).toEqual([37, 33, 30]);
  });

  it('holds still while disabled', () => {
    host.disabled.set(true);
    fixture.detectChanges();

    press(0, 'ArrowRight');
    drag(0, 100);

    expect(sizes()).toEqual([30, 40, 30]);
    expect(handles()[0].tabIndex).toBe(-1);
  });
});
