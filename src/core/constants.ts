import type { SubshellLetter } from './types';

export const SUBSHELL_CAPACITY: Record<SubshellLetter, number> = { s: 2, p: 6, d: 10, f: 14 };

/** Ordine di riempimento secondo la regola di Madelung (n + l crescente, poi n crescente). */
export const MADELUNG_ORDER: ReadonlyArray<{ n: number; l: SubshellLetter; capacity: number }> = [
  { n: 1, l: 's', capacity: 2 },
  { n: 2, l: 's', capacity: 2 },
  { n: 2, l: 'p', capacity: 6 },
  { n: 3, l: 's', capacity: 2 },
  { n: 3, l: 'p', capacity: 6 },
  { n: 4, l: 's', capacity: 2 },
  { n: 3, l: 'd', capacity: 10 },
  { n: 4, l: 'p', capacity: 6 },
  { n: 5, l: 's', capacity: 2 },
  { n: 4, l: 'd', capacity: 10 },
  { n: 5, l: 'p', capacity: 6 },
  { n: 6, l: 's', capacity: 2 },
  { n: 4, l: 'f', capacity: 14 },
  { n: 5, l: 'd', capacity: 10 },
  { n: 6, l: 'p', capacity: 6 },
  { n: 7, l: 's', capacity: 2 },
  { n: 5, l: 'f', capacity: 14 },
  { n: 6, l: 'd', capacity: 10 },
  { n: 7, l: 'p', capacity: 6 },
];

export const SHELL_LABELS = ['K', 'L', 'M', 'N', 'O', 'P', 'Q'] as const;

/** Gas nobili in ordine crescente, per la notazione abbreviata. */
export const NOBLE_GASES: ReadonlyArray<{ z: number; symbol: string }> = [
  { z: 2, symbol: 'He' },
  { z: 10, symbol: 'Ne' },
  { z: 18, symbol: 'Ar' },
  { z: 36, symbol: 'Kr' },
  { z: 54, symbol: 'Xe' },
  { z: 86, symbol: 'Rn' },
  { z: 118, symbol: 'Og' },
];

export const L_SORT: Record<SubshellLetter, number> = { s: 0, p: 1, d: 2, f: 3 };

export const MIN_Z = 1;
export const MAX_Z = 118;

/** Da Z = 104 (Rf) in poi le configurazioni sono previsioni teoriche. */
export const FIRST_PREDICTED_Z = 104;

const SUPERSCRIPTS: Record<string, string> = {
  '0': '⁰',
  '1': '¹',
  '2': '²',
  '3': '³',
  '4': '⁴',
  '5': '⁵',
  '6': '⁶',
  '7': '⁷',
  '8': '⁸',
  '9': '⁹',
};

/** Converte un intero in apici Unicode (per testo puro, es. copia negli appunti). */
export function toSuperscript(value: number): string {
  return String(value)
    .split('')
    .map((c) => SUPERSCRIPTS[c] ?? c)
    .join('');
}
