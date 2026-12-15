import {
  AvatarComponent,
  AvatarGroupComponent,
  type AvatarShape,
  type AvatarSize,
} from '@eagami/ui';
import { PLAYGROUND_KNOBS } from '@eagami/ui-knobs';

import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';

import { UI_API } from '@app/data/ui-api.generated';
import { WebI18nService } from '@app/i18n/web-i18n.service';

import { UiComponentDemoLayoutComponent } from '../_layout/ui-component-demo-layout.component';
import {
  ComponentPlaygroundComponent,
  type KnobChange,
} from '../_playground/component-playground.component';
import { type DemoRowField, DemoRows } from '../_playground/demo-rows';
import { DemoRowsEditorComponent } from '../_playground/demo-rows-editor.component';
import {
  type KnobValue,
  buildKnobs,
  initialKnobState,
  injectKnobDefaults,
} from '../_playground/knob';
import { childElement } from '../_playground/snippet';

interface AvatarGroupKnobState {
  // Index signature lets this typed state satisfy the playground's generic
  // KnobState input; the explicit fields below still drive checked bindings.
  [key: string]: KnobValue;
  ariaLabel: string;
  size: AvatarSize;
  shape: AvatarShape;
  max: number;
}

interface AvatarRow {
  initials: string;
  alt: string;
  src: string;
}

const SLUG = 'avatar-group';

// Made-up people, whose names read the same in every locale, some with a stock photo
const SEED_AVATARS: readonly AvatarRow[] = [
  { initials: 'AK', alt: 'Alex Kim', src: stockPhoto(45) },
  { initials: 'BL', alt: 'Blake Lowe', src: '' },
  { initials: 'CM', alt: 'Casey Moss', src: stockPhoto(59) },
  { initials: 'DN', alt: 'Dana Novak', src: stockPhoto(60) },
  { initials: 'EO', alt: 'Ellis Okoro', src: '' },
];

function stockPhoto(image: number): string {
  return `https://i.pravatar.cc/150?img=${image}`;
}

// Carries on from the samples' initials: FP, GQ, HR and so on
function newAvatar(id: number): AvatarRow {
  const letter = (index: number) => String.fromCharCode(65 + (index % 26));
  return { initials: letter(id - 1) + letter(id + 9), alt: '', src: '' };
}

@Component({
  selector: 'web-avatar-group-demo-page',
  templateUrl: './avatar-group-demo-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    AvatarComponent,
    AvatarGroupComponent,
    UiComponentDemoLayoutComponent,
    ComponentPlaygroundComponent,
    DemoRowsEditorComponent,
  ],
})
export class AvatarGroupDemoPageComponent {
  private readonly messages = inject(WebI18nService).messages;

  protected readonly slug = SLUG;
  private readonly knobDefaults = injectKnobDefaults(SLUG);
  protected readonly knobs = buildKnobs(PLAYGROUND_KNOBS[SLUG], UI_API[SLUG]);
  protected readonly state = signal<AvatarGroupKnobState>(this.initialState());

  protected readonly avatars = new DemoRows<AvatarRow>(() => SEED_AVATARS, newAvatar);

  protected readonly avatarFields = computed<readonly DemoRowField<AvatarRow>[]>(() => {
    const common = this.messages().ui.component.common;
    return [
      { key: 'initials', label: common.initials },
      { key: 'alt', label: common.altText, wide: true },
      { key: 'src', label: common.imageSource, wide: true },
    ];
  });

  protected readonly childMarkup = computed(() =>
    this.avatars
      .items()
      .map(({ initials, alt, src }) =>
        childElement('ea-avatar', [
          initials && `initials="${initials}"`,
          alt && `alt="${alt}"`,
          src && `src="${src}"`,
        ]),
      )
      .join('\n'),
  );

  protected onKnob({ name, value }: KnobChange): void {
    // The control panel is keyed by string; one cast bridges it back to the
    // statically typed state that keeps the live bindings checked.
    this.state.update(current => ({ ...current, [name]: value }) as AvatarGroupKnobState);
  }

  protected reset(): void {
    this.state.set(this.initialState());
    this.avatars.reset();
  }

  private initialState(): AvatarGroupKnobState {
    return initialKnobState(
      this.knobs,
      PLAYGROUND_KNOBS[SLUG],
      this.knobDefaults,
    ) as AvatarGroupKnobState;
  }
}
