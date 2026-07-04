export type Locale = 'it' | 'en' | 'fr' | 'es';

export const LOCALES: ReadonlyArray<Locale> = ['it', 'en', 'fr', 'es'];

export const LOCALE_LABELS: Record<Locale, string> = {
  it: 'Italiano',
  en: 'English',
  fr: 'Français',
  es: 'Español',
};

// Ultimate fallback when the browser language is none of the four; auto-detection
// still serves Italian/French/Spanish browsers their own language.
export const DEFAULT_LOCALE: Locale = 'en';
