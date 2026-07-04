import { el } from './dom';
import { getLocale, LOCALE_LABELS, LOCALES, setLocale, type Locale } from '../i18n';

/** Selettore lingua compatto (IT/EN/FR/ES) come menu a tendina nativo accessibile. */
export function createLanguageSwitcher(): HTMLElement {
  const select = el('select', {
    class: 'btn-ghost cursor-pointer rounded-lg px-2 py-1.5 text-xs font-bold uppercase',
    'aria-label': 'Language',
  }) as HTMLSelectElement;

  for (const loc of LOCALES) {
    const opt = el('option', { value: loc, text: loc.toUpperCase() });
    if (loc === getLocale()) opt.selected = true;
    select.append(opt);
  }
  // Aggiorna il titolo accessibile con la lingua corrente
  select.title = LOCALE_LABELS[getLocale()];
  select.addEventListener('change', () => {
    setLocale(select.value as Locale);
  });
  return select;
}
