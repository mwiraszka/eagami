import { Component, signal } from '@angular/core';
import { type ComponentFixture, TestBed } from '@angular/core/testing';

import { provideEagamiUi } from '../eagami-ui.provider';
import { EAGAMI_ALL_LOCALES } from '../i18n/all-locales';
import { EagamiI18nService } from '../i18n/i18n.service';
import { BellIconComponent } from '../icons/bell.component';
import { TabComponent } from './tab.component';
import { TabsComponent, type TabsOrientation } from './tabs.component';

@Component({
  imports: [TabsComponent, TabComponent],
  template: `
    <ea-tabs
      [(activeTab)]="activeTab"
      [orientation]="orientation()"
      [aria-label]="ariaLabel()"
      [ariaLabel]="legacyAriaLabel()"
      [aria-labelledby]="labelledby()">
      <ea-tab
        value="one"
        label="Tab One"
        [disabled]="oneDisabled()">
        Content one
      </ea-tab>
      <ea-tab
        value="two"
        label="Tab Two"
        [icon]="twoIcon()"
        [count]="twoCount()">
        Content two
      </ea-tab>
      <ea-tab
        value="three"
        label="Tab Three"
        [disabled]="true">
        Content three
      </ea-tab>
    </ea-tabs>
  `,
})
class TestHostComponent {
  activeTab = signal('one');
  oneDisabled = signal(false);
  twoIcon = signal<typeof BellIconComponent | undefined>(undefined);
  twoCount = signal<string | number | null | undefined>(undefined);
  orientation = signal<TabsOrientation>('horizontal');
  ariaLabel = signal<string | undefined>(undefined);
  legacyAriaLabel = signal<string | undefined>(undefined);
  labelledby = signal<string | undefined>(undefined);
}

@Component({
  imports: [TabsComponent, TabComponent],
  template: `
    <ea-tabs [(activeTab)]="activeTab">
      <ea-tab
        value="one"
        label="Tab One">
        Content one
      </ea-tab>
      @if (showMiddle()) {
        <ea-tab
          value="middle"
          label="Tab Middle">
          Content middle
        </ea-tab>
      }
      <ea-tab
        value="last"
        label="Tab Last">
        <ea-tabs aria-label="Inner">
          <ea-tab
            value="inner"
            label="Inner Tab">
            Inner content
          </ea-tab>
        </ea-tabs>
      </ea-tab>
    </ea-tabs>
  `,
})
class ChangingTabsHostComponent {
  activeTab = signal('one');
  showMiddle = signal(false);
}

