import { Component, signal } from '@angular/core';
import { type ComponentFixture, TestBed } from '@angular/core/testing';

import { StepComponent } from './step.component';
import { StepperComponent } from './stepper.component';

@Component({
  template: `
    <ea-stepper
      [activeStep]="activeStep()"
      [linear]="linear()"
      [orientation]="orientation()"
      [disabled]="disabled()"
      (changed)="onChanged($event)">
      <ea-step
        label="One"
        [completed]="step1Completed()"
        >Step one body</ea-step
      >
      <ea-step
        label="Two"
        [completed]="step2Completed()"
        [optional]="step2Optional()"
        [errorMsg]="step2Error()">
        Step two body
      </ea-step>
      <ea-step
        label="Three"
        [disabled]="step3Disabled()"
        [errorMsg]="step3Error()"
        >Step three body</ea-step
      >
    </ea-stepper>
  `,
  imports: [StepperComponent, StepComponent],
})
class HostComponent {
  activeStep = signal(0);
  linear = signal(false);
  orientation = signal<'horizontal' | 'vertical'>('horizontal');
  disabled = signal(false);
  step1Completed = signal(false);
  step2Completed = signal(false);
  step2Optional = signal(false);
  step3Disabled = signal(false);
  step2Error = signal<string | null>(null);
  step3Error = signal<string | null>(null);
  changedEvents: number[] = [];

  onChanged(index: number): void {
    this.changedEvents.push(index);
  }
}

