import {
  ButtonComponent,
  type ToastPosition,
  ToastService,
  type ToastSize,
  type ToastText,
  type ToastVariant,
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
import { type DemoRowField, DemoRows } from '../_playground/demo-rows';
import { DemoRowsEditorComponent } from '../_playground/demo-rows-editor.component';
import { injectKnobState } from '../_playground/demo-state';
import { ICON_NONE, iconComponentForSlug, iconKnob } from '../_playground/icon-knob';
import { type PlaygroundKnob, buildKnobs } from '../_playground/knob';
import { quoted } from '../_playground/snippet';
import { demoTextKnob } from '../_playground/text-knob';

const SLUG = 'toast';

// Sentinel that keeps each variant's own icon (the service's default behaviour)
const VARIANT_ICON = 'variant-default';

interface SegmentRow {
  text: string;
  strong: boolean;
}

@Component({
  selector: 'web-toast-demo-page',
  templateUrl: './toast-demo-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ButtonComponent,
    UiComponentDemoLayoutComponent,
    ComponentPlaygroundComponent,
    DemoRowsEditorComponent,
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

  protected readonly segments = new DemoRows<SegmentRow>(
    () => {
      const m = this.messages().ui.component.demos.toast;
      return [
        { text: m.movedSegment, strong: false },
        { text: m.roadmapSegment, strong: true },
        { text: m.toSegment, strong: false },
        { text: m.archivedSegment, strong: true },
      ];
    },
    () => ({ text: this.messages().ui.component.demos.toast.newSegment, strong: false }),
  );

  protected readonly segmentFields = computed<readonly DemoRowField<SegmentRow>[]>(() => {
    const common = this.messages().ui.component.common;
    return [
      { key: 'text', label: common.segmentText, wide: true },
      { key: 'strong', label: common.emphasized, control: 'checkbox' },
    ];
  });

  /** The `show()` call behind the preview; the outlet markup alone never shows a toast. */
  protected readonly serviceSnippet = computed(() => {
    const rows = this.segments
      .items()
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

  // Segments run together with nothing between them, so any spacing is part of
  // a segment's own text
  private messageText(): ToastText {
    return this.segments.items().map(({ text, strong }) => ({ text, strong }));
  }
}
