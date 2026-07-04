import { t } from '../i18n';
import type { Category } from '../core/types';

/** Etichetta tradotta della categoria. */
export function categoryLabel(category: Category): string {
  return t(`cat.${category}` as const);
}

/** Colore CSS della categoria (variabile del tema, unica fonte di verità). */
export function categoryColor(category: Category): string {
  return `var(--color-cat-${category})`;
}
