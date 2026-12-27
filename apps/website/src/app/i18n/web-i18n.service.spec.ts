import { EagamiI18nService, provideEagamiUi } from '@eagami/ui';

import { PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import {
  UI_LOCALE_LOADERS,
  WEB_LOCALE_CHUNKS,
  type WebLocaleChunk,
} from './locale-chunks';
import { en } from './messages/en';
import { he } from './messages/he';
import { pl } from './messages/pl';
import { WebI18nService } from './web-i18n.service';

const STORAGE_KEY = 'web-locale';

describe('WebI18nService', () => {
  function setup(platform = 'browser'): WebI18nService {
    TestBed.configureTestingModule({
      providers: [
        provideEagamiUi({ localeLoaders: UI_LOCALE_LOADERS }),
        { provide: PLATFORM_ID, useValue: platform },
      ],
    });
    return TestBed.inject(WebI18nService);
  }

  function browserPrefers(...languages: string[]): void {
    vi.spyOn(navigator, 'languages', 'get').mockReturnValue(languages);
  }

  // Loading outlives a test that does not wait for it, and would write into the next one
  const applied = (service: WebI18nService) =>
    vi.waitFor(() => expect(service.applied()).toBe(true));

  beforeEach(() => {
    localStorage.clear();
    browserPrefers('en');
  });

  afterEach(() => {
    vi.restoreAllMocks();
    document.documentElement.removeAttribute('lang');
    document.documentElement.removeAttribute('dir');
  });

  describe('Starting locale', () => {
    it('restores the stored choice ahead of the browser languages', async () => {
      localStorage.setItem(STORAGE_KEY, 'pl');
      browserPrefers('de');

      const service = setup();

      expect(service.locale()).toBe('pl');
      await applied(service);
    });

    it.each([
      ['an exact match in any case', ['PT-br'], 'pt-BR'],
      ['the same language from another region', ['fr-CA'], 'fr-FR'],
      ['the first language the site speaks', ['ja', 'es-MX', 'de'], 'es-ES'],
      ['English when the site speaks none of them', ['ja', 'ko'], 'en'],
    ])('picks %s', async (_, languages, locale) => {
      browserPrefers(...languages);

      const service = setup();

      expect(service.locale()).toBe(locale);
      await applied(service);
    });

    it('ignores a stored value that is not a locale', async () => {
      localStorage.setItem(STORAGE_KEY, 'tlh');

      const service = setup();

      expect(service.locale()).toBe('en');
      await applied(service);
    });

    it('prerenders in English without touching the document', () => {
      localStorage.setItem(STORAGE_KEY, 'pl');

      const service = setup('server');

      expect(service.locale()).toBe('en');
      expect(service.applied()).toBe(false);
      expect(document.documentElement.hasAttribute('lang')).toBe(false);
    });
  });

  describe('Switching', () => {
    it('translates the website and the library together', async () => {
      const service = setup();
      const library = TestBed.inject(EagamiI18nService);
      await applied(service);

      service.setLocale('pl');
      await vi.waitFor(() => expect(service.locale()).toBe('pl'));

      expect(service.messages()).toBe(pl);
      expect(library.locale()).toBe('pl');
      expect(localStorage.getItem(STORAGE_KEY)).toBe('pl');
    });

    it('sets the language and direction of the document', async () => {
      localStorage.setItem(STORAGE_KEY, 'he');
      const service = setup();

      await applied(service);

      expect(service.messages()).toBe(he);
      expect(document.documentElement.lang).toBe('he');
      expect(document.documentElement.dir).toBe('rtl');
    });

    it('falls back to English when a locale fails to load', async () => {
      vi.spyOn(WEB_LOCALE_CHUNKS, 'pl').mockRejectedValue(new Error('offline'));
      localStorage.setItem(STORAGE_KEY, 'pl');
      const service = setup();

      await applied(service);

      expect(service.locale()).toBe('en');
      expect(service.messages()).toBe(en);
      expect(document.documentElement.lang).toBe('en');
    });

    it('switches when the browser blocks local storage', async () => {
      const blocked = () => {
        throw new DOMException('Access is denied', 'SecurityError');
      };
      vi.spyOn(Storage.prototype, 'getItem').mockImplementation(blocked);
      vi.spyOn(Storage.prototype, 'setItem').mockImplementation(blocked);
      const service = setup();
      await applied(service);

      service.setLocale('he');
      await vi.waitFor(() => expect(document.documentElement.lang).toBe('he'));

      expect(service.messages()).toBe(he);
      expect(document.documentElement.dir).toBe('rtl');
    });

    it('applies the latest choice when an earlier one loads after it', async () => {
      const chunk = await WEB_LOCALE_CHUNKS.pl();
      let finishLoading = () => {};
      const slow = new Promise<WebLocaleChunk>(resolve => {
        finishLoading = () => resolve(chunk);
      });
      vi.spyOn(WEB_LOCALE_CHUNKS, 'pl').mockReturnValue(slow);
      const service = setup();
      await applied(service);

      service.setLocale('pl');
      service.setLocale('he');
      await vi.waitFor(() => expect(service.locale()).toBe('he'));
      finishLoading();
      await TestBed.inject(EagamiI18nService).loadLocale('pl');

      expect(service.locale()).toBe('he');
      expect(service.messages()).toBe(he);
    });
  });
});