describe('StepperComponent', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;

  function getButtons(): HTMLButtonElement[] {
    return Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll<HTMLButtonElement>(
        '.ea-stepper__button',
      ),
    );
  }

  function getActivePanel(): HTMLElement | null {
    return fixture.nativeElement.querySelector('.ea-step__panel');
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
  });

  describe('Rendering', () => {
    it('renders a button per step', () => {
      expect(getButtons().length).toBe(3);
    });

    it('marks the first step active by default', () => {
      const buttons = getButtons();
      expect(buttons[0].classList).toContain('ea-stepper__button--active');
      expect(buttons[1].classList).not.toContain('ea-stepper__button--active');
    });

    it('shows the active step body', () => {
      const panel = getActivePanel();
      expect(panel).toBeTruthy();
      expect(panel!.textContent).toContain('Step one body');
    });

    it('renders connectors between steps', () => {
      const connectors = fixture.nativeElement.querySelectorAll('.ea-stepper__connector');
      expect(connectors.length).toBe(2);
    });

    it('renders the optional marker when a step is optional', () => {
      host.step2Optional.set(true);
      fixture.detectChanges();

      const optional = fixture.nativeElement.querySelector('.ea-stepper__optional');
      expect(optional.textContent).toContain('optional');
    });

    it('renders a check icon on completed steps', () => {
      host.step1Completed.set(true);
      fixture.detectChanges();

      const buttons = getButtons();
      const check = buttons[0].querySelector('ea-icon-check');
      expect(check).toBeTruthy();
      expect(buttons[0].classList).toContain('ea-stepper__button--completed');
    });
  });

  describe('Step errors', () => {
    function status(): string | undefined {
      return fixture.nativeElement.querySelector('[role="status"]').textContent.trim();
    }

    it('shows an error icon and the message in place of the number', () => {
      host.step2Error.set('Enter a name');
      fixture.detectChanges();

      const button = getButtons()[1];
      expect(button.classList).toContain('ea-stepper__button--error');
      expect(button.querySelector('ea-icon-exclamation-mark')).toBeTruthy();
      expect(button.querySelector('.ea-stepper__circle')!.textContent!.trim()).toBe('');
      expect(button.textContent!.replace(/\s+/g, ' ')).toContain('error: Enter a name');
    });

    it('takes precedence over completed', () => {
      host.step2Completed.set(true);
      host.step2Error.set('Enter a name');
      fixture.detectChanges();

      const button = getButtons()[1];
      expect(button.classList).not.toContain('ea-stepper__button--completed');
      expect(button.querySelector('ea-icon-check')).toBeNull();
      expect(button.textContent).not.toContain('completed');
    });

    it('goes back to the completed state once the error clears', () => {
      host.step2Completed.set(true);
      host.step2Error.set('Enter a name');
      fixture.detectChanges();

      host.step2Error.set(null);
      fixture.detectChanges();

      const button = getButtons()[1];
      expect(button.classList).not.toContain('ea-stepper__button--error');
      expect(button.classList).toContain('ea-stepper__button--completed');
      expect(status()).toBe('');
    });

    it('treats an empty message as no error', () => {
      host.step2Error.set('');
      fixture.detectChanges();

      expect(getButtons()[1].classList).not.toContain('ea-stepper__button--error');
    });

    it('announces every error that appears at once', () => {
      host.step2Error.set('Enter a name');
      host.step3Error.set('Accept the terms');
      fixture.detectChanges();

      expect(status()).toBe('Two, error: Enter a name; Three, error: Accept the terms');
    });

    it('announces only the errors that are new or reworded', () => {
      host.step2Error.set('Enter a name');
      fixture.detectChanges();

      host.step3Error.set('Accept the terms');
      fixture.detectChanges();
      expect(status()).toBe('Three, error: Accept the terms');

      host.step2Error.set('Name is too long');
      fixture.detectChanges();
      expect(status()).toBe('Two, error: Name is too long');
    });

    it('stays quiet about the remaining errors when one is fixed', () => {
      host.step2Error.set('Enter a name');
      host.step3Error.set('Accept the terms');
      fixture.detectChanges();

      host.step3Error.set(null);
      fixture.detectChanges();

      expect(status()).toBe('');
    });

    it('leaves the step reachable', () => {
      host.step2Error.set('Enter a name');
      fixture.detectChanges();

      getButtons()[1].click();

      expect(host.changedEvents).toEqual([1]);
    });
  });

  describe('Navigation', () => {
    it('changes active step on click', () => {
      getButtons()[1].click();
      fixture.detectChanges();

      const buttons = getButtons();
      expect(buttons[1].classList).toContain('ea-stepper__button--active');
      expect(getActivePanel()!.textContent).toContain('Step two body');
    });

    it('emits changed with the new index', () => {
      getButtons()[2].click();

      expect(host.changedEvents).toEqual([2]);
    });

    it('does not emit when clicking the already-active step', () => {
      getButtons()[0].click();

      expect(host.changedEvents).toEqual([]);
    });

    it('disables a step when its disabled input is true', () => {
      host.step3Disabled.set(true);
      fixture.detectChanges();

      const buttons = getButtons();
      expect(buttons[2].disabled).toBe(true);

      buttons[2].click();

      expect(host.changedEvents).toEqual([]);
    });
  });

  describe('Linear mode', () => {
    beforeEach(() => {
      host.linear.set(true);
      fixture.detectChanges();
    });

    it('blocks navigation to later steps until earlier ones are completed', () => {
      // step 0 is active; step 1 isn't completed, so step 2 isn't reachable
      const buttons = getButtons();
      expect(buttons[2].disabled).toBe(true);

      buttons[2].click();
      expect(host.changedEvents).toEqual([]);
    });

    it('allows skipping optional steps', () => {
      host.step1Completed.set(true);
      host.step2Optional.set(true);
      fixture.detectChanges();

      // step 1 completed and step 2 optional, so step 2 (index 2, "Three") is reachable
      const buttons = getButtons();
      expect(buttons[2].disabled).toBe(false);
    });

    it('unblocks the next step when the current is completed', () => {
      host.step1Completed.set(true);
      fixture.detectChanges();

      const buttons = getButtons();
      expect(buttons[1].disabled).toBe(false);
      buttons[1].click();

      expect(host.changedEvents).toEqual([1]);
    });
  });

  describe('Keyboard navigation', () => {
    function dispatchKey(key: string): void {
      const list = fixture.nativeElement.querySelector('.ea-stepper__list');
      list.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
      fixture.detectChanges();
    }

    it('moves forward on ArrowRight', () => {
      dispatchKey('ArrowRight');

      expect(host.changedEvents).toEqual([1]);
    });

    it('moves backward on ArrowLeft', () => {
      host.activeStep.set(2);
      fixture.detectChanges();

      dispatchKey('ArrowLeft');

      expect(host.changedEvents).toEqual([1]);
    });

    it('walks with ArrowDown / ArrowUp when vertical', () => {
      host.orientation.set('vertical');
      fixture.detectChanges();

      dispatchKey('ArrowDown');
      dispatchKey('ArrowDown');
      dispatchKey('ArrowUp');

      expect(host.changedEvents).toEqual([1, 2, 1]);
    });

    it('ignores the horizontal arrows when vertical', () => {
      host.orientation.set('vertical');
      fixture.detectChanges();

      dispatchKey('ArrowRight');

      expect(host.changedEvents).toEqual([]);
    });

    it('jumps to first / last reachable on Home / End', () => {
      host.activeStep.set(1);
      fixture.detectChanges();

      dispatchKey('Home');
      dispatchKey('End');

      expect(host.changedEvents).toEqual([0, 2]);
    });
  });

  describe('Orientation', () => {
    it('lays out horizontally by default', () => {
      const stepper = fixture.nativeElement.querySelector('.ea-stepper');
      const list = fixture.nativeElement.querySelector('.ea-stepper__list');

      expect(stepper.classList).toContain('ea-stepper--horizontal');
      expect(list.getAttribute('aria-orientation')).toBe('horizontal');
    });

    it('marks the tablist vertical when stacked', () => {
      host.orientation.set('vertical');
      fixture.detectChanges();

      const stepper = fixture.nativeElement.querySelector('.ea-stepper');
      const list = fixture.nativeElement.querySelector('.ea-stepper__list');

      expect(stepper.classList).toContain('ea-stepper--vertical');
      expect(list.getAttribute('aria-orientation')).toBe('vertical');
    });
  });

  describe('Disabled stepper', () => {
    beforeEach(() => {
      host.disabled.set(true);
      fixture.detectChanges();
    });

    it('disables every step button when the stepper itself is disabled', () => {
      const buttons = getButtons();
      buttons.forEach(b => expect(b.disabled).toBe(true));
    });

    it('ignores click navigation when disabled', () => {
      getButtons()[1].click();

      expect(host.changedEvents).toEqual([]);
    });
  });
});