describe('TabsComponent', () => {
  let fixture: ComponentFixture<TestHostComponent>;

  function getTriggers(): HTMLButtonElement[] {
    return Array.from(fixture.nativeElement.querySelectorAll('[role="tab"]'));
  }

  function getTabList(): HTMLElement {
    return fixture.nativeElement.querySelector('[role="tablist"]');
  }

  function getPanel(): HTMLElement | null {
    return fixture.nativeElement.querySelector('[role="tabpanel"]');
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHostComponent],
      providers: [provideEagamiUi({ locales: EAGAMI_ALL_LOCALES })],
    }).compileComponents();

    fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();
  });

  describe('Rendering', () => {
    it('renders tab triggers for each ea-tab', () => {
      expect(getTriggers().length).toBe(3);
    });

    it('renders trigger labels', () => {
      const labels = getTriggers().map(t => t.textContent?.trim());
      expect(labels).toEqual(['Tab One', 'Tab Two', 'Tab Three']);
    });

    it('shows neither icon nor count by default', () => {
      const bar = getTabList();

      expect(bar.querySelector('.ea-tabs__icon')).toBeNull();
      expect(bar.querySelector('ea-badge')).toBeNull();
    });

    it('renders an icon before the label, hidden from the accessible name', () => {
      fixture.componentInstance.twoIcon.set(BellIconComponent);

      fixture.detectChanges();

      const first = getTriggers()[1].firstElementChild;
      expect(first?.querySelector('ea-icon-bell')).toBeTruthy();
      expect(first?.getAttribute('aria-hidden')).toBe('true');
    });

    it('includes the count in the accessible name, apart from the label', () => {
      fixture.componentInstance.twoCount.set(3);

      fixture.detectChanges();

      const trigger = getTriggers()[1];
      expect(trigger.textContent?.replace(/\s+/g, ' ').trim()).toBe('Tab Two 3');
      expect(trigger.querySelector('ea-badge')?.closest('[aria-hidden]')).toBeNull();
    });

    it('shows a count of zero', () => {
      fixture.componentInstance.twoCount.set(0);

      fixture.detectChanges();

      expect(getTriggers()[1].querySelector('ea-badge')?.textContent?.trim()).toBe('0');
    });

    it.each([null, undefined, ''])('leaves the badge out for a count of %j', count => {
      fixture.componentInstance.twoCount.set(count);

      fixture.detectChanges();

      expect(getTriggers()[1].querySelector('ea-badge')).toBeNull();
    });

    it('groups a number for the locale and shows text as given', () => {
      TestBed.inject(EagamiI18nService).setLocale('de');
      fixture.componentInstance.twoCount.set(1250);
      fixture.detectChanges();
      const badge = getTriggers()[1].querySelector('ea-badge');
      expect(badge?.textContent?.trim()).toBe('1.250');

      fixture.componentInstance.twoCount.set('99+');
      fixture.detectChanges();

      expect(badge?.textContent?.trim()).toBe('99+');
    });

    it('renders a tablist role', () => {
      expect(getTabList()).toBeTruthy();
    });

    it('omits aria-label on the tablist by default', () => {
      expect(getTabList().hasAttribute('aria-label')).toBe(false);
    });

    it('applies aria-label to the tablist', () => {
      fixture.componentInstance.ariaLabel.set('Account sections');

      fixture.detectChanges();

      expect(getTabList().getAttribute('aria-label')).toBe('Account sections');
    });

    it('still takes the name from the former ariaLabel input', () => {
      fixture.componentInstance.legacyAriaLabel.set('Account sections');

      fixture.detectChanges();

      expect(getTabList().getAttribute('aria-label')).toBe('Account sections');
    });

    it('prefers aria-label over the former ariaLabel input', () => {
      fixture.componentInstance.ariaLabel.set('Account sections');
      fixture.componentInstance.legacyAriaLabel.set('Old name');

      fixture.detectChanges();

      expect(getTabList().getAttribute('aria-label')).toBe('Account sections');
    });

    it('prefers aria-labelledby over aria-label on the tablist', () => {
      fixture.componentInstance.ariaLabel.set('Account sections');
      fixture.componentInstance.labelledby.set('account-title');

      fixture.detectChanges();

      expect(getTabList().getAttribute('aria-labelledby')).toBe('account-title');
      expect(getTabList().hasAttribute('aria-label')).toBe(false);
    });

    it('shows the active tab panel', () => {
      expect(getPanel()?.textContent?.trim()).toBe('Content one');
    });
  });

  describe('Tab selection', () => {
    it('switches content when a trigger is clicked', () => {
      getTriggers()[1].click();
      fixture.detectChanges();
      expect(getPanel()?.textContent?.trim()).toBe('Content two');
    });

    it('updates activeTab on the host', () => {
      getTriggers()[1].click();
      fixture.detectChanges();
      expect(fixture.componentInstance.activeTab()).toBe('two');
    });

    it('marks the active trigger with aria-selected', () => {
      expect(getTriggers()[0].getAttribute('aria-selected')).toBe('true');
      expect(getTriggers()[1].getAttribute('aria-selected')).toBe('false');
    });

    it('sets tabindex 0 on active trigger and -1 on others', () => {
      expect(getTriggers()[0].tabIndex).toBe(0);
      expect(getTriggers()[1].tabIndex).toBe(-1);
    });
  });

  describe('Fallback selection', () => {
    it('selects the first tab when activeTab is empty', () => {
      fixture.componentInstance.activeTab.set('');

      fixture.detectChanges();

      expect(getTriggers().map(t => t.getAttribute('aria-selected'))).toEqual([
        'true',
        'false',
        'false',
      ]);
      expect(getTriggers().map(t => t.tabIndex)).toEqual([0, -1, -1]);
      expect(getPanel()?.textContent?.trim()).toBe('Content one');
    });

    it('selects the first tab when activeTab matches no tab', () => {
      fixture.componentInstance.activeTab.set('missing');

      fixture.detectChanges();

      expect(getTriggers()[0].getAttribute('aria-selected')).toBe('true');
      expect(getTriggers()[0].tabIndex).toBe(0);
      expect(getPanel()?.textContent?.trim()).toBe('Content one');
    });

    it('skips a disabled first tab', () => {
      fixture.componentInstance.oneDisabled.set(true);
      fixture.componentInstance.activeTab.set('');

      fixture.detectChanges();

      expect(getTriggers()[1].getAttribute('aria-selected')).toBe('true');
      expect(getTriggers()[1].tabIndex).toBe(0);
      expect(getPanel()?.textContent?.trim()).toBe('Content two');
    });

    it('leaves activeTab untouched until a tab is chosen', () => {
      fixture.componentInstance.activeTab.set('');

      fixture.detectChanges();

      expect(fixture.componentInstance.activeTab()).toBe('');
    });

    it('moves on from the fallback tab with the arrow keys', () => {
      fixture.componentInstance.activeTab.set('');
      fixture.detectChanges();

      getTabList().dispatchEvent(
        new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }),
      );
      fixture.detectChanges();

      expect(fixture.componentInstance.activeTab()).toBe('two');
      expect(getPanel()?.textContent?.trim()).toBe('Content two');
    });
  });

  describe('Disabled tabs', () => {
    it('disables the trigger button', () => {
      expect(getTriggers()[2].disabled).toBe(true);
    });

    it('does not switch to a disabled tab on click', () => {
      getTriggers()[2].click();
      fixture.detectChanges();
      expect(getPanel()?.textContent?.trim()).toBe('Content one');
    });
  });

  describe('Keyboard navigation', () => {
    it('moves to next tab on ArrowRight', () => {
      getTabList().dispatchEvent(
        new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }),
      );
      fixture.detectChanges();
      expect(getPanel()?.textContent?.trim()).toBe('Content two');
    });

    it('wraps around on ArrowRight at end', () => {
      fixture.componentInstance.activeTab.set('two');
      fixture.detectChanges();
      // "two" is index 1 of enabled tabs, ArrowRight goes to index 0 (wraps, skips disabled)
      getTabList().dispatchEvent(
        new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }),
      );
      fixture.detectChanges();
      expect(getPanel()?.textContent?.trim()).toBe('Content one');
    });

    it('moves to previous tab on ArrowLeft', () => {
      fixture.componentInstance.activeTab.set('two');
      fixture.detectChanges();
      getTabList().dispatchEvent(
        new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }),
      );
      fixture.detectChanges();
      expect(getPanel()?.textContent?.trim()).toBe('Content one');
    });

    it('moves to first tab on Home', () => {
      fixture.componentInstance.activeTab.set('two');
      fixture.detectChanges();
      getTabList().dispatchEvent(
        new KeyboardEvent('keydown', { key: 'Home', bubbles: true }),
      );
      fixture.detectChanges();
      expect(getPanel()?.textContent?.trim()).toBe('Content one');
    });

    it('moves to last enabled tab on End', () => {
      getTabList().dispatchEvent(
        new KeyboardEvent('keydown', { key: 'End', bubbles: true }),
      );
      fixture.detectChanges();
      expect(getPanel()?.textContent?.trim()).toBe('Content two');
    });
  });

  describe('Vertical orientation', () => {
    function press(key: string): void {
      getTabList().dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
      fixture.detectChanges();
    }

    beforeEach(() => {
      fixture.componentInstance.orientation.set('vertical');
      fixture.detectChanges();
    });

    it('reports a horizontal tablist when switched back', () => {
      fixture.componentInstance.orientation.set('horizontal');
      fixture.detectChanges();

      expect(getTabList().getAttribute('aria-orientation')).toBe('horizontal');
      expect(fixture.nativeElement.querySelector('.ea-tabs--vertical')).toBeNull();
    });

    it('reports a vertical tablist and lays the tabs out beside the panel', () => {
      expect(getTabList().getAttribute('aria-orientation')).toBe('vertical');
      expect(fixture.nativeElement.querySelector('.ea-tabs--vertical')).toBeTruthy();
      expect(fixture.nativeElement.querySelector('ea-tab.ea-tab--vertical')).toBeTruthy();
    });

    it('moves to the next tab on ArrowDown', () => {
      press('ArrowDown');

      expect(getPanel()?.textContent?.trim()).toBe('Content two');
    });

    it('moves to the previous tab on ArrowUp', () => {
      fixture.componentInstance.activeTab.set('two');
      fixture.detectChanges();

      press('ArrowUp');

      expect(getPanel()?.textContent?.trim()).toBe('Content one');
    });

    it('leaves the left and right arrows alone', () => {
      press('ArrowRight');

      expect(getPanel()?.textContent?.trim()).toBe('Content one');
    });
  });

  describe('Variants', () => {
    it('applies underline variant by default', () => {
      expect(getTabList().classList).toContain('ea-tabs__list--underline');
    });
  });
});

