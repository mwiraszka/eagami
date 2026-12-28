import { type ComponentFixture, TestBed } from '@angular/core/testing';

import { LightboxComponent, type LightboxPhoto } from './lightbox.component';

const PHOTOS: LightboxPhoto[] = [
  { src: 'tulips.jpg', alt: 'Tulips', thumbnail: 'tulips-small.jpg', caption: 'April' },
  { src: 'roses.jpg', alt: 'Roses' },
  { src: 'asters.jpg', alt: '' },
  { src: 'frost.jpg', alt: 'Frost' },
  { src: 'crocus.jpg', alt: 'Crocus' },
];

describe('LightboxComponent', () => {
  let fixture: ComponentFixture<LightboxComponent>;

  function element(): HTMLElement {
    return fixture.nativeElement;
  }

  function thumbnails(): HTMLButtonElement[] {
    return Array.from(element().querySelectorAll('.ea-lightbox__thumbnail'));
  }

  function dialog(): HTMLDialogElement {
    return element().querySelector('dialog')!;
  }

  function shown(): string | undefined {
    return dialog().querySelector<HTMLImageElement>('ea-carousel-slide:not([inert]) img')
      ?.alt;
  }

  function loaded(): (string | null)[] {
    return Array.from(dialog().querySelectorAll('.ea-lightbox__photo')).map(img =>
      img.getAttribute('src'),
    );
  }

  async function settle(): Promise<void> {
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  }

  async function openAt(index: number): Promise<void> {
    thumbnails()[index].focus();
    thumbnails()[index].click();
    await settle();
  }

  async function press(key: string): Promise<void> {
    dialog()
      .querySelector('ea-carousel')!
      .dispatchEvent(
        new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }),
      );
    await settle();
  }

  beforeEach(async () => {
    fixture = TestBed.createComponent(LightboxComponent);
    fixture.componentRef.setInput('photos', PHOTOS);
    document.body.appendChild(element());
    await settle();
  });

  afterEach(() => {
    element().remove();
    fixture.destroy();
  });

  it('lists a named button per photo, with its thumbnail', () => {
    const names = thumbnails().map(button => button.getAttribute('aria-label'));
    const sources = thumbnails()
      .slice(0, 2)
      .map(button => button.querySelector('img')?.getAttribute('src'));

    expect(names).toEqual([
      'View Tulips',
      'View Roses',
      'View photo 3',
      'View Frost',
      'View Crocus',
    ]);
    expect(sources).toEqual(['tulips-small.jpg', 'roses.jpg']);
    expect(element().querySelector('ul')?.getAttribute('aria-label')).toBe('Photos');
  });

  it('opens the chosen photo with its caption and position', async () => {
    const opened = vi.fn();
    fixture.componentInstance.opened.subscribe(opened);

    await openAt(0);

    expect(dialog().open).toBe(true);
    expect(shown()).toBe('Tulips');
    expect(dialog().textContent).toContain('1 of 5');
    expect(dialog().querySelector('figcaption')?.textContent).toBe('April');
    expect(opened).toHaveBeenCalledWith(0);
  });

  it('loads only the photo on show and its neighbours, keeping those seen', async () => {
    await openAt(1);
    const first = loaded();

    await press('ArrowRight');

    expect(first).toEqual(['tulips.jpg', 'roses.jpg', 'asters.jpg']);
    expect(loaded()).toEqual(['tulips.jpg', 'roses.jpg', 'asters.jpg', 'frost.jpg']);
  });

  it('moves with the arrow keys and goes round', async () => {
    await openAt(0);

    await press('ArrowLeft');
    const back = shown();
    await press('ArrowRight');

    expect(back).toBe('Crocus');
    expect(shown()).toBe('Tulips');
  });

  it('stops at the ends without loop', async () => {
    fixture.componentRef.setInput('loop', false);
    await openAt(0);

    await press('ArrowLeft');

    expect(shown()).toBe('Tulips');
  });

  it('zooms with its button and by a click on the photo, and back out on the next one', async () => {
    await openAt(0);
    const button = dialog().querySelector<HTMLButtonElement>('.ea-lightbox__zoom')!;
    const isZoomed = () => !!dialog().querySelector('.ea-lightbox__frame--zoomed');

    button.click();
    await settle();
    const byButton = [isZoomed(), button.getAttribute('aria-pressed')];
    dialog().querySelector<HTMLImageElement>('.ea-lightbox__photo')!.click();
    await settle();
    const byPhoto = isZoomed();
    button.click();
    await settle();
    dialog().querySelector<HTMLButtonElement>('[aria-label="Next slide"]')!.click();
    await settle();

    expect(byButton).toEqual([true, 'true']);
    expect(byPhoto).toBe(false);
    expect(shown()).toBe('Roses');
    expect(isZoomed()).toBe(false);
  });

  it('moves with the arrow keys from the buttons above the photo too', async () => {
    await openAt(0);

    dialog()
      .querySelector('.ea-lightbox__zoom')!
      .dispatchEvent(
        new KeyboardEvent('keydown', {
          key: 'ArrowRight',
          bubbles: true,
          cancelable: true,
        }),
      );
    await settle();

    expect(shown()).toBe('Roses');
  });

  it('leaves the arrow keys to scroll a zoomed photo', async () => {
    await openAt(0);
    dialog().querySelector<HTMLButtonElement>('.ea-lightbox__zoom')!.click();
    await settle();

    await press('ArrowRight');

    expect(shown()).toBe('Tulips');
  });

  it('closes back to the thumbnail of the photo last shown', async () => {
    const closed = vi.fn();
    fixture.componentInstance.closed.subscribe(closed);
    await openAt(0);
    await press('ArrowRight');

    dialog().querySelector<HTMLButtonElement>('.ea-dialog__close')!.click();
    await settle();

    expect(dialog().open).toBe(false);
    expect(closed).toHaveBeenCalledTimes(1);
    expect(document.activeElement).toBe(thumbnails()[1]);
  });

  it('opens and closes from code, ignoring a photo it does not have', async () => {
    const closed = vi.fn();
    fixture.componentInstance.closed.subscribe(closed);
    fixture.componentInstance.open(9);
    await settle();
    const outOfRange = dialog().open;

    fixture.componentInstance.open(3);
    await settle();
    const inRange = shown();
    fixture.componentInstance.close();
    await settle();

    expect(outOfRange).toBe(false);
    expect(inRange).toBe('Frost');
    expect(closed).toHaveBeenCalledTimes(1);
    expect(dialog().open).toBe(false);
  });
});
