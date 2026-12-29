import {
  ButtonComponent,
  CheckboxComponent,
  InputComponent,
  PlusIconComponent,
  TooltipDirective,
  TrashIconComponent,
  TreeComponent,
  type TreeNode,
  type TreeSize,
} from '@eagami/ui';
import { PLAYGROUND_KNOBS } from '@eagami/ui-knobs';

import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

import { UI_API } from '@app/data/ui-api.generated';
import { WebI18nService } from '@app/i18n/web-i18n.service';

import { UiComponentDemoLayoutComponent } from '../_layout/ui-component-demo-layout.component';
import {
  ComponentPlaygroundComponent,
  type KnobChange,
} from '../_playground/component-playground.component';
import { injectKnobState } from '../_playground/demo-state';
import { type KnobValue, type PlaygroundKnob, buildKnobs } from '../_playground/knob';
import { dataMember } from '../_playground/snippet';

interface TreeKnobState {
  [key: string]: KnobValue;
  label: string;
  size: TreeSize;
  multiple: boolean;
  disabled: boolean;
  readonly: boolean;
  optional: boolean;
  triggerError: boolean;
  loadingTime: number;
}

const SLUG = 'tree';

/** One node as a line of an outline, belonging to the nearest shallower line above it. */
interface OutlineRow {
  id: number;
  depth: number;
  label: string;
  disabled: boolean;
  /** Holds back what is inside the node until it is opened. */
  onDemand: boolean;
}

const SEED_ROWS: readonly OutlineRow[] = [
  { depth: 0, label: 'src' },
  { depth: 1, label: 'app' },
  { depth: 2, label: 'app.component.ts' },
  { depth: 2, label: 'app.component.html' },
  { depth: 2, label: 'app.routes.ts' },
  { depth: 1, label: 'assets' },
  { depth: 2, label: 'logo.svg' },
  { depth: 2, label: 'favicon.ico' },
  { depth: 1, label: 'main.ts' },
  { depth: 1, label: 'index.html' },
  { depth: 0, label: 'package.json' },
  { depth: 0, label: 'tsconfig.json' },
].map((row, index) => ({
  ...row,
  id: index + 1,
  disabled: false,
  onDemand: row.label === 'assets',
}));
const SEED_EXPANDED = [nodeId(1)];

function nodeId(id: number): string {
  return `node-${id}`;
}

/** How many lines from `start` on sit inside that line, counting itself. */
function branchLength(rows: readonly OutlineRow[], start: number): number {
  const next = rows.findIndex((row, i) => i > start && row.depth <= rows[start].depth);
  return (next === -1 ? rows.length : next) - start;
}

function nest(rows: readonly OutlineRow[], loaded: ReadonlySet<string>): TreeNode[] {
  const nodes: TreeNode[] = [];
  for (let i = 0; i < rows.length;) {
    const length = branchLength(rows, i);
    const { id, label, disabled, onDemand } = rows[i];
    const children = nest(rows.slice(i + 1, i + length), loaded);
    const heldBack = onDemand && !loaded.has(nodeId(id));
    nodes.push({
      id: nodeId(id),
      label,
      ...(disabled && { disabled }),
      ...(heldBack
        ? { hasChildren: true }
        : (children.length > 0 || onDemand) && { children }),
    });
    i += length;
  }
  return nodes;
}

@Component({
  selector: 'web-tree-demo-page',
  templateUrl: './tree-demo-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ButtonComponent,
    CheckboxComponent,
    InputComponent,
    PlusIconComponent,
    ReactiveFormsModule,
    TooltipDirective,
    TrashIconComponent,
    TreeComponent,
    UiComponentDemoLayoutComponent,
    ComponentPlaygroundComponent,
  ],
})
export class TreeDemoPageComponent {
  protected readonly messages = inject(WebI18nService).messages;

