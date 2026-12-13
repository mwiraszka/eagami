import { CopyButtonComponent, type CopyButtonSize } from '@eagami/ui';
import { PLAYGROUND_KNOBS } from '@eagami/ui-knobs';

import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

import { UI_API } from '@app/data/ui-api.generated';

import { UiComponentDemoLayoutComponent } from '../_layout/ui-component-demo-layout.component';
import {
  ComponentPlaygroundComponent,
  type KnobChange,
} from '../_playground/component-playground.component';
import {
  type KnobValue,
  buildKnobs,
  initialKnobState,
  injectKnobDefaults,
} from '../_playground/knob';

interface CopyButtonKnobState {
  // Index signature lets this typed state satisfy the playground's generic
  // KnobState input; the explicit fields below still drive checked bindings.
  [key: string]: KnobValue;
  value: string;
  size: CopyButtonSize;
  ariaLabel: string;
}

const SLUG = 'copy-button';

@Component({
  selector: 'web-copy-button-demo-page',
  templateUrl: './copy-button-demo-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CopyButtonComponent,
    UiComponentDemoLayoutComponent,
    ComponentPlaygroundComponent,
  ],
})
export class CopyButtonDemoPageComponent {
  protected readonly slug = SLUG;
  private readonly knobDefaults = injectKnobDefaults(SLUG);
  protected readonly knobs = buildKnobs(PLAYGROUND_KNOBS[SLUG], UI_API[SLUG]);
  protected readonly state = signal<CopyButtonKnobState>(
    initialKnobState(
      this.knobs,
      PLAYGROUND_KNOBS[SLUG],
      this.knobDefaults,
    ) as CopyButtonKnobState,
  );

  protected onKnob({ name, value }: KnobChange): void {
    // The control panel is keyed by string; one cast bridges it back to the
    // statically typed state that keeps the live <ea-copy-button> bindings checked.
    this.state.update(current => ({ ...current, [name]: value }) as CopyButtonKnobState);
  }

  protected reset(): void {
    this.state.set(
      initialKnobState(
        this.knobs,
        PLAYGROUND_KNOBS[SLUG],
        this.knobDefaults,
      ) as CopyButtonKnobState,
    );
  }
}
