import { t } from '../i18n';
import type { Category } from '../core/types';

/** Translated category label. */
export function categoryLabel(category: Category): string {
  return t(`cat.${category}` as const);
}

/** Category CSS colour (theme variable, single source of truth). */
export function categoryColor(category: Category): string {
  return `var(--color-cat-${category})`;
}