describe('TabsComponent with changing tabs', () => {
  let fixture: ComponentFixture<ChangingTabsHostComponent>;

  function getOuterLabels(): (string | undefined)[] {
    const outerList: HTMLElement =
      fixture.nativeElement.querySelector('[role="tablist"]');
    return Array.from(outerList.querySelectorAll('[role="tab"]')).map(tab =>
      tab.textContent?.trim(),
    );
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChangingTabsHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ChangingTabsHostComponent);
    fixture.detectChanges();
  });

  it('places a tab added later where it sits in the template', () => {
    fixture.componentInstance.showMiddle.set(true);
    fixture.detectChanges();

    expect(getOuterLabels()).toEqual(['Tab One', 'Tab Middle', 'Tab Last']);
  });

  it('moves to a tab added later in template order with the arrow keys', () => {
    fixture.componentInstance.showMiddle.set(true);
    fixture.detectChanges();

    fixture.nativeElement
      .querySelector('[role="tablist"]')
      .dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    fixture.detectChanges();

    expect(fixture.componentInstance.activeTab()).toBe('middle');
  });

  it('drops a removed tab from the tab bar', () => {
    fixture.componentInstance.showMiddle.set(true);
    fixture.detectChanges();

    fixture.componentInstance.showMiddle.set(false);
    fixture.detectChanges();

    expect(getOuterLabels()).toEqual(['Tab One', 'Tab Last']);
  });

  it("leaves a nested group's tabs out of the outer tab bar", () => {
    fixture.componentInstance.activeTab.set('last');
    fixture.detectChanges();

    const tabLists = fixture.nativeElement.querySelectorAll('[role="tablist"]');

    expect(tabLists.length).toBe(2);
    expect(getOuterLabels()).toEqual(['Tab One', 'Tab Last']);
    expect(tabLists[1].textContent?.trim()).toBe('Inner Tab');
  });
});

