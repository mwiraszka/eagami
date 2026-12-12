import { Component, signal } from '@angular/core';
import { type ComponentFixture, TestBed } from '@angular/core/testing';

import { TabComponent } from './tab.component';
import { TabsComponent, type TabsOrientation } from './tabs.component';

@Component({
  imports: [TabsComponent, TabComponent],
  template: `
    <ea-tabs
      [(activeTab)]="activeTab"
      [orientation]="orientation()"
      [ariaLabel]="ariaLabel()"
      [aria-labelledby]="labelledby()">
      <ea-tab
        value="one"
        label="Tab One"
        [disabled]="oneDisabled()">
        Content one
      </ea-tab>
      <ea-tab
        value="two"
        label="Tab Two">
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
  orientation = signal<TabsOrientation>('horizontal');
  ariaLabel = signal<string | undefined>(undefined);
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
        <ea-tabs ariaLabel="Inner">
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

    it('renders a tablist role', () => {
      expect(getTabList()).toBeTruthy();
    });

    it('omits aria-label on the tablist by default', () => {
      expect(getTabList().hasAttribute('aria-label')).toBe(false);
    });

    it('applies ariaLabel to the tablist', () => {
      fixture.componentInstance.ariaLabel.set('Account sections');

      fixture.detectChanges();

      expect(getTabList().getAttribute('aria-label')).toBe('Account sections');
    });

    it('prefers aria-labelledby over ariaLabel on the tablist', () => {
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
