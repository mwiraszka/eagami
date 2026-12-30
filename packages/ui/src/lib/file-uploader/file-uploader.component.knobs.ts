import type { ComponentKnobs } from '../../playground-knobs.types';

/**
 * Single source of truth for the File Uploader demo's interactive controls.
 * Consumed by `file-uploader.component.stories.ts` (as Storybook `argTypes`/
 * `args`) and by the website's component playground.
 */
export const FILE_UPLOADER_KNOBS: ComponentKnobs = {
  argTypes: {
    size: {
      control: 'select',
      options: ['2xs', 'xs', 'sm', 'md', 'lg', 'xl'],
    },
    variant: {
      control: 'select',
      options: ['dropzone', 'button'],
    },
    buttonLabel: { control: 'text', if: { arg: 'variant', eq: 'button' } },
    multiple: { control: 'boolean' },
    maxFiles: { control: 'number', min: 1, max: 20, maxLength: 2 },
    maxSize: { control: 'number', unit: 'bytes', min: 0, max: 104857600, maxLength: 9 },
    showFileList: { control: 'boolean' },
    showThumbnails: { control: 'boolean' },
    showConstraints: { control: 'boolean' },
    disabled: { control: 'boolean' },
    readonly: { control: 'boolean' },
    required: { control: 'boolean' },
    optional: { control: 'boolean' },
    rejected: { action: 'rejected' },
    fileRemoved: { action: 'fileRemoved' },
    triggerError: { control: 'boolean', demoOnly: true },
  },
  args: {
    label: 'Attachments',
    size: 'md',
    variant: 'dropzone',
    buttonLabel: '',
    accept: '',
    multiple: true,
    showFileList: true,
    showThumbnails: true,
    showConstraints: true,
    disabled: false,
    readonly: false,
    required: false,
    optional: false,
    triggerError: false,
  },
};