@Component({
  imports: [TabsComponent, TabComponent],
  template: `
    <ea-tabs [(activeTab)]="activeTab">
      @for (value of values; track value) {
        <ea-tab
          [value]="value"
          [label]="value">
          Content {{ value }}
        </ea-tab>
      }
    </ea-tabs>
  `,
})
class RepeatedTabsHostComponent {
  readonly values = ['a', 'b', 'c'];
  activeTab = signal('b');
}

describe('TabsComponent with repeated tabs', () => {
  it('shows the active tab once the repeated tabs render', async () => {
    await TestBed.configureTestingModule({
      imports: [RepeatedTabsHostComponent],
    }).compileComponents();
    const fixture = TestBed.createComponent(RepeatedTabsHostComponent);
    const root: HTMLElement = fixture.nativeElement;

    fixture.detectChanges();

    expect(root.querySelector('[role="tabpanel"]')?.textContent?.trim()).toBe(
      'Content b',
    );
  });
});

@Component({
  imports: [TabsComponent, TabComponent],
  template: `
    <ea-tabs
      [(activeTab)]="activeTab"
      [orientation]="orientation()">
      @for (value of values; track value) {
        <ea-tab
          [value]="value"
          [label]="value">
          Content {{ value }}
        </ea-tab>
      }
    </ea-tabs>
  `,
})
class OverflowingTabsHostComponent {
  readonly values = ['a', 'b', 'c', 'd', 'e'];
  activeTab = signal('a');
  orientation = signal<TabsOrientation>('horizontal');
}

