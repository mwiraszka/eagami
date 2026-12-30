import { type ComponentFixture, TestBed } from '@angular/core/testing';

import {
  FileUploaderComponent,
  type FileUploaderRejection,
} from './file-uploader.component';

const PHOTO = new File(['photo'], 'ridge.png', { type: 'image/png' });
const SKETCH = new File(['sketch'], 'map.webp', { type: 'image/webp' });
const NOTES = new File(['notes'], 'notes.txt', { type: 'text/plain' });

describe('FileUploaderComponent thumbnails and paste', () => {
  let fixture: ComponentFixture<FileUploaderComponent>;
  let live: Set<string>;

  function thumbnails(): HTMLImageElement[] {
    return Array.from(
      fixture.nativeElement.querySelectorAll('.ea-file-uploader-field__thumbnail'),
    );
  }

  function paste(...files: File[]): ClipboardEvent {
    const event = new ClipboardEvent('paste', { bubbles: true, cancelable: true });
    Object.defineProperty(event, 'clipboardData', { value: { files } });
    fixture.nativeElement
      .querySelector('.ea-file-uploader-field__dropzone, .ea-button')
      .dispatchEvent(event);
    fixture.detectChanges();
    return event;
  }

  function set(name: string, value: unknown): void {
    fixture.componentRef.setInput(name, value);
    fixture.detectChanges();
  }

  beforeEach(() => {
    live = new Set();
    let next = 0;
    vi.spyOn(URL, 'createObjectURL').mockImplementation(() => {
      const url = `blob:preview-${next++}`;
      live.add(url);
      return url;
    });
    vi.spyOn(URL, 'revokeObjectURL').mockImplementation(url => {
      live.delete(url);
    });

    fixture = TestBed.createComponent(FileUploaderComponent);
    fixture.detectChanges();
  });

  afterEach(() => vi.restoreAllMocks());

  it('previews images and keeps the icon of anything else', () => {
    set('value', [PHOTO, NOTES]);

    expect(thumbnails().map(image => image.getAttribute('src'))).toEqual([
      'blob:preview-0',
    ]);
    expect(thumbnails()[0].alt).toBe('');
    expect(fixture.nativeElement.querySelector('ea-icon-file-text')).not.toBeNull();
  });

  it('releases a preview once its file goes, and keeps those of the files that stay', () => {
    set('value', [PHOTO, SKETCH]);

    set('value', [SKETCH]);

    expect([...live]).toEqual(['blob:preview-1']);
    expect(thumbnails().map(image => image.getAttribute('src'))).toEqual([
      'blob:preview-1',
    ]);
  });

  it('releases every preview when the component is destroyed', () => {
    set('value', [PHOTO, SKETCH]);

    fixture.destroy();

    expect(live.size).toBe(0);
  });

  it.each(['showThumbnails', 'showFileList'])(
    'holds no previews while %s is off',
    name => {
      set('value', [PHOTO]);

      set(name, false);

      expect(live.size).toBe(0);
      expect(thumbnails()).toHaveLength(0);
    },
  );

  it('falls back to the icon for an image the browser cannot show', () => {
    set('value', [PHOTO]);

    thumbnails()[0].dispatchEvent(new Event('error'));
    fixture.detectChanges();

    expect(thumbnails()).toHaveLength(0);
    expect(fixture.nativeElement.querySelector('ea-icon-image')).not.toBeNull();
    expect(live.size).toBe(0);
  });

  it.each(['dropzone', 'button'])('adds files pasted into the %s', variant => {
    set('variant', variant);
    set('value', [NOTES]);

    const event = paste(PHOTO);

    expect(fixture.componentInstance.value()).toEqual([NOTES, PHOTO]);
    expect(event.defaultPrevented).toBe(true);
  });

  it('holds pasted files to the same limits as picked ones', () => {
    const rejected: FileUploaderRejection[] = [];
    fixture.componentInstance.rejected.subscribe(files => rejected.push(...files));
    set('accept', 'image/*');

    paste(PHOTO, NOTES);

    expect(fixture.componentInstance.value()).toEqual([PHOTO]);
    expect(rejected).toEqual([{ file: NOTES, reason: 'type' }]);
  });

  it('leaves a paste without files to the page', () => {
    const event = paste();

    expect(event.defaultPrevented).toBe(false);
  });

  it.each(['disabled', 'readonly'])('takes no pasted files while %s', name => {
    set(name, true);

    paste(PHOTO);

    expect(fixture.componentInstance.value()).toEqual([]);
  });
});