  protected readonly slug = SLUG;
  protected readonly knobs: PlaygroundKnob[] = [
    ...buildKnobs(PLAYGROUND_KNOBS['tree'], UI_API[SLUG]),
    // demoOnly: how long the demo's stand-in for a server takes
    {
      name: 'loadingTime',
      control: 'number',
      options: [],
      default: 1200,
      min: 0,
      max: 10000,
      maxLength: 5,
      demoOnly: true,
    },
  ];
  protected readonly state = injectKnobState<TreeKnobState>(
    SLUG,
    this.knobs,
    PLAYGROUND_KNOBS['tree'],
  );

  protected readonly extraAttributes = ['[nodes]="nodes"'];

  private nextId = SEED_ROWS.length + 1;
  protected readonly rows = signal<readonly OutlineRow[]>(SEED_ROWS);
  protected readonly expanded = signal<readonly string[]>(SEED_EXPANDED);
  private readonly loaded = signal<ReadonlySet<string>>(new Set());
  private readonly requests = new Set<ReturnType<typeof setTimeout>>();
  protected readonly nodes = computed(() => nest(this.rows(), this.loaded()));
  protected readonly nodesSnippet = computed(() => dataMember('nodes', this.nodes()));

  protected readonly control = new FormControl<string | readonly string[] | null>(null, {
    validators: () => (this.state().triggerError ? { required: true } : null),
  });

  // File paths are universal proper nouns, so this stays untranslated
  constructor() {
    inject(DestroyRef).onDestroy(() => this.dropRequests());

    // The demo-only `triggerError` knob forces a validation error for as long
    // as it stays on, so the localized message persists whichever node is picked.
    effect(() => {
      if (this.state().disabled) {
        this.control.disable({ emitEvent: false });
      } else {
        this.control.enable({ emitEvent: false });
      }
      this.control.updateValueAndValidity({ emitEvent: false });
      if (this.state().triggerError) {
        this.control.markAsTouched();
      } else {
        this.control.markAsUntouched();
      }
    });
  }

  protected onKnob({ name, value }: KnobChange): void {
    this.state.update(current => ({ ...current, [name]: value }) as TreeKnobState);
    // One selected id and a list of ticked ones are different values
    if (name === 'multiple') {
      this.control.reset();
    }
  }

  protected reset(): void {
    this.nextId = SEED_ROWS.length + 1;
    this.dropRequests();
    this.loaded.set(new Set());
    this.rows.set(SEED_ROWS);
    this.expanded.set(SEED_EXPANDED);
    this.control.reset();
    this.state.reset();
  }

  // Stands in for a request to a server
  protected fetchChildren({ id }: TreeNode): void {
    const request = setTimeout(() => {
      this.requests.delete(request);
      this.loaded.update(ids => new Set([...ids, id]));
    }, this.state().loadingTime);
    this.requests.add(request);
  }

  private dropRequests(): void {
    this.requests.forEach(clearTimeout);
    this.requests.clear();
  }

  protected setOnDemand(id: number, onDemand: boolean): void {
    this.expanded.update(ids => ids.filter(expanded => expanded !== nodeId(id)));
    this.loaded.update(ids => new Set([...ids].filter(loaded => loaded !== nodeId(id))));
    this.updateRow(id, { onDemand });
  }

  protected updateRow(id: number, patch: Partial<OutlineRow>): void {
    this.rows.update(rows =>
      rows.map(row => (row.id === id ? { ...row, ...patch } : row)),
    );
  }

  protected addRow(): void {
    this.rows.update(rows => [...rows, this.newRow(0)]);
  }

  // Goes last inside the node, which opens to show it
  protected addInside(index: number): void {
    const parent = this.rows()[index];
    const end = index + branchLength(this.rows(), index);
    this.rows.update(rows => [
      ...rows.slice(0, end),
      this.newRow(parent.depth + 1),
      ...rows.slice(end),
    ]);
    this.expanded.update(ids => [...new Set([...ids, nodeId(parent.id)])]);
  }

  // Takes everything inside the node with it
  protected removeRow(index: number): void {
    const end = index + branchLength(this.rows(), index);
    this.rows.update(rows => [...rows.slice(0, index), ...rows.slice(end)]);
  }

  private newRow(depth: number): OutlineRow {
    const label = this.messages().ui.component.common.newItem;
    return { id: this.nextId++, depth, label, disabled: false, onDemand: false };
  }
}
