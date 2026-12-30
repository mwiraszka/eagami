import type { Meta, StoryObj } from '@storybook/angular';

import { TreeComponent } from './tree.component';
import { TREE_KNOBS } from './tree.component.knobs';
import type { TreeNode } from './tree.types';

const FILE_TREE: TreeNode[] = [
  {
    id: 'src',
    label: 'src',
    children: [
      {
        id: 'app',
        label: 'app',
        children: [
          { id: 'app.component.ts', label: 'app.component.ts' },
          { id: 'app.component.html', label: 'app.component.html' },
          { id: 'app.routes.ts', label: 'app.routes.ts' },
        ],
      },
      {
        id: 'assets',
        label: 'assets',
        children: [
          { id: 'logo.svg', label: 'logo.svg' },
          { id: 'favicon.ico', label: 'favicon.ico' },
        ],
      },
      { id: 'main.ts', label: 'main.ts' },
      { id: 'index.html', label: 'index.html' },
    ],
  },
  {
    id: 'package.json',
    label: 'package.json',
  },
  {
    id: 'tsconfig.json',
    label: 'tsconfig.json',
  },
];

const meta: Meta<TreeComponent> = {
  title: 'Components/Tree',
  component: TreeComponent,
  tags: ['autodocs'],
  argTypes: TREE_KNOBS.argTypes,
  args: {
    ...TREE_KNOBS.args,
    nodes: FILE_TREE,
  },
};

export default meta;
type Story = StoryObj<TreeComponent>;

export const Playground: Story = {
  render: args => ({
    props: { ...args, expandedIds: ['src'] },
    template: `
      <ea-tree
        class="story-medium"
        [nodes]="nodes"
        [expandedIds]="expandedIds"
        [label]="label"
        [optional]="optional"
        [size]="size"
        [multiple]="multiple"
        [selectionStyle]="selectionStyle"
        [disabled]="disabled"
        [readonly]="readonly" />
    `,
  }),
};

export const WithHintAndError: Story = {
  render: args => ({
    props: args,
    template: `
      <div class="story-stack story-medium">
        <ea-tree
          label="Entry file"
          hint="Pick the file the build starts from."
          [nodes]="nodes" />
        <ea-tree
          label="Entry file"
          errorMsg="Choose a file to continue."
          [required]="true"
          [nodes]="nodes" />
      </div>
    `,
  }),
};

export const Multiple: Story = {
  render: args => ({
    props: {
      ...args,
      expandedIds: ['src', 'app'],
      selectedIds: ['app.routes.ts', 'assets'],
    },
    template: `
      <ea-tree
        class="story-medium"
        label="Files to include"
        [multiple]="true"
        [nodes]="nodes"
        [selectedIds]="selectedIds"
        [expandedIds]="expandedIds" />
    `,
  }),
};

export const MultipleHighlighted: Story = {
  render: args => ({
    props: {
      ...args,
      expandedIds: ['src', 'app'],
      selectedIds: ['app.component.ts', 'app.component.html', 'assets'],
    },
    template: `
      <ea-tree
        class="story-medium"
        label="Files to move"
        selectionStyle="highlight"
        [multiple]="true"
        [nodes]="nodes"
        [selectedIds]="selectedIds"
        [expandedIds]="expandedIds" />
    `,
  }),
};

export const LoadingOnDemand: Story = {
  render: args => ({
    props: {
      ...args,
      nodes: [
        { id: 'photos', label: 'Photos', hasChildren: true },
        { id: 'music', label: 'Music', hasChildren: true },
        { id: 'notes', label: 'Notes.txt' },
      ],
      expandedIds: ['photos'],
    },
    template: `
      <ea-tree
        class="story-medium"
        label="Backup"
        [nodes]="nodes"
        [expandedIds]="expandedIds" />
    `,
  }),
};

export const LabelledByExternalLabel: Story = {
  render: args => ({
    props: args,
    template: `
      <span id="tree-label">Project files</span>
      <ea-tree
        class="story-medium"
        aria-labelledby="tree-label"
        [nodes]="nodes" />
    `,
  }),
};
