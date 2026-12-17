import { TagComponent, type TagSize, type TagTooltip, type TagVariant } from '@eagami/ui';
import { PLAYGROUND_KNOBS } from '@eagami/ui-knobs';

import { ChangeDetectionStrategy, Component, computed } from '@angular/core';

import { UI_API } from '@app/data/ui-api.generated';

import { UiComponentDemoLayoutComponent } from '../_layout/ui-component-demo-layout.component';
import {
  ComponentPlaygroundComponent,
  type KnobChange,
} from '../_playground/component-playground.component';
import { injectKnobState } from '../_playground/demo-state';
import { iconComponentForSlug, iconKnob } from '../_playground/icon-knob';
import { type KnobValue, buildKnobs } from '../_playground/knob';
import { textKnob } from '../_playground/text-knob';

interface TagKnobState {
  // Index signature lets this typed state satisfy the playground's generic
  // KnobState input; the explicit fields below still drive checked bindings.
  [key: string]: KnobValue;
  text: string;
  variant: TagVariant;
  size: TagSize;
  icon: string;
  maxWidth: string;
  color: string;
  ink: string;
  tooltip: TagTooltip;
  removable: boolean;
  disabled: boolean;
  uppercase: boolean;
  removeLabel: string;
}

const SLUG = 'tag';

@Component({
  selector: 'web-tag-demo-page',
  templateUrl: './tag-demo-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TagComponent, UiComponentDemoLayoutComponent, ComponentPlaygroundComponent],
})
export class TagDemoPageComponent {
  protected readonly slug = SLUG;
  protected readonly knobs = [
    textKnob('Eagami'),
    ...buildKnobs(PLAYGROUND_KNOBS.tag, UI_API[SLUG]),
    iconKnob([
      'tag',
      'star',
      'moon',
      'sun',
      'globe',
      'heart',
      'bell',
      'map-pin',
      'code',
      'zap',
    ]),
  ];
  protected readonly state = injectKnobState<TagKnobState>(
    SLUG,
    this.knobs,
    PLAYGROUND_KNOBS.tag,
  );
  protected readonly iconComponent = computed(() =>
    iconComponentForSlug(this.state().icon),
  );

  protected onKnob({ name, value }: KnobChange): void {
    // The control panel is keyed by string; one cast bridges it back to the
    // statically typed state that keeps the live <ea-tag> bindings checked.
    this.state.update(current => ({ ...current, [name]: value }) as TagKnobState);
  }

  protected reset(): void {
    this.state.reset();
  }
}
