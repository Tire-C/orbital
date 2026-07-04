import { ELEMENTS } from './elements';
import { MAX_Z, MIN_Z } from './constants';
import { ELEMENT_NAMES } from '../i18n/element-names';
import { LOCALES } from '../i18n/locale';

/** Lowercase + strip accents/diacritics, for lenient search across the four languages. */
export function normalizeText(s: string): string {
  return s
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .trim()
    .toLowerCase();
}

// Normalized-name -> Z index, built once across all languages.
const nameIndex = new Map<string, number>();
for (const locale of LOCALES) {
  ELEMENT_NAMES[locale].forEach((name, i) => {
    const key = normalizeText(name);
    if (!nameIndex.has(key)) nameIndex.set(key, i + 1);
  });
}

/** Resolve an exact query: atomic number, symbol, or full name in any of the four languages. */
export function resolveQuery(query: string): number | null {
  const q = normalizeText(query);
  if (!q) return null;
  if (/^\d+$/.test(q)) {
    const z = Number(q);
    return z >= MIN_Z && z <= MAX_Z ? z : null;
  }
  const bySymbol = ELEMENTS.find((e) => e.symbol.toLowerCase() === q);
  if (bySymbol) return bySymbol.z;
  return nameIndex.get(q) ?? null;
}

/**
 * Suggestions ranked by relevance (exact symbol > exact name > prefixes > substrings).
 * Returns unique atomic numbers.
 */
export function suggest(query: string, limit = 8): number[] {
  const q = normalizeText(query);
  if (!q) return [];
  const scores = new Map<number, number>();
  const bump = (z: number, score: number) => {
    if ((scores.get(z) ?? 0) < score) scores.set(z, score);
  };

  if (/^\d+$/.test(q)) {
    const z = Number(q);
    if (z >= MIN_Z && z <= MAX_Z) bump(z, 100);
    for (const e of ELEMENTS) {
      if (e.z !== z && String(e.z).startsWith(q)) bump(e.z, 30);
    }
  } else {
    for (const e of ELEMENTS) {
      const sym = e.symbol.toLowerCase();
      if (sym === q) bump(e.z, 100);
      else if (sym.startsWith(q)) bump(e.z, 80);
    }
    for (const locale of LOCALES) {
      ELEMENT_NAMES[locale].forEach((name, i) => {
        const n = normalizeText(name);
        if (n === q) bump(i + 1, 95);
        else if (n.startsWith(q)) bump(i + 1, 70);
        else if (q.length >= 3 && n.includes(q)) bump(i + 1, 40);
      });
    }
  }

  return [...scores.entries()]
    .sort((a, b) => b[1] - a[1] || a[0] - b[0])
    .slice(0, limit)
    .map(([z]) => z);
}
