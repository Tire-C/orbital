import { it, type Dict } from './it';
import { en } from './en';
import { fr } from './fr';
import { es } from './es';
import { ELEMENT_NAMES } from './element-names';
import { DEFAULT_LOCALE, LOCALES, type Locale } from './locale';

export { LOCALES, LOCALE_LABELS, type Locale } from './locale';
export type TKey = keyof Dict;

const DICTS: Record<Locale, Dict> = { it, en, fr, es };
const STORAGE_KEY = 'orbitalpro.locale';

function isLocale(value: string | null): value is Locale {
  return value !== null && (LOCALES as ReadonlyArray<string>).includes(value);
}

function detectInitial(): Locale {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isLocale(saved)) return saved;
  } catch {
    /* localStorage unavailable */
  }
  const nav = navigator.language.slice(0, 2).toLowerCase();
  return isLocale(nav) ? nav : DEFAULT_LOCALE;
}

let current: Locale = detectInitial();
const listeners = new Set<() => void>();

export function getLocale(): Locale {
  return current;
}

export function setLocale(locale: Locale): void {
  if (locale === current) return;
  current = locale;
  try {
    localStorage.setItem(STORAGE_KEY, locale);
  } catch {
    /* ignore */
  }
  document.documentElement.lang = locale;
  listeners.forEach((fn) => fn());
}

/** Register a callback run on every language change. Returns the cleanup function. */
export function onLocaleChange(fn: () => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/** Translate a key, with optional interpolation of {placeholders}. */
export function t(key: TKey, params?: Record<string, string | number>): string {
  const template = DICTS[current][key] ?? DICTS[DEFAULT_LOCALE][key] ?? key;
  if (!params) return template;
  return template.replace(/\{(\w+)\}/g, (_, name: string) =>
    name in params ? String(params[name]) : `{${name}}`
  );
}

/** Element name (Z) in the active language. */
export function elementName(z: number): string {
  return ELEMENT_NAMES[current][z - 1] ?? ELEMENT_NAMES[DEFAULT_LOCALE][z - 1] ?? `#${z}`;
}
