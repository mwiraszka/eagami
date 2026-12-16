import { type ComponentFixture, TestBed } from '@angular/core/testing';

import { DatePickerComponent } from './date-picker.component';

/**
 * Calendar grid construction and roving-focus keyboard navigation. Everything
 * here is derived from the month the calendar actually opens on, so no
 * expectation is pinned to a fixed date.
 */
describe('DatePickerComponent calendar navigation', () => {
  let fixture: ComponentFixture<DatePickerComponent>;
  let component: DatePickerComponent;

  function calendarButton(): HTMLButtonElement {
    return fixture.nativeElement.querySelector('.ea-date-picker__calendar-button');
  }

  function input(): HTMLInputElement {
    return fixture.nativeElement.querySelector('.ea-date-picker__input');
  }

  function surface(): HTMLElement | null {
    const el = document.body.querySelector<HTMLElement>('.ea-popover__surface');
    return el && el.style.display !== 'none' ? el : null;
  }

  function popover(): HTMLElement {
    return surface()!.querySelector<HTMLElement>('.ea-date-picker__popover')!;
  }

  function grid(): HTMLElement {
    return popover().querySelector<HTMLElement>('.ea-date-picker__grid')!;
  }

  function dayCells(): HTMLButtonElement[] {
    return Array.from(
      surface()?.querySelectorAll<HTMLButtonElement>('.ea-date-picker__day') ?? [],
    );
  }

  function isOutside(cell: HTMLButtonElement): boolean {
    return cell.classList.contains('ea-date-picker__day--outside');
  }

  function inMonthCell(day: number): HTMLButtonElement {
    return dayCells().find(
      cell => cell.textContent!.trim() === String(day) && !isOutside(cell),
    )!;
  }

  function focusedCell(): HTMLButtonElement {
    return surface()!.querySelector<HTMLButtonElement>('.ea-date-picker__day--focused')!;
  }

  /** Position of a day cell within its week row. */
  function columnOf(cell: HTMLButtonElement): number {
    const row = cell.closest('.ea-date-picker__week')!;
    return Array.from(row.querySelectorAll('.ea-date-picker__day')).indexOf(cell);
  }

  function navButton(ariaLabel: string): HTMLButtonElement {
    return surface()!.querySelector<HTMLButtonElement>(`[aria-label="${ariaLabel}"]`)!;
  }

  function open(): void {
    calendarButton().click();
    fixture.detectChanges();
  }

  function nextFrame(): Promise<void> {
    return new Promise(resolve => requestAnimationFrame(() => resolve()));
  }

  // The popover reveals its surface on the frame after opening, and focus follows it in
  async function revealSurface(): Promise<void> {
    await nextFrame();
    fixture.detectChanges();
  }

  function focusDay(day: number): void {
    component.focusedDate.set(new Date(component.viewYear(), component.viewMonth(), day));
    fixture.detectChanges();
  }

  function press(key: string, init: KeyboardEventInit = {}): void {
    grid().dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, ...init }));
    fixture.detectChanges();
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DatePickerComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DatePickerComponent);
    document.body.appendChild(fixture.nativeElement);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    fixture.nativeElement.remove();
    fixture.destroy();
    document.querySelectorAll('.ea-popover__surface').forEach(node => node.remove());
  });

  describe('Grid contents', () => {
    it('renders every day of the view month once, in order', () => {
      open();

      const rendered = dayCells()
        .filter(cell => !isOutside(cell))
        .map(cell => cell.textContent!.trim());

      const daysInMonth = new Date(
        component.viewYear(),
        component.viewMonth() + 1,
        0,
      ).getDate();
      expect(rendered).toEqual(Array.from({ length: daysInMonth }, (_, i) => `${i + 1}`));
    });

    it('flags the trailing days that spill into the next month', () => {
      open();
      const cells = dayCells();
      const inMonth = cells.filter(cell => !isOutside(cell));

      const firstTrailing = cells[cells.indexOf(inMonth[inMonth.length - 1]) + 1];

      expect(firstTrailing.textContent!.trim()).toBe('1');
      expect(isOutside(firstTrailing)).toBe(true);
    });

    it('places the first of the month in the column for its weekday', () => {
      open();
      const firstOfMonth = new Date(component.viewYear(), component.viewMonth(), 1);

      const column = columnOf(inMonthCell(1));

      expect(column).toBe((firstOfMonth.getDay() + 6) % 7);
    });

    it('shifts the grid by a day when the week starts on Sunday', () => {
      fixture.componentRef.setInput('weekStartsOn', 0);
      open();
      const firstOfMonth = new Date(component.viewYear(), component.viewMonth(), 1);

      const column = columnOf(inMonthCell(1));

      expect(column).toBe(firstOfMonth.getDay());
    });

    it('aligns the weekday headers with the columns for an explicit locale', () => {
      fixture.componentRef.setInput('locale', 'fr-FR');
      open();
      const formatter = new Intl.DateTimeFormat('fr-FR', { weekday: 'short' });

      const headers = Array.from(
        surface()!.querySelectorAll('.ea-date-picker__weekday'),
      ).map(el => el.textContent!.trim());

      expect(headers).toEqual(
        component.weeks()[0].map(day => formatter.format(day.date)),
      );
    });
  });

  describe('Header navigation', () => {
    it('steps the view one month at a time', () => {
      open();
      component.viewMonth.set(5);
      fixture.detectChanges();

      navButton('Next month').click();
      fixture.detectChanges();

      expect(component.viewMonth()).toBe(6);

      navButton('Previous month').click();
      fixture.detectChanges();

      expect(component.viewMonth()).toBe(5);
    });

    it('rolls the view over the year boundary', () => {
      open();
      const year = component.viewYear();
      component.viewMonth.set(11);
      fixture.detectChanges();

      navButton('Next month').click();
      fixture.detectChanges();

      expect(component.viewMonth()).toBe(0);
      expect(component.viewYear()).toBe(year + 1);

      navButton('Previous month').click();
      fixture.detectChanges();

      expect(component.viewMonth()).toBe(11);
      expect(component.viewYear()).toBe(year);
    });

    it('steps the view a year at a time without changing the month', () => {
      open();
      const year = component.viewYear();
      const month = component.viewMonth();

      navButton('Previous year').click();
      fixture.detectChanges();

      expect(component.viewYear()).toBe(year - 1);
      expect(component.viewMonth()).toBe(month);

      navButton('Next year').click();
      navButton('Next year').click();
      fixture.detectChanges();

      expect(component.viewYear()).toBe(year + 1);
      expect(component.viewMonth()).toBe(month);
    });

    it('returns the view to the current month from the today button', () => {
      open();
      component.viewYear.set(component.viewYear() - 3);
      component.viewMonth.set(0);
      fixture.detectChanges();

      navButton('Previous year').click();
      surface()!.querySelector<HTMLButtonElement>('.ea-date-picker__today-btn')!.click();
      fixture.detectChanges();

      const today = new Date();
      expect(component.viewYear()).toBe(today.getFullYear());
      expect(component.viewMonth()).toBe(today.getMonth());
      expect(focusedCell().textContent!.trim()).toBe(`${today.getDate()}`);
    });
  });

  describe('Roving focus', () => {
    it('moves focus by a day with the horizontal arrows', () => {
      open();
      focusDay(10);

      press('ArrowRight');

      expect(focusedCell().textContent!.trim()).toBe('11');

      press('ArrowLeft');
      press('ArrowLeft');

      expect(focusedCell().textContent!.trim()).toBe('9');
    });

    it('moves focus by a week with the vertical arrows', () => {
      open();
      focusDay(10);

      press('ArrowDown');

      expect(focusedCell().textContent!.trim()).toBe('17');

      press('ArrowUp');
      press('ArrowUp');

      expect(focusedCell().textContent!.trim()).toBe('3');
    });

    it('keeps exactly one day cell tabbable as focus moves', () => {
      open();
      focusDay(10);

      press('ArrowDown');

      const tabbable = dayCells().filter(cell => cell.tabIndex === 0);
      expect(tabbable).toHaveLength(1);
      expect(tabbable[0]).toBe(focusedCell());
    });

    it('advances the view when arrowing past the end of December', () => {
      open();
      const year = component.viewYear();
      component.viewMonth.set(11);
      fixture.detectChanges();
      focusDay(31);

      press('ArrowRight');

      expect(component.viewMonth()).toBe(0);
      expect(component.viewYear()).toBe(year + 1);
      expect(focusedCell().textContent!.trim()).toBe('1');
      expect(isOutside(focusedCell())).toBe(false);
    });

    it('rewinds the view when arrowing before the start of January', () => {
      open();
      const year = component.viewYear();
      component.viewMonth.set(0);
      fixture.detectChanges();
      focusDay(1);

      press('ArrowLeft');

      expect(component.viewMonth()).toBe(11);
      expect(component.viewYear()).toBe(year - 1);
      expect(focusedCell().textContent!.trim()).toBe('31');
    });

    it('mirrors the horizontal arrows under rtl', () => {
      open();
      popover().style.direction = 'rtl';
      focusDay(10);

      press('ArrowRight');

      expect(focusedCell().textContent!.trim()).toBe('9');

      press('ArrowLeft');
      press('ArrowLeft');

      expect(focusedCell().textContent!.trim()).toBe('11');
    });
  });

  describe('Month and year paging', () => {
    it('pages a month at a time with PageUp and PageDown', () => {
      open();
      const year = component.viewYear();
      component.viewMonth.set(5);
      fixture.detectChanges();
      focusDay(15);

      press('PageDown');

      expect(component.viewMonth()).toBe(6);
      expect(component.focusedDate()!.getDate()).toBe(15);

      press('PageUp');
      press('PageUp');

      expect(component.viewMonth()).toBe(4);
      expect(component.viewYear()).toBe(year);
    });

    it('pages a year at a time when shift is held', () => {
      open();
      const year = component.viewYear();
      component.viewMonth.set(5);
      fixture.detectChanges();
      focusDay(15);

      press('PageDown', { shiftKey: true });

      expect(component.viewYear()).toBe(year + 1);
      expect(component.viewMonth()).toBe(5);

      press('PageUp', { shiftKey: true });

      expect(component.viewYear()).toBe(year);
    });

    it('clamps to the last day when paging into a shorter month', () => {
      open();
      const year = component.viewYear();
      component.viewMonth.set(2);
      fixture.detectChanges();
      focusDay(31);

      press('PageUp');

      const lastOfFebruary = new Date(year, 2, 0).getDate();
      expect(component.viewMonth()).toBe(1);
      expect(component.focusedDate()!.getDate()).toBe(lastOfFebruary);
    });
  });

  describe('Home and End', () => {
    it('moves to the first and last cell of the focused week', () => {
      open();
      focusDay(10);

      press('Home');

      expect(columnOf(focusedCell())).toBe(0);

      press('End');

      expect(columnOf(focusedCell())).toBe(6);
    });

    it('treats Sunday as the end of a Monday-start week', () => {
      open();
      const year = component.viewYear();
      const month = component.viewMonth();
      const firstSunday = 1 + ((7 - new Date(year, month, 1).getDay()) % 7);
      focusDay(firstSunday);

      press('Home');

      expect(component.focusedDate()!.getTime()).toBe(
        new Date(year, month, firstSunday - 6).getTime(),
      );
      expect(columnOf(focusedCell())).toBe(0);
    });

    it('treats Sunday as the start of a Sunday-start week', () => {
      fixture.componentRef.setInput('weekStartsOn', 0);
      open();
      const year = component.viewYear();
      const month = component.viewMonth();
      const firstSunday = 1 + ((7 - new Date(year, month, 1).getDay()) % 7);
      focusDay(firstSunday);

      press('Home');

      expect(component.focusedDate()!.getTime()).toBe(
        new Date(year, month, firstSunday).getTime(),
      );
      expect(columnOf(focusedCell())).toBe(0);
    });
  });

  describe('Keyboard selection', () => {
    it('selects the focused day on Enter and closes', () => {
      const changed = vi.fn<(value: Date | null) => void>();
      component.changed.subscribe(changed);
      open();
      focusDay(12);

      press('Enter');

      expect(component.value()!.getDate()).toBe(12);
      expect(changed).toHaveBeenCalledTimes(1);
      expect(surface()).toBeNull();
    });

    it('refuses to select a day before minDate', () => {
      open();
      fixture.componentRef.setInput(
        'minDate',
        new Date(component.viewYear(), component.viewMonth(), 10),
      );
      focusDay(5);

      press('Enter');

      expect(component.value()).toBeNull();
      expect(component.isOpen()).toBe(true);
    });

    it('refuses to select a day after maxDate', () => {
      open();
      fixture.componentRef.setInput(
        'maxDate',
        new Date(component.viewYear(), component.viewMonth(), 10),
      );
      focusDay(20);

      press('Enter');

      expect(component.value()).toBeNull();
      expect(component.isOpen()).toBe(true);
    });
  });

  describe('Focus management', () => {
    it('leaves keys it does not handle to the browser', async () => {
      open();
      await revealSurface();
      const event = new KeyboardEvent('keydown', {
        key: 'Tab',
        bubbles: true,
        cancelable: true,
      });

      grid().dispatchEvent(event);
      fixture.detectChanges();

      expect(event.defaultPrevented).toBe(false);
      expect(component.isOpen()).toBe(true);
    });

    it('keeps focus on the calendar button while the calendar is still hidden', () => {
      calendarButton().focus();

      open();

      expect(document.activeElement).toBe(calendarButton());
    });

    it('moves focus into the calendar once it is revealed', async () => {
      calendarButton().focus();
      open();

      await revealSurface();

      expect(document.activeElement).toBe(focusedCell());
    });

    it('restores focus to the field on Escape', () => {
      open();

      press('Escape');

      expect(document.activeElement).toBe(input());
    });

    it('restores focus to the field after selecting a day', () => {
      open();

      inMonthCell(12).click();
      fixture.detectChanges();

      expect(document.activeElement).toBe(input());
    });
  });

  describe('Roving focus follows header navigation', () => {
    function tabbableDay(): HTMLElement | null {
      return document.body.querySelector('.ea-date-picker__day[tabindex="0"]');
    }

    it('keeps a day reachable by keyboard after stepping a month', () => {
      open();

      navButton('Next month').click();
      fixture.detectChanges();

      // Without a roving target the focus-trapped dialog has no reachable day
      expect(tabbableDay()).not.toBeNull();
    });

    it('does not snap the view back on the next arrow key', () => {
      open();
      // Pinned mid-month: from a month's last days the arrow key legitimately
      // crosses into the next month, so a wall-clock start flakes there
      component.viewYear.set(2026);
      component.viewMonth.set(0);
      component.focusedDate.set(new Date(2026, 0, 15));
      fixture.detectChanges();
      navButton('Next month').click();
      fixture.detectChanges();
      const monthAfterNav = component.viewMonth();

      press('ArrowRight');

      expect(component.viewMonth()).toBe(monthAfterNav);
    });

    it('clamps the roving day when the new month is shorter', () => {
      open();
      component.viewYear.set(2026);
      component.viewMonth.set(0);
      component.focusedDate.set(new Date(2026, 0, 31));
      fixture.detectChanges();

      navButton('Next month').click();
      fixture.detectChanges();

      expect(component.focusedDate()).toEqual(new Date(2026, 1, 28));
    });
  });

  describe('Choosing a month and year', () => {
    function heading(): HTMLElement {
      return surface()!.querySelector<HTMLElement>('.ea-date-picker__heading')!;
    }

    function periods(): HTMLButtonElement[] {
      return Array.from(
        surface()!.querySelectorAll<HTMLButtonElement>('.ea-date-picker__period'),
      );
    }

    function period(text: string): HTMLButtonElement {
      return periods().find(cell => cell.textContent!.trim() === text)!;
    }

    function focusedPeriod(): HTMLButtonElement {
      return surface()!.querySelector<HTMLButtonElement>(
        '.ea-date-picker__period--focused',
      )!;
    }

    function click(element: HTMLElement): void {
      element.click();
      fixture.detectChanges();
    }

    async function openAt(date: Date): Promise<void> {
      fixture.componentRef.setInput('value', date);
      fixture.detectChanges();
      open();
      await revealSurface();
    }

    it('leads from the days to the months, then to the years', async () => {
      await openAt(new Date(2026, 11, 15));

      expect(heading().textContent?.trim()).toBe('December 2026');

      click(heading());

      expect(heading().textContent?.trim()).toBe('2026');
      expect(periods().map(cell => cell.textContent!.trim())).toEqual([
        'Jan',
        'Feb',
        'Mar',
        'Apr',
        'May',
        'Jun',
        'Jul',
        'Aug',
        'Sep',
        'Oct',
        'Nov',
        'Dec',
      ]);

      click(heading());

      expect(heading().textContent?.trim()).toBe('2020 – 2039');
      expect(periods()).toHaveLength(20);
    });

    it('reaches a distant date in a few clicks', async () => {
      await openAt(new Date(2026, 11, 15));

      click(heading());
      click(heading());
      click(navButton('Earlier years'));
      click(navButton('Earlier years'));
      click(period('1985'));
      click(period('Mar'));
      click(inMonthCell(4));

      expect(component.value()).toEqual(new Date(1985, 2, 4));
      expect(component.isOpen()).toBe(false);
    });

    it('says what the heading button leads to', async () => {
      await openAt(new Date(2026, 11, 15));

      expect(heading().getAttribute('aria-label')).toBe('December 2026, Choose a month');

      click(heading());

      expect(heading().getAttribute('aria-label')).toBe('2026, Choose a year');
      expect(grid().getAttribute('aria-label')).toBe('Choose a month');
    });

    it('reads out the full name of a shortened month', async () => {
      await openAt(new Date(2026, 11, 15));
      click(heading());

      expect(period('Sep').getAttribute('aria-label')).toBe('September');
    });

    it('marks the month and year of the value, and opens focused on them', async () => {
      await openAt(new Date(1985, 2, 4));
      click(heading());

      expect(document.activeElement).toBe(period('Mar'));
      expect(
        period('Mar').closest('[role="gridcell"]')!.getAttribute('aria-selected'),
      ).toBe('true');

      click(heading());

      expect(document.activeElement).toBe(period('1985'));
    });

    it('turns a whole page of years at a time', async () => {
      await openAt(new Date(2026, 11, 15));
      click(heading());
      click(heading());

      click(navButton('Later years'));

      expect(heading().textContent?.trim()).toBe('2040 – 2059');
      expect(focusedPeriod().textContent?.trim()).toBe('2046');
    });

    it('steps the year by one while the months are showing', async () => {
      await openAt(new Date(2026, 11, 15));
      click(heading());

      click(navButton('Previous year'));

      expect(heading().textContent?.trim()).toBe('2025');
    });

    it('moves through the months with the keyboard, over the ends of the year', async () => {
      await openAt(new Date(2026, 11, 15));
      click(heading());

      press('ArrowRight');

      expect(heading().textContent?.trim()).toBe('2027');
      expect(document.activeElement).toBe(period('Jan'));

      press('ArrowDown');
      press('End');

      expect(document.activeElement).toBe(period('Jun'));

      press('Home');
      press('ArrowUp');

      expect(document.activeElement).toBe(period('Jan'));

      press('PageUp');

      expect(heading().textContent?.trim()).toBe('2026');
    });

    it('moves through the years with the keyboard, over the ends of the page', async () => {
      await openAt(new Date(2026, 11, 15));
      click(heading());
      click(heading());

      press('ArrowUp');
      press('ArrowUp');

      expect(heading().textContent?.trim()).toBe('2000 – 2019');
      expect(document.activeElement).toBe(period('2018'));

      press('PageDown');

      expect(document.activeElement).toBe(period('2038'));
    });

    it('mirrors the left and right arrows in a right-to-left layout', async () => {
      await openAt(new Date(2026, 5, 15));
      click(heading());
      grid().style.direction = 'rtl';

      press('ArrowLeft');

      expect(document.activeElement).toBe(period('Jul'));
    });

    it('turns down months and years wholly outside the bounds', async () => {
      fixture.componentRef.setInput('minDate', new Date(2025, 9, 20));
      fixture.componentRef.setInput('maxDate', new Date(2026, 2, 10));
      await openAt(new Date(2026, 1, 15));
      click(heading());

      expect(period('Mar').hasAttribute('aria-disabled')).toBe(false);
      expect(period('Apr').getAttribute('aria-disabled')).toBe('true');

      click(period('Apr'));

      expect(heading().textContent?.trim()).toBe('2026');

      click(heading());

      expect(period('2024').getAttribute('aria-disabled')).toBe('true');
      expect(period('2025').hasAttribute('aria-disabled')).toBe(false);
    });

    it('keeps a picked start date while choosing the month of the end date', async () => {
      fixture.componentRef.setInput('mode', 'range');
      fixture.componentRef.setInput('range', {
        start: new Date(2026, 5, 1),
        end: new Date(2026, 5, 2),
      });
      fixture.detectChanges();
      open();
      await revealSurface();

      click(inMonthCell(10));
      click(heading());
      click(period('Aug'));
      click(inMonthCell(20));

      expect(component.range()).toEqual({
        start: new Date(2026, 5, 10),
        end: new Date(2026, 7, 20),
      });
    });

    it('returns to the days for today, and whenever it opens', async () => {
      await openAt(new Date(1985, 2, 4));
      click(heading());

      click(surface()!.querySelector<HTMLElement>('.ea-date-picker__today-btn')!);

      expect(dayCells().length).toBeGreaterThan(0);

      click(heading());
      press('Escape');

      expect(component.isOpen()).toBe(false);

      open();

      expect(dayCells().length).toBeGreaterThan(0);
    });
  });

  describe('Calendar buttons', () => {
    it('leaves Enter and Space to the button they are pressed on', async () => {
      open();
      await revealSurface();

      for (const key of ['Enter', ' ']) {
        const event = new KeyboardEvent('keydown', {
          key,
          bubbles: true,
          cancelable: true,
        });
        navButton('Previous month').dispatchEvent(event);
        fixture.detectChanges();

        expect(event.defaultPrevented).toBe(false);
        expect(component.value()).toBeNull();
        expect(component.isOpen()).toBe(true);
      }
    });
  });

  describe('Multiple pickers', () => {
    it("focuses its own day cell, not the other open picker's", async () => {
      open();
      const second = TestBed.createComponent(DatePickerComponent);
      document.body.appendChild(second.nativeElement);
      second.detectChanges();
      second.nativeElement.querySelector('.ea-date-picker__calendar-button').click();
      second.detectChanges();
      await second.whenStable();
      await nextFrame();
      second.detectChanges();

      // The stale lookup matched the first picker in document order, so it is
      // the second one whose focus went astray
      const secondSurface: HTMLElement = document.getElementById(
        second.componentInstance.dialogId(),
      )!;
      secondSurface
        .querySelector('.ea-date-picker__grid')!
        .dispatchEvent(
          new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }),
        );
      second.detectChanges();
      await second.whenStable();
      second.detectChanges();

      expect(document.activeElement?.closest('.ea-popover__surface')?.id).toBe(
        second.componentInstance.dialogId(),
      );

      second.destroy();
    });
  });
});
