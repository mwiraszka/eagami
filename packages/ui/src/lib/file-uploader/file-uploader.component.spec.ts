import { type ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

import { UploadIconComponent } from '../icons/upload.component';
import {
  FileUploaderComponent,
  type FileUploaderRejection,
} from './file-uploader.component';

function makeFile(
  name: string,
  sizeBytes: number,
  type = 'application/octet-stream',
): File {
  const blob = new Blob([new ArrayBuffer(sizeBytes)], { type });
  return new File([blob], name, { type, lastModified: 0 });
}

function fileList(...files: File[]): FileList {
  // jsdom has no DataTransfer; fake the array-like + item() FileList shape the component reads
  const list = {
    length: files.length,
    item: (i: number) => files[i] ?? null,
    ...files.reduce<Record<number, File>>((acc, f, i) => ({ ...acc, [i]: f }), {}),
    *[Symbol.iterator]() {
      for (const f of files) {
        yield f;
      }
    },
  };
  return list as unknown as FileList;
}

describe('FileUploaderComponent', () => {
  let fixture: ComponentFixture<FileUploaderComponent>;
  let component: FileUploaderComponent;

  function getDropzone(): HTMLButtonElement {
    return fixture.nativeElement.querySelector('.ea-file-uploader-field__dropzone');
  }

  function getFileInput(): HTMLInputElement {
    return fixture.nativeElement.querySelector('input[type="file"]');
  }

  function getRows(): HTMLElement[] {
    return Array.from(
      fixture.nativeElement.querySelectorAll('.ea-file-uploader-field__item'),
    );
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FileUploaderComponent, ReactiveFormsModule],
    }).compileComponents();

    fixture = TestBed.createComponent(FileUploaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  describe('Rendering', () => {
    it('renders the dropzone button and hidden file input', () => {
      expect(getDropzone()).toBeTruthy();
      expect(getFileInput()).toBeTruthy();
    });

    it('renders no file list when value is empty', () => {
      expect(
        fixture.nativeElement.querySelector('.ea-file-uploader-field__list'),
      ).toBeNull();
    });

    it('renders one row per file in writeValue', () => {
      component.writeValue([makeFile('a.txt', 10), makeFile('b.txt', 20)]);
      fixture.detectChanges();
      expect(getRows().length).toBe(2);
    });

    it('renders an error message with role=alert when errorMsg is set', () => {
      fixture.componentRef.setInput('errorMsg', 'Required');
      fixture.detectChanges();
      const msg = fixture.nativeElement.querySelector(
        '.ea-field-messages__message--error',
      );
      expect(msg).toBeTruthy();
      expect(msg.getAttribute('role')).toBe('alert');
      expect(msg.querySelector('.ea-field-messages__icon')).toBeTruthy();
    });

    it('renders a constraints line when accept / maxSize / maxFiles are set', () => {
      fixture.componentRef.setInput('accept', 'image/*');
      fixture.componentRef.setInput('maxSize', 2 * 1024 * 1024);
      fixture.componentRef.setInput('maxFiles', 3);
      fixture.detectChanges();
      const text = fixture.nativeElement
        .querySelector('.ea-file-uploader-field__constraints')
        .textContent.trim();
      expect(text).toContain('image/*');
      expect(text).toContain('2 MB');
      expect(text).toContain('3');
    });

    it('leaves the constraints out, of both the view and the description, when asked to', () => {
      fixture.componentRef.setInput('accept', '.csv');
      fixture.componentRef.setInput('showConstraints', false);

      fixture.detectChanges();

      expect(
        fixture.nativeElement.querySelector('.ea-file-uploader-field__constraints'),
      ).toBeNull();
      expect(getFileInput().getAttribute('accept')).toBe('.csv');
      expect(getDropzone().getAttribute('aria-describedby') ?? '').not.toContain(
        'constraints',
      );
    });
  });

  describe('Validation', () => {
    it('accepts files that pass all checks and updates the value model', () => {
      const files = [makeFile('a.png', 100, 'image/png')];
      fixture.componentRef.setInput('accept', 'image/*');
      fixture.detectChanges();
      Object.defineProperty(getFileInput(), 'files', {
        value: fileList(...files),
      });
      getFileInput().dispatchEvent(new Event('change'));
      expect(component.value()).toEqual(files);
    });

    it('rejects files with the wrong MIME and emits reason "type"', () => {
      const accepted: FileUploaderRejection[] = [];
      component.rejected.subscribe(r => accepted.push(...r));
      const bad = makeFile('a.txt', 10, 'text/plain');
      fixture.componentRef.setInput('accept', 'image/*');
      fixture.detectChanges();
      Object.defineProperty(getFileInput(), 'files', { value: fileList(bad) });
      getFileInput().dispatchEvent(new Event('change'));
      expect(component.value()).toEqual([]);
      expect(accepted).toEqual([{ file: bad, reason: 'type' }]);
    });

    it('rejects files larger than maxSize with reason "size"', () => {
      const rejections: FileUploaderRejection[] = [];
      component.rejected.subscribe(r => rejections.push(...r));
      const big = makeFile('big.bin', 2000);
      fixture.componentRef.setInput('maxSize', 1000);
      fixture.detectChanges();
      Object.defineProperty(getFileInput(), 'files', { value: fileList(big) });
      getFileInput().dispatchEvent(new Event('change'));
      expect(component.value()).toEqual([]);
      expect(rejections).toEqual([{ file: big, reason: 'size' }]);
    });

    it('caps total accepted files at maxFiles and emits "count" for overflow', () => {
      const rejections: FileUploaderRejection[] = [];
      component.rejected.subscribe(r => rejections.push(...r));
      fixture.componentRef.setInput('maxFiles', 2);
      fixture.detectChanges();
      const files = [makeFile('a.txt', 10), makeFile('b.txt', 10), makeFile('c.txt', 10)];
      Object.defineProperty(getFileInput(), 'files', { value: fileList(...files) });
      getFileInput().dispatchEvent(new Event('change'));
      expect(component.value().length).toBe(2);
      expect(rejections).toEqual([{ file: files[2], reason: 'count' }]);
    });

    it('replaces the value when multiple=false', () => {
      fixture.componentRef.setInput('multiple', false);
      component.writeValue([makeFile('old.txt', 10)]);
      fixture.detectChanges();
      const next = makeFile('new.txt', 10);
      Object.defineProperty(getFileInput(), 'files', { value: fileList(next) });
      getFileInput().dispatchEvent(new Event('change'));
      expect(component.value()).toEqual([next]);
    });

    it('matches accept tokens against MIME and extension', () => {
      fixture.componentRef.setInput('accept', '.pdf,image/png');
      fixture.detectChanges();
      const pdf = makeFile('doc.pdf', 10, 'application/pdf');
      const png = makeFile('pic.png', 10, 'image/png');
      const jpg = makeFile('pic.jpg', 10, 'image/jpeg');
      Object.defineProperty(getFileInput(), 'files', { value: fileList(pdf, png, jpg) });
      getFileInput().dispatchEvent(new Event('change'));
      expect(component.value()).toEqual([pdf, png]);
    });
  });

  describe('Removal', () => {
    it('removes a file via the X button and emits fileRemoved', () => {
      const a = makeFile('a.txt', 10);
      const b = makeFile('b.txt', 10);
      let removed: File | undefined;
      component.fileRemoved.subscribe(f => (removed = f));
      component.writeValue([a, b]);
      fixture.detectChanges();
      const removeBtn = getRows()[0].querySelector(
        '.ea-file-uploader-field__remove',
      ) as HTMLButtonElement;
      removeBtn.click();
      fixture.detectChanges();
      expect(component.value()).toEqual([b]);
      expect(removed).toBe(a);
    });
  });

  describe('Form integration (CVA)', () => {
    it('writes the form-control value and notifies on changes', () => {
      const fc = new FormControl<readonly File[]>([], { nonNullable: true });
      component.registerOnChange(v => fc.setValue(v as File[]));
      const file = makeFile('a.txt', 10);
      Object.defineProperty(getFileInput(), 'files', { value: fileList(file) });
      getFileInput().dispatchEvent(new Event('change'));
      expect(fc.value).toEqual([file]);
    });

    it('disables the dropzone when setDisabledState(true) is called', () => {
      component.setDisabledState(true);
      fixture.detectChanges();
      expect(getDropzone().disabled).toBe(true);
      expect(getFileInput().disabled).toBe(true);
    });
  });

  describe('Icon slot', () => {
    it('renders the default upload-cloud icon when no projected icon is supplied', () => {
      expect(fixture.nativeElement.querySelector('ea-icon-upload-cloud')).toBeTruthy();
    });
  });

  describe('Drag and drop', () => {
    // jsdom has no DragEvent constructor; hand-roll one with the `dataTransfer.files` shape
    function dragEvent(type: string, ...files: File[]): Event {
      const evt = new Event(type, { bubbles: true });
      if (files.length) {
        Object.defineProperty(evt, 'dataTransfer', {
          value: { files: fileList(...files) },
        });
      }
      return evt;
    }

    function hostClasses(): DOMTokenList {
      return fixture.nativeElement.querySelector('.ea-file-uploader-field').classList;
    }

    it('flags drag-over on dragover and clears it on dragleave', () => {
      getDropzone().dispatchEvent(dragEvent('dragover'));
      fixture.detectChanges();
      expect(hostClasses().contains('ea-file-uploader-field--drag-over')).toBe(true);
      getDropzone().dispatchEvent(dragEvent('dragleave'));
      fixture.detectChanges();
      expect(hostClasses().contains('ea-file-uploader-field--drag-over')).toBe(false);
    });

    it('flags drag-over on dragenter, so a wrapper still sees the matching leave', () => {
      getDropzone().dispatchEvent(dragEvent('dragenter'));
      fixture.detectChanges();

      expect(hostClasses().contains('ea-file-uploader-field--drag-over')).toBe(true);
    });

    it('emits the drag state as it enters and leaves', () => {
      const states: boolean[] = [];
      component.dragOverChanged.subscribe(state => states.push(state));

      getDropzone().dispatchEvent(dragEvent('dragenter'));
      getDropzone().dispatchEvent(dragEvent('dragover'));
      getDropzone().dispatchEvent(dragEvent('dragleave'));

      expect(states).toEqual([true, false]);
    });

    it('emits false once a drop ends the drag', () => {
      const states: boolean[] = [];
      getDropzone().dispatchEvent(dragEvent('dragenter'));
      component.dragOverChanged.subscribe(state => states.push(state));

      getDropzone().dispatchEvent(dragEvent('drop', makeFile('a.txt', 10)));

      expect(states).toEqual([false]);
    });

    it('ignores a dragenter while disabled', () => {
      fixture.componentRef.setInput('disabled', true);
      fixture.detectChanges();

      getDropzone().dispatchEvent(dragEvent('dragenter'));
      fixture.detectChanges();

      expect(hostClasses().contains('ea-file-uploader-field--drag-over')).toBe(false);
    });

    it('accepts dropped files into the value model', () => {
      const file = makeFile('a.txt', 10);
      getDropzone().dispatchEvent(dragEvent('drop', file));
      expect(component.value()).toEqual([file]);
    });

    it('ignores drops while disabled', () => {
      fixture.componentRef.setInput('disabled', true);
      fixture.detectChanges();
      getDropzone().dispatchEvent(dragEvent('drop', makeFile('a.txt', 10)));
      expect(component.value()).toEqual([]);
    });
  });

  describe('Focus / blur', () => {
    it('flags focused on dropzone focus and calls onTouched on blur', () => {
      let touched = 0;
      component.registerOnTouched(() => touched++);
      getDropzone().dispatchEvent(new FocusEvent('focus'));
      getDropzone().dispatchEvent(new FocusEvent('blur'));
      expect(touched).toBe(1);
    });
  });

  describe('formatBytes via constraints text', () => {
    function constraintsText(): string {
      return fixture.nativeElement.querySelector('.ea-file-uploader-field__constraints')
        .textContent;
    }

    it('formats KB / MB / GB / TB tiers', () => {
      fixture.componentRef.setInput('maxSize', 500);
      fixture.detectChanges();
      expect(constraintsText()).toContain('500 B');

      fixture.componentRef.setInput('maxSize', 2 * 1024);
      fixture.detectChanges();
      expect(constraintsText()).toContain('2 KB');

      fixture.componentRef.setInput('maxSize', 5 * 1024 * 1024);
      fixture.detectChanges();
      expect(constraintsText()).toContain('5 MB');

      fixture.componentRef.setInput('maxSize', 3 * 1024 * 1024 * 1024);
      fixture.detectChanges();
      expect(constraintsText()).toContain('3 GB');

      fixture.componentRef.setInput('maxSize', 2 * 1024 * 1024 * 1024 * 1024);
      fixture.detectChanges();
      expect(constraintsText()).toContain('2 TB');
    });
  });

  describe('A11y', () => {
    it('opens the picker on Enter and Space, ignoring other keys', () => {
      const inputEl = getFileInput();
      const clickSpy = vi.spyOn(inputEl, 'click');
      getDropzone().dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
      getDropzone().dispatchEvent(new KeyboardEvent('keydown', { key: ' ' }));
      getDropzone().dispatchEvent(new KeyboardEvent('keydown', { key: 'a' }));
      expect(clickSpy).toHaveBeenCalledTimes(2);
    });

    it('links the dropzone to messages via aria-describedby', () => {
      fixture.componentRef.setInput('hint', 'Up to 10 MB');
      fixture.detectChanges();
      const described = getDropzone().getAttribute('aria-describedby');
      expect(described).toContain('-hint');
    });

    it('keeps the hidden file input out of the tab order and accessibility tree', () => {
      const inputEl = getFileInput();

      expect(inputEl.tabIndex).toBe(-1);
      expect(inputEl.getAttribute('aria-hidden')).toBe('true');
    });

    it('announces file list changes via a polite live region', () => {
      component.writeValue([makeFile('a.txt', 10)]);
      fixture.detectChanges();

      const list: HTMLElement = fixture.nativeElement.querySelector(
        '.ea-file-uploader-field__list',
      );

      expect(list.getAttribute('aria-live')).toBe('polite');
      expect(list.getAttribute('aria-relevant')).toBe('additions removals');
    });

    it('names each per-file progressbar after its file name', () => {
      const file = makeFile('a.txt', 10);
      component.writeValue([file]);
      fixture.componentRef.setInput('progress', new Map([[file, 40]]));
      fixture.detectChanges();

      const bar: HTMLElement =
        fixture.nativeElement.querySelector('[role="progressbar"]');
      const name: HTMLElement = fixture.nativeElement.querySelector(
        '.ea-file-uploader-field__name',
      );

      expect(name.id).toBeTruthy();
      expect(bar.getAttribute('aria-labelledby')).toBe(name.id);
      expect(bar.getAttribute('aria-valuenow')).toBe('40');
    });
  });

  describe('File type icons', () => {
    function iconFor(name: string, type: string): string {
      fixture.componentRef.setInput('showThumbnails', false);
      Object.defineProperty(getFileInput(), 'files', {
        value: fileList(makeFile(name, 10, type)),
        configurable: true,
      });
      getFileInput().dispatchEvent(new Event('change'));
      fixture.detectChanges();
      const icon = getRows()[0].querySelector('.ea-file-uploader-field__type-icon *');
      return icon?.tagName.toLowerCase() ?? '';
    }

    it.each([
      ['photo.png', 'image/png', 'image'],
      ['clip.mp4', 'video/mp4', 'film'],
      ['song.mp3', 'audio/mpeg', 'music'],
      ['notes.txt', 'text/plain', 'file-text'],
      ['report.pdf', 'application/pdf', 'file-text'],
      ['bundle.zip', 'application/zip', 'archive'],
      ['mystery.bin', 'application/octet-stream', 'file'],
    ])('picks an icon matching %s', (name, type, expected) => {
      expect(iconFor(name, type)).toContain(expected);
    });

    it('falls back to the extension when the type is not reported', () => {
      expect(iconFor('backup.rar', '')).toContain('archive');
    });
  });

  describe('Picker and keyboard', () => {
    it('opens the picker on Enter and Space', () => {
      const click = vi.spyOn(getFileInput(), 'click');

      getDropzone().dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
      getDropzone().dispatchEvent(new KeyboardEvent('keydown', { key: ' ' }));

      expect(click).toHaveBeenCalledTimes(2);
    });

    it('ignores other keys', () => {
      const click = vi.spyOn(getFileInput(), 'click');

      getDropzone().dispatchEvent(new KeyboardEvent('keydown', { key: 'a' }));

      expect(click).not.toHaveBeenCalled();
    });

    it('does not open the picker while disabled', () => {
      fixture.componentRef.setInput('disabled', true);
      fixture.detectChanges();
      const click = vi.spyOn(getFileInput(), 'click');

      getDropzone().click();

      expect(click).not.toHaveBeenCalled();
    });

    it('clears the native input so the same file can be picked twice', () => {
      const el = getFileInput();
      Object.defineProperty(el, 'files', {
        value: fileList(makeFile('a.png', 10, 'image/png')),
        configurable: true,
      });

      el.dispatchEvent(new Event('change'));
      fixture.detectChanges();

      expect(el.value).toBe('');
    });
  });

  describe('Dropzone name', () => {
    it('falls back to aria-label when no visible label is set', () => {
      fixture.componentRef.setInput('aria-label', 'Receipts');
      fixture.detectChanges();

      expect(getDropzone().getAttribute('aria-label')).toBe('Receipts');
    });

    it('prefers the visible label over aria-label', () => {
      fixture.componentRef.setInput('label', 'Attachments');
      fixture.componentRef.setInput('aria-label', 'Receipts');
      fixture.detectChanges();

      expect(getDropzone().getAttribute('aria-label')).toBe('Attachments');
    });

    it('prefers aria-labelledby over the visible label and aria-label', () => {
      fixture.componentRef.setInput('label', 'Attachments');
      fixture.componentRef.setInput('aria-label', 'Receipts');
      fixture.componentRef.setInput('aria-labelledby', 'expenses-title');

      fixture.detectChanges();

      expect(getDropzone().getAttribute('aria-labelledby')).toBe('expenses-title');
      expect(getDropzone().hasAttribute('aria-label')).toBe(false);
    });
  });

  describe('Button variant', () => {
    function getPickerButton(): HTMLButtonElement {
      return fixture.nativeElement.querySelector(
        '.ea-file-uploader-field__button button',
      );
    }

    beforeEach(() => {
      fixture.componentRef.setInput('variant', 'button');
      fixture.detectChanges();
    });

    it('renders a button instead of the dropzone', () => {
      expect(getPickerButton()).toBeTruthy();
      expect(getDropzone()).toBeNull();
      expect(getFileInput()).toBeTruthy();
    });

    it('labels the button with the localized browse text by default', () => {
      expect(getPickerButton().textContent?.trim()).toBe('Browse files');
      expect(getPickerButton().hasAttribute('aria-label')).toBe(false);
    });

    it('shows the custom button label and icon', () => {
      fixture.componentRef.setInput('buttonLabel', 'Import CSV');
      fixture.componentRef.setInput('buttonIcon', UploadIconComponent);
      fixture.detectChanges();

      expect(getPickerButton().textContent?.trim()).toBe('Import CSV');
      expect(getPickerButton().querySelector('ea-icon-upload')).toBeTruthy();
    });

    it('drops the text for an icon-only button and names it from aria-label', () => {
      fixture.componentRef.setInput('buttonLabel', '');
      fixture.componentRef.setInput('buttonIcon', UploadIconComponent);
      fixture.componentRef.setInput('aria-label', 'Update ratings from CSV');
      fixture.detectChanges();

      expect(getPickerButton().textContent?.trim()).toBe('');
      expect(getPickerButton().getAttribute('aria-label')).toBe(
        'Update ratings from CSV',
      );
    });

    it('names an icon-only button with the browse text as a last resort', () => {
      fixture.componentRef.setInput('buttonLabel', '');
      fixture.componentRef.setInput('buttonIcon', UploadIconComponent);
      fixture.detectChanges();

      expect(getPickerButton().getAttribute('aria-label')).toBe('Browse files');
    });

    it('keeps the browse text when an empty label leaves no icon to show', () => {
      fixture.componentRef.setInput('buttonLabel', '');
      fixture.detectChanges();

      expect(getPickerButton().textContent?.trim()).toBe('Browse files');
    });

    it('names the button from the field label and its own text', () => {
      fixture.componentRef.setInput('label', 'Ratings file');
      fixture.detectChanges();

      const ids = getPickerButton().getAttribute('aria-labelledby')?.split(' ') ?? [];
      const names = ids.map(id => document.getElementById(id)?.textContent?.trim());

      expect(names).toEqual(['Ratings file', 'Browse files']);
      expect(getPickerButton().hasAttribute('aria-label')).toBe(false);
    });

    it('names an icon-only button from the field label alone', () => {
      fixture.componentRef.setInput('label', 'Ratings file');
      fixture.componentRef.setInput('buttonLabel', '');
      fixture.componentRef.setInput('buttonIcon', UploadIconComponent);
      fixture.detectChanges();

      const labelledBy = getPickerButton().getAttribute('aria-labelledby');

      expect(document.getElementById(labelledBy ?? '')?.textContent?.trim()).toBe(
        'Ratings file',
      );
      expect(getPickerButton().hasAttribute('aria-label')).toBe(false);
    });

    it('names the button from aria-labelledby and its own text, over the field label', () => {
      fixture.componentRef.setInput('label', 'Ratings file');
      fixture.componentRef.setInput('aria-labelledby', 'ratings-title');

      fixture.detectChanges();

      const ids = getPickerButton().getAttribute('aria-labelledby')?.split(' ') ?? [];

      expect(ids[0]).toBe('ratings-title');
      expect(document.getElementById(ids[1])?.textContent?.trim()).toBe('Browse files');
      expect(getPickerButton().hasAttribute('aria-label')).toBe(false);
    });

    it('names an icon-only button from aria-labelledby over aria-label', () => {
      fixture.componentRef.setInput('buttonLabel', '');
      fixture.componentRef.setInput('buttonIcon', UploadIconComponent);
      fixture.componentRef.setInput('aria-label', 'Update ratings from CSV');
      fixture.componentRef.setInput('aria-labelledby', 'ratings-title');

      fixture.detectChanges();

      expect(getPickerButton().getAttribute('aria-labelledby')).toBe('ratings-title');
      expect(getPickerButton().hasAttribute('aria-label')).toBe(false);
    });

    it('describes the button with the hint and constraints', () => {
      fixture.componentRef.setInput('hint', 'One file per import');
      fixture.componentRef.setInput('accept', '.csv');
      fixture.detectChanges();

      const ids = getPickerButton().getAttribute('aria-describedby')?.split(' ') ?? [];
      const texts = ids.map(id => document.getElementById(id)?.textContent?.trim());

      expect(texts).toEqual(['One file per import', 'Accepted: .csv']);
    });

    it('describes the button with the error while one is showing', () => {
      fixture.componentRef.setInput('errorMsg', 'Required');
      fixture.detectChanges();

      const ids = getPickerButton().getAttribute('aria-describedby');

      expect(ids).toContain('-error');
      expect(
        fixture.nativeElement.querySelector('.ea-file-uploader-field--error'),
      ).toBeTruthy();
    });

    it('opens the file picker when clicked', () => {
      const click = vi.spyOn(getFileInput(), 'click');

      getPickerButton().click();

      expect(click).toHaveBeenCalledTimes(1);
    });

    it('does not open the picker while disabled', () => {
      fixture.componentRef.setInput('disabled', true);
      fixture.detectChanges();
      const click = vi.spyOn(getFileInput(), 'click');

      getPickerButton().click();

      expect(getPickerButton().disabled).toBe(true);
      expect(click).not.toHaveBeenCalled();
    });

    it('validates picked files and emits rejections as the dropzone does', () => {
      const rejections: FileUploaderRejection[] = [];
      component.rejected.subscribe(r => rejections.push(...r));
      fixture.componentRef.setInput('accept', '.csv');
      fixture.detectChanges();
      const good = makeFile('ratings.csv', 10, 'text/csv');
      const bad = makeFile('photo.png', 10, 'image/png');
      Object.defineProperty(getFileInput(), 'files', { value: fileList(good, bad) });

      getFileInput().dispatchEvent(new Event('change'));

      expect(component.value()).toEqual([good]);
      expect(rejections).toEqual([{ file: bad, reason: 'type' }]);
    });

    it('lists the picked files and returns focus to the button after a removal', () => {
      component.writeValue([makeFile('a.txt', 10), makeFile('b.txt', 10)]);
      fixture.detectChanges();
      const removeBtn = getRows()[0].querySelector(
        '.ea-file-uploader-field__remove',
      ) as HTMLButtonElement;

      removeBtn.click();
      fixture.detectChanges();

      expect(getRows().length).toBe(1);
      expect(document.activeElement).toBe(getPickerButton());
    });

    it('hides the file list when showFileList is false', () => {
      fixture.componentRef.setInput('showFileList', false);
      component.writeValue([makeFile('a.txt', 10)]);
      fixture.detectChanges();

      expect(getRows().length).toBe(0);
    });

    it('marks the control touched when focus leaves the button', () => {
      const onTouched = vi.fn<() => void>();
      component.registerOnTouched(onTouched);

      getPickerButton().dispatchEvent(new FocusEvent('focusout', { bubbles: true }));

      expect(onTouched).toHaveBeenCalledTimes(1);
    });
  });

  describe('Readonly', () => {
    function readonlyNote(): HTMLElement | null {
      return fixture.nativeElement.querySelector(`#${component.id()}-readonly`);
    }

    function describedIds(el: Element): string[] {
      return el.getAttribute('aria-describedby')?.split(' ') ?? [];
    }

    // happy-dom has no DragEvent constructor; hand-roll one with a writable dropEffect
    function dragEvent(type: string, ...files: File[]): Event {
      const evt = new Event(type, { bubbles: true, cancelable: true });
      Object.defineProperty(evt, 'dataTransfer', {
        value: { files: fileList(...files), dropEffect: 'copy' },
      });
      return evt;
    }

    beforeEach(() => {
      fixture.componentRef.setInput('readonly', true);
      fixture.detectChanges();
    });

    it('keeps the dropzone enabled and focusable', () => {
      expect(getDropzone().disabled).toBe(false);
      expect(
        getDropzone().classList.contains('ea-file-uploader-field__dropzone--readonly'),
      ).toBe(true);
    });

    it('describes the dropzone with a hidden, localized read-only note', () => {
      expect(readonlyNote()?.hidden).toBe(true);
      expect(readonlyNote()?.textContent?.trim()).toBe('Read-only');
      expect(describedIds(getDropzone())).toContain(`${component.id()}-readonly`);
    });

    it('does not open the picker on click, Enter or Space', () => {
      const click = vi.spyOn(getFileInput(), 'click');

      getDropzone().click();
      getDropzone().dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
      getDropzone().dispatchEvent(new KeyboardEvent('keydown', { key: ' ' }));

      expect(click).not.toHaveBeenCalled();
    });

    it('disables the hidden file input so its label cannot open the picker', () => {
      expect(getFileInput().disabled).toBe(true);
    });

    it('refuses a drag without flagging drag-over', () => {
      const states: boolean[] = [];
      component.dragOverChanged.subscribe(state => states.push(state));
      const evt = dragEvent('dragover', makeFile('a.txt', 10));

      getDropzone().dispatchEvent(evt);
      fixture.detectChanges();

      expect(evt.defaultPrevented).toBe(true);
      expect((evt as DragEvent).dataTransfer?.dropEffect).toBe('none');
      expect(states).toEqual([]);
    });

    it('ignores drops', () => {
      getDropzone().dispatchEvent(dragEvent('drop', makeFile('a.txt', 10)));

      expect(component.value()).toEqual([]);
    });

    it('lists the files without remove buttons', () => {
      component.writeValue([makeFile('a.txt', 10), makeFile('b.txt', 20)]);
      fixture.detectChanges();

      expect(getRows().length).toBe(2);
      expect(
        fixture.nativeElement.querySelector('.ea-file-uploader-field__remove'),
      ).toBeNull();
    });

    it('drops the note and shows disabled remove buttons when also disabled', () => {
      fixture.componentRef.setInput('disabled', true);
      component.writeValue([makeFile('a.txt', 10)]);
      fixture.detectChanges();

      expect(readonlyNote()).toBeNull();
      expect(describedIds(getDropzone())).not.toContain(`${component.id()}-readonly`);
      const remove = fixture.nativeElement.querySelector(
        '.ea-file-uploader-field__remove',
      ) as HTMLButtonElement;
      expect(remove.disabled).toBe(true);
    });

    it('keeps the button variant enabled but inert, with the note', () => {
      fixture.componentRef.setInput('variant', 'button');
      fixture.detectChanges();
      const button = fixture.nativeElement.querySelector(
        '.ea-file-uploader-field__button button',
      ) as HTMLButtonElement;
      const click = vi.spyOn(getFileInput(), 'click');

      button.click();

      expect(button.disabled).toBe(false);
      expect(click).not.toHaveBeenCalled();
      expect(describedIds(button)).toContain(`${component.id()}-readonly`);
    });
  });
});
