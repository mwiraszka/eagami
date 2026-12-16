import type { EagamiLocaleBundle } from './i18n.types';
import {
  ar,
  de,
  el,
  en,
  esES,
  frFR,
  he,
  hi,
  is,
  nl,
  pl,
  ptBR,
  ru,
  uk,
  zhCN,
} from './messages';

/**
 * Every built-in locale bundle. Registering this pulls all shipped languages
 * into the bundle; import individual locales instead to keep it lean.
 */
export const EAGAMI_ALL_LOCALES: readonly EagamiLocaleBundle[] = [
  en,
  frFR,
  el,
  pl,
  esES,
  de,
  ptBR,
  zhCN,
  is,
  nl,
  uk,
  ru,
  he,
  ar,
  hi,
];
