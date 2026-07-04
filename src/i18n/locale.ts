export type Locale = 'it' | 'en' | 'fr' | 'es';

export const LOCALES: ReadonlyArray<Locale> = ['it', 'en', 'fr', 'es'];

export const LOCALE_LABELS: Record<Locale, string> = {
  it: 'Italiano',
  en: 'English',
  fr: 'Français',
  es: 'Español',
};

export const DEFAULT_LOCALE: Locale = 'it';
