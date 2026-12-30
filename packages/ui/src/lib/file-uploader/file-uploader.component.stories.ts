import { type Meta, type StoryObj, argsToTemplate } from '@storybook/angular';

import { LABEL_ICON_STORY_ARGTYPE } from '../../label-icon-story';
import { FileTextIconComponent } from '../icons/file-text.component';
import { PaperclipIconComponent } from '../icons/paperclip.component';
import { UploadIconComponent } from '../icons/upload.component';
import { FileUploaderComponent } from './file-uploader.component';
import { FILE_UPLOADER_KNOBS } from './file-uploader.component.knobs';

// `buttonIcon` takes a component class, which plain-data knobs cannot hold, so
// the story maps slugs to classes itself
const BUTTON_ICONS = {
  none: undefined,
  upload: UploadIconComponent,
  paperclip: PaperclipIconComponent,
  'file-text': FileTextIconComponent,
};

const meta: Meta<FileUploaderComponent> = {
  title: 'Components/File Uploader',
  component: FileUploaderComponent,
  tags: ['autodocs'],
  parameters: {
    docs: { story: { height: '24rem' } },
  },
  render: args => ({
    props: args,
    template: `<ea-file-uploader ${argsToTemplate(args)} class="story-medium"></ea-file-uploader>`,
  }),
  argTypes: {
    ...FILE_UPLOADER_KNOBS.argTypes,
    labelIcon: LABEL_ICON_STORY_ARGTYPE,
    buttonIcon: {
      control: 'select',
      options: Object.keys(BUTTON_ICONS),
      mapping: BUTTON_ICONS,
      if: { arg: 'variant', eq: 'button' },
    },
  },
  args: FILE_UPLOADER_KNOBS.args,
};

export default meta;
type Story = StoryObj<FileUploaderComponent>;

export const Playground: Story = {};

export const ButtonVariant: Story = {
  render: () => ({
    props: { uploadIcon: UploadIconComponent, iconOnlyName: 'Update ratings from CSV' },
    template: `
      <div class="story-stack story-medium">
        <ea-file-uploader
          variant="button"
          label="Ratings file"
          accept=".csv"
          hint="Exported from the rating system"
          buttonLabel="Import CSV"
          [buttonIcon]="uploadIcon"
          [multiple]="false" />
        <ea-file-uploader
          variant="button"
          accept=".csv"
          [aria-label]="iconOnlyName"
          buttonLabel=""
          [buttonIcon]="uploadIcon"
          [multiple]="false"
          [showFileList]="false" />
      </div>
    `,
  }),
};

export const ReadOnly: Story = {
  render: () => ({
    props: {
      files: [
        new File(['%PDF'], 'signed-contract.pdf', { type: 'application/pdf' }),
        new File(['img'], 'id-scan.png', { type: 'image/png' }),
      ],
    },
    template: `
      <ea-file-uploader
        class="story-medium"
        label="Submitted documents"
        [readonly]="true"
        [value]="files" />
    `,
  }),
};

function sampleImage(name: string, sky: string, land: string): File {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="${sky}"/><path d="M0 40V28L14 14l10 12 6-6 10 10v10z" fill="${land}"/></svg>`;
  return new File([svg], name, { type: 'image/svg+xml' });
}

export const Thumbnails: Story = {
  render: () => ({
    props: {
      files: [
        sampleImage('ridge-at-dawn.svg', 'gold', 'seagreen'),
        sampleImage('lake-at-dusk.svg', 'plum', 'midnightblue'),
        new File(['Tent, stove, map'], 'packing-list.txt', { type: 'text/plain' }),
      ],
    },
    template: `
      <ea-file-uploader
        class="story-medium"
        label="Hike photos"
        [value]="files" />
    `,
  }),
};
