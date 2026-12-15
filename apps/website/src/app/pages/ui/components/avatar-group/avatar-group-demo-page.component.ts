import {
  AvatarComponent,
  AvatarGroupComponent,
  type AvatarShape,
  type AvatarSize,
} from '@eagami/ui';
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

interface AvatarGroupKnobState {
  // Index signature lets this typed state satisfy the playground's generic
  // KnobState input; the explicit fields below still drive checked bindings.
  [key: string]: KnobValue;
  ariaLabel: string;
  size: AvatarSize;
  shape: AvatarShape;
  max: number;
}

const SLUG = 'avatar-group';

@Component({
  selector: 'web-avatar-group-demo-page',
  templateUrl: './avatar-group-demo-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    AvatarComponent,
    AvatarGroupComponent,
    UiComponentDemoLayoutComponent,
    ComponentPlaygroundComponent,
  ],
})
export class AvatarGroupDemoPageComponent {
  protected readonly slug = SLUG;
  private readonly knobDefaults = injectKnobDefaults(SLUG);
  protected readonly knobs = buildKnobs(PLAYGROUND_KNOBS[SLUG], UI_API[SLUG]);
  protected readonly state = signal<AvatarGroupKnobState>(this.initialState());

  // Initials stand in for people, so they read the same in every locale
  protected readonly initials = ['AK', 'BL', 'CM', 'DN', 'EO'];

  protected readonly childMarkup = '<ea-avatar initials="AK" />';

  protected onKnob({ name, value }: KnobChange): void {
    // The control panel is keyed by string; one cast bridges it back to the
    // statically typed state that keeps the live bindings checked.
    this.state.update(current => ({ ...current, [name]: value }) as AvatarGroupKnobState);
  }

  protected reset(): void {
    this.state.set(this.initialState());
  }

  private initialState(): AvatarGroupKnobState {
    return initialKnobState(
      this.knobs,
      PLAYGROUND_KNOBS[SLUG],
      this.knobDefaults,
    ) as AvatarGroupKnobState;
  }
}
