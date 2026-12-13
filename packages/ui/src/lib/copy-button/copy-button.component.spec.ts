import type { Mock } from 'vitest';

import { Component, signal } from '@angular/core';
import { type ComponentFixture, TestBed } from '@angular/core/testing';

import { CopyButtonComponent, type CopyButtonSize } from './copy-button.component';

@Component({
  imports: [CopyButtonComponent],
  template: `
    <ea-copy-button
      [value]="value()"
      [size]="size()"
      [aria-label]="ariaLabel()" />
    <ea-copy-button
      class="custom"
      value="ea-icon-star">
      <span class="custom-glyph">*</span>
    </ea-copy-button>
  `,
})
class HostComponent {
  readonly value = signal('npm install @eagami/ui');
  readonly size = signal<CopyButtonSize>('md');
  readonly ariaLabel = signal<string | undefined>(undefined);
}

type WriteText = (text: string) => Promise<void>;

describe('CopyButtonComponent', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;
  let writeText: Mock<WriteText>;

  function getButton(): HTMLButtonElement {
    return fixture.nativeElement.querySelector('ea-copy-button button');
  }

  function getStatus(): HTMLElement {
    return fixture.nativeElement.querySelector('.ea-copy-button__status');
  }

  function stubClipboard(clipboard: { writeText: Mock<WriteText> } | undefined): void {
    Object.defineProperty(navigator, 'clipboard', {
      value: clipboard,
      configurable: true,
    });
  }

  async function press(): Promise<void> {
    getButton().click();
    await writeText.mock.results.at(-1)?.value.catch(() => undefined);
    fixture.detectChanges();
  }

  beforeEach(async () => {
    writeText = vi.fn<WriteText>().mockResolvedValue(undefined);
    stubClipboard({ writeText });

    await TestBed.configureTestingModule({
      imports: [HostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    Reflect.deleteProperty(navigator, 'clipboard');
    vi.useRealTimers();
  });

  it('renders a button named by the locale default with the copy icon', () => {
    const button = getButton();

    expect(button.getAttribute('type')).toBe('button');
    expect(button.getAttribute('aria-label')).toBe('Copy');
    expect(button.querySelector('ea-icon-copy')).not.toBeNull();
    expect(button.querySelector('ea-icon-check')).toBeNull();
  });

  it('takes its accessible name from ariaLabel when set', () => {
    host.ariaLabel.set('Copy install command');
    fixture.detectChanges();

    expect(getButton().getAttribute('aria-label')).toBe('Copy install command');
  });

  it('applies the size modifier class', () => {
    host.size.set('lg');
    fixture.detectChanges();

    expect(getButton().classList).toContain('ea-copy-button--lg');
    expect(getButton().classList).toContain('ea-copy-button');
  });

  it('renders an empty polite live region before anything is copied', () => {
    const status = getStatus();

    expect(status.getAttribute('aria-live')).toBe('polite');
    expect(status.textContent?.trim()).toBe('');
  });

  it('copies the value, swaps to the check icon and announces the copy', async () => {
    await press();

    expect(writeText).toHaveBeenCalledWith('npm install @eagami/ui');
    expect(getButton().querySelector('ea-icon-check')).not.toBeNull();
    expect(getButton().querySelector('.ea-copy-button__glyph')?.classList).toContain(
      'ea-copy-button__glyph--hidden',
    );
    expect(getStatus().textContent?.trim()).toBe('Copied');
  });

  it('returns to the copy icon and clears the announcement after a moment', async () => {
    vi.useFakeTimers();
    await press();

    vi.advanceTimersByTime(2000);
    fixture.detectChanges();

    expect(getButton().querySelector('ea-icon-check')).toBeNull();
    expect(getButton().querySelector('.ea-copy-button__glyph')?.classList).not.toContain(
      'ea-copy-button__glyph--hidden',
    );
    expect(getStatus().textContent?.trim()).toBe('');
  });

  it('announces each copy with a new node so a repeat press is read again', async () => {
    await press();
    const first = getStatus().firstElementChild;

    await press();

    const second = getStatus().firstElementChild;
    expect(second).not.toBe(first);
    expect(second?.textContent?.trim()).toBe('Copied');
  });

  it('announces the failure and keeps the copy icon when the clipboard refuses', async () => {
    writeText.mockRejectedValue(new Error('denied'));

    await press();

    expect(getButton().querySelector('ea-icon-check')).toBeNull();
    expect(getStatus().textContent?.trim()).toBe('Could not copy');
  });

  it('announces the failure when the clipboard is unavailable', () => {
    stubClipboard(undefined);

    getButton().click();
    fixture.detectChanges();

    expect(writeText).not.toHaveBeenCalled();
    expect(getStatus().textContent?.trim()).toBe('Could not copy');
  });

  it('shows projected content in place of the copy icon', () => {
    const custom = fixture.nativeElement.querySelector(
      'ea-copy-button.custom button',
    ) as HTMLButtonElement;

    expect(custom.querySelector('.custom-glyph')).not.toBeNull();
    expect(custom.querySelector('ea-icon-copy')).toBeNull();
  });
});
