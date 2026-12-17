import {
  ButtonComponent,
  CheckboxComponent,
  InputComponent,
  PlusIconComponent,
  type ToastPosition,
  ToastService,
  type ToastSize,
  type ToastText,
  type ToastVariant,
  TooltipDirective,
  TrashIconComponent,
} from '@eagami/ui';
import { PLAYGROUND_KNOBS } from '@eagami/ui-knobs';

import {
  ChangeDetectionStrategy,
  Component,
  type OnDestroy,
  computed,
  effect,
  inject,
} from '@angular/core';

import { UI_API } from '@app/data/ui-api.generated';
import { WebI18nService } from '@app/i18n/web-i18n.service';
import { ToastOutletService } from '@app/services/toast-outlet.service';

import { UiComponentDemoLayoutComponent } from '../_layout/ui-component-demo-layout.component';
import {
  ComponentPlaygroundComponent,
  type KnobChange,
} from '../_playground/component-playground.component';
import { demoState, injectKnobState } from '../_playground/demo-state';
import { ICON_NONE, iconComponentForSlug, iconKnob } from '../_playground/icon-knob';
import { type PlaygroundKnob, buildKnobs } from '../_playground/knob';
import { quoted } from '../_playground/snippet';
import { demoTextKnob } from '../_playground/text-knob';

const SLUG = 'toast';

// Sentinel that keeps each variant's own icon (the service's default behaviour)
const VARIANT_ICON = 'variant-default';

interface MessageSegmentModel {
  id: number;
  text: string;
  strong: boolean;
}

@Component({
  selector: 'web-toast-demo-page',
  templateUrl: './toast-demo-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ButtonComponent,
    CheckboxComponent,
    InputComponent,
    PlusIconComponent,
    TooltipDirective,
    TrashIconComponent,
    UiComponentDemoLayoutComponent,
    ComponentPlaygroundComponent,
  ],
})
export class ToastDemoPageComponent implements OnDestroy {
  private readonly toastService = inject(ToastService);
  private readonly toastOutlet = inject(ToastOutletService);
  protected readonly messages = inject(WebI18nService).messages;

  protected readonly slug = SLUG;
  protected readonly knobs: PlaygroundKnob[] = [
    ...buildKnobs(PLAYGROUND_KNOBS.toast, UI_API[SLUG]),
    // demoOnly: the title, action and icon are ToastService.show() arguments, not
    // <ea-toast> inputs, so they must stay out of the generated snippet
    demoTextKnob('title'),
    demoTextKnob('action'),
    iconKnob(
      [
        'bell',
        'heart',
        'star',
        'zap',
        'gift',
        'mail',
        'download',
        'trash-2',
        'shield',
        'rocket',
      ],
      { extraOptions: [VARIANT_ICON], default: VARIANT_ICON, demoOnly: true },
    ),
  ];
  protected readonly state = injectKnobState(
    SLUG,
    this.knobs,
    PLAYGROUND_KNOBS.toast,
    ({ ui }) => ({
      title: ui.component.demos.toast.title,
      action: ui.component.demos.toast.action,
    }),
  );

  private nextId = 1;
  protected readonly segments = demoState<MessageSegmentModel[]>(() =>
    this.seedSegments(),
  );

  /** The `show()` call behind the preview; the outlet markup alone never shows a toast. */
  protected readonly serviceSnippet = computed(() => {
    const rows = this.segments()
      .map(
        ({ text, strong }) =>
          `    { text: ${quoted(text)}${strong ? ', strong: true' : ''} },`,
      )
      .join('\n');
    const message = rows ? `[\n${rows}\n  ]` : '[]';
    const title = this.state()['title'] as string;
    const action = this.state()['action'] as string;
    const entries = [
      title && `    title: ${quoted(title)},`,
      action && `    action: { label: ${quoted(action)}, onClick: () => undo() },`,
    ].filter(Boolean);
    const options = entries.length ? `,\n  {\n${entries.join('\n')}\n  }` : '';
    return `toastService.show(\n  ${message}${options},\n);`;
  });

  // The single docs-section outlet lives in the shell; mirror the knobs onto it
  // so the playground can move and declutter the stack without a second outlet.
  constructor() {
    effect(() => {
      const current = this.state();
      this.toastOutlet.position.set(current['position'] as ToastPosition);
      this.toastOutlet.size.set(current['size'] as ToastSize);
      this.toastOutlet.dismissible.set(current['dismissible'] as boolean);
    });
  }

  ngOnDestroy(): void {
    this.toastOutlet.reset();
  }

  protected showToast(variant: ToastVariant): void {
    const slug = this.state()['icon'] as string;
    const action = this.state()['action'] as string;
    this.toastService.show(this.messageText(), {
      title: (this.state()['title'] as string) || undefined,
      variant,
      icon:
        slug === VARIANT_ICON
          ? undefined
          : slug === ICON_NONE
            ? null
            : iconComponentForSlug(slug),
      action: action
        ? { label: action, onClick: () => this.confirmAction(action) }
        : undefined,
    });
  }

  private confirmAction(label: string): void {
    this.toastService.success(
      this.messages().ui.component.demos.toast.actionPressed(label),
    );
  }

  protected onDirection(direction: 'ltr' | 'rtl'): void {
    this.toastOutlet.setDirection(direction);
  }

  protected onKnob({ name, value }: KnobChange): void {
    this.state.update(current => ({ ...current, [name]: value }));
  }

  protected reset(): void {
    this.state.reset();
    this.segments.reset();
  }

  protected addSegment(): void {
    this.segments.update(segments => [
      ...segments,
      {
        id: this.nextId++,
        text: this.messages().ui.component.demos.toast.newSegment,
        strong: false,
      },
    ]);
  }

  protected removeSegment(id: number): void {
    this.segments.update(segments => segments.filter(segment => segment.id !== id));
  }

  protected updateSegment(id: number, patch: Partial<MessageSegmentModel>): void {
    this.segments.update(segments =>
      segments.map(segment => (segment.id === id ? { ...segment, ...patch } : segment)),
    );
  }

  // Segments run together with nothing between them, so any spacing is part of
  // a segment's own text
  private messageText(): ToastText {
    return this.segments().map(({ text, strong }) => ({ text, strong }));
  }

  private seedSegments(): MessageSegmentModel[] {
    this.nextId = 1;
    const m = this.messages().ui.component.demos.toast;
    return [
      { text: m.movedSegment, strong: false },
      { text: m.roadmapSegment, strong: true },
      { text: m.toSegment, strong: false },
      { text: m.archivedSegment, strong: true },
    ].map(segment => ({ ...segment, id: this.nextId++ }));
  }
}