@Component({
  template: `
    <ea-stepper [(activeStep)]="activeStep">
      <ea-step label="One">
        <ea-stepper>
          <ea-step label="Inner">Inner body</ea-step>
        </ea-stepper>
      </ea-step>
      @if (showMiddle()) {
        <ea-step label="Middle">Middle body</ea-step>
      }
      <ea-step label="Last">Last body</ea-step>
    </ea-stepper>
  `,
  imports: [StepperComponent, StepComponent],
})
class ChangingStepsHostComponent {
  activeStep = signal(0);
  showMiddle = signal(false);
}

describe('StepperComponent with changing steps', () => {
  let fixture: ComponentFixture<ChangingStepsHostComponent>;
  let host: ChangingStepsHostComponent;

  function getLists(): HTMLElement[] {
    return Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll<HTMLElement>(
        '.ea-stepper__list',
      ),
    );
  }

  function texts(list: HTMLElement, selector: string): (string | undefined)[] {
    return Array.from(list.querySelectorAll(selector), el => el.textContent?.trim());
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChangingStepsHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ChangingStepsHostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('numbers a step added later where it sits in the template', () => {
    host.showMiddle.set(true);
    fixture.detectChanges();

    const outer = getLists()[0];

    expect(texts(outer, '.ea-stepper__label')).toEqual(['One', 'Middle', 'Last']);
    expect(texts(outer, '.ea-stepper__circle')).toEqual(['1', '2', '3']);
  });

  it('shows the body of a step added later when its button is clicked', () => {
    host.showMiddle.set(true);
    fixture.detectChanges();

    getLists()[0].querySelectorAll<HTMLButtonElement>('.ea-stepper__button')[1].click();
    fixture.detectChanges();

    expect(host.activeStep()).toBe(1);
    expect(
      (fixture.nativeElement as HTMLElement).textContent?.includes('Middle body'),
    ).toBe(true);
  });

  it("leaves a nested stepper's steps out of the outer step list", () => {
    const [outer, inner] = getLists();

    expect(texts(outer, '.ea-stepper__label')).toEqual(['One', 'Last']);
    expect(texts(inner, '.ea-stepper__label')).toEqual(['Inner']);
  });
});