describe('TabsComponent with tabs that do not fit', () => {
  const TAB_SIZE = 100;
  const TOTAL = 5 * TAB_SIZE;
  const observers = new Set<ResizeObserverStub>();
  let visible: number;
  let rtl: boolean;
  let fixture: ComponentFixture<OverflowingTabsHostComponent>;

  class ResizeObserverStub implements ResizeObserver {
    constructor(private readonly callback: ResizeObserverCallback) {
      observers.add(this);
    }

    observe(): void {}

    unobserve(): void {}

    disconnect(): void {
      observers.delete(this);
    }

    report(): void {
      this.callback([], this);
    }
  }

  function stubLayout(
    target: Element,
    property: string,
    read: (element: HTMLElement) => number,
  ): void {
    Object.defineProperty(target, property, {
      configurable: true,
      get(this: HTMLElement) {
        return read(this);
      },
    });
  }

  function getTabList(): HTMLElement {
    return fixture.nativeElement.querySelector('[role="tablist"]');
  }

  function getClippedEnds(): string[] {
    return ['start', 'end'].filter(end =>
      getTabList().classList.contains(`ea-tabs__list--clipped-${end}`),
    );
  }

  function layOut(): void {
    const list = getTabList();
    for (const property of ['clientWidth', 'clientHeight']) {
      stubLayout(list, property, () => visible);
    }
    for (const property of ['scrollWidth', 'scrollHeight']) {
      stubLayout(list, property, () => TOTAL);
    }
    Array.from(list.children).forEach((tab, index) => {
      stubLayout(tab, 'offsetWidth', () => TAB_SIZE);
      stubLayout(tab, 'offsetHeight', () => TAB_SIZE);
      stubLayout(tab, 'offsetTop', () => index * TAB_SIZE);
      stubLayout(tab, 'offsetLeft', () =>
        rtl ? visible - (index + 1) * TAB_SIZE : index * TAB_SIZE,
      );
    });
  }

  function resizeTo(size: number): void {
    visible = size;
    for (const observer of observers) {
      observer.report();
    }
    fixture.detectChanges();
  }

  function activate(value: string): void {
    fixture.componentInstance.activeTab.set(value);
    fixture.detectChanges();
  }

  function scrollTo(position: number): void {
    getTabList().scrollLeft = position;
    getTabList().dispatchEvent(new Event('scroll'));
    fixture.detectChanges();
  }

  beforeEach(async () => {
    visible = 250;
    rtl = false;
    vi.stubGlobal('ResizeObserver', ResizeObserverStub);
    await TestBed.configureTestingModule({
      imports: [OverflowingTabsHostComponent],
    }).compileComponents();
    fixture = TestBed.createComponent(OverflowingTabsHostComponent);
    fixture.detectChanges();
    layOut();
    resizeTo(visible);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    observers.clear();
  });

  it('marks only the end while the first tabs show', () => {
    expect(getClippedEnds()).toEqual(['end']);
  });

  it('marks both ends while the tabs are scrolled part of the way', () => {
    scrollTo(100);

    expect(getClippedEnds()).toEqual(['start', 'end']);
  });

  it('marks only the start once scrolled to the last tab', () => {
    scrollTo(250);

    expect(getClippedEnds()).toEqual(['start']);
  });

  it('marks neither end once every tab fits', () => {
    resizeTo(TOTAL);

    expect(getClippedEnds()).toEqual([]);
  });

  it('scrolls just far enough to show an active tab beyond the end', () => {
    activate('d');

    expect(getTabList().scrollLeft).toBe(150);
    expect(getClippedEnds()).toEqual(['start', 'end']);
  });

  it('scrolls back to show an active tab before the start', () => {
    scrollTo(250);

    activate('b');

    expect(getTabList().scrollLeft).toBe(100);
  });

  it('stays put when the active tab already shows', () => {
    activate('b');

    expect(getTabList().scrollLeft).toBe(0);
  });

  it('shows the tab reached with the arrow keys', () => {
    getTabList().dispatchEvent(
      new KeyboardEvent('keydown', { key: 'End', bubbles: true }),
    );
    fixture.detectChanges();

    expect(getTabList().scrollLeft).toBe(250);
    expect(getClippedEnds()).toEqual(['start']);
  });

  it('keeps the active tab in view as the bar narrows', () => {
    activate('c');

    resizeTo(150);

    expect(getTabList().scrollLeft).toBe(150);
  });

  it('scrolls the other way in RTL', () => {
    getTabList().style.direction = 'rtl';
    rtl = true;

    activate('d');

    expect(getTabList().scrollLeft).toBe(-150);
    expect(getClippedEnds()).toEqual(['start', 'end']);
  });

  it('scrolls down a vertical bar', () => {
    fixture.componentInstance.orientation.set('vertical');

    activate('d');

    expect(getTabList().scrollTop).toBe(150);
    expect(getTabList().scrollLeft).toBe(0);
    expect(getClippedEnds()).toEqual(['start', 'end']);
  });

  it('stops observing the bar once destroyed', () => {
    fixture.destroy();

    expect(observers.size).toBe(0);
  });
});
