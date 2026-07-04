/**
 * Known exceptions to the Madelung rule for ground states.
 * Source: NIST Atomic Spectra Database (ground-state configurations)
 * and the CRC Handbook of Chemistry and Physics.
 *
 * Each entry lists the subshells that DIFFER from the base filling, with the
 * final absolute value. Zero is significant: it clears a subshell that the base
 * filling would have populated (e.g. La: the base 4f1 must be removed).
 */
export const EXCEPTIONS: Readonly<Record<number, Readonly<Record<string, number>>>> = {
  24: { '4s': 1, '3d': 5 }, // Cr
  29: { '4s': 1, '3d': 10 }, // Cu
  41: { '5s': 1, '4d': 4 }, // Nb
  42: { '5s': 1, '4d': 5 }, // Mo
  44: { '5s': 1, '4d': 7 }, // Ru
  45: { '5s': 1, '4d': 8 }, // Rh
  46: { '5s': 0, '4d': 10 }, // Pd
  47: { '5s': 1, '4d': 10 }, // Ag
  57: { '4f': 0, '5d': 1 }, // La
  58: { '4f': 1, '5d': 1 }, // Ce
  64: { '4f': 7, '5d': 1 }, // Gd
  78: { '6s': 1, '5d': 9 }, // Pt
  79: { '6s': 1, '5d': 10 }, // Au
  89: { '5f': 0, '6d': 1 }, // Ac
  90: { '5f': 0, '6d': 2 }, // Th
  91: { '5f': 2, '6d': 1 }, // Pa
  92: { '5f': 3, '6d': 1 }, // U
  93: { '5f': 4, '6d': 1 }, // Np
  96: { '5f': 7, '6d': 1 }, // Cm
  103: { '6d': 0, '7p': 1 }, // Lr
};
