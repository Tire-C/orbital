/**
 * Common oxidation states (most representative first), for teaching the ion
 * configurations. Curated for the well-characterised elements (Z 1-96) from
 * standard chemistry references; empty where not commonly taught or uncertain
 * (noble gases and most superheavy elements). Excludes the neutral 0 state.
 */
export const COMMON_OXIDATION: Readonly<Record<number, ReadonlyArray<number>>> = {
  1: [1, -1], // H
  3: [1], // Li
  4: [2], // Be
  5: [3], // B
  6: [4, -4, 2], // C
  7: [-3, 3, 5], // N
  8: [-2], // O
  9: [-1], // F
  11: [1], // Na
  12: [2], // Mg
  13: [3], // Al
  14: [4, -4], // Si
  15: [-3, 3, 5], // P
  16: [-2, 4, 6], // S
  17: [-1, 1, 5, 7], // Cl
  19: [1], // K
  20: [2], // Ca
  21: [3], // Sc
  22: [4, 3], // Ti
  23: [5, 4, 3, 2], // V
  24: [3, 6, 2], // Cr
  25: [2, 4, 7], // Mn
  26: [2, 3], // Fe
  27: [2, 3], // Co
  28: [2], // Ni
  29: [2, 1], // Cu
  30: [2], // Zn
  31: [3], // Ga
  32: [4, 2], // Ge
  33: [-3, 3, 5], // As
  34: [-2, 4, 6], // Se
  35: [-1, 1, 5], // Br
  37: [1], // Rb
  38: [2], // Sr
  39: [3], // Y
  40: [4], // Zr
  41: [5], // Nb
  42: [6, 4], // Mo
  43: [7], // Tc
  44: [3, 4], // Ru
  45: [3], // Rh
  46: [2, 4], // Pd
  47: [1], // Ag
  48: [2], // Cd
  49: [3], // In
  50: [4, 2], // Sn
  51: [3, 5], // Sb
  52: [-2, 4, 6], // Te
  53: [-1, 1, 5, 7], // I
  54: [2, 4, 6], // Xe
  55: [1], // Cs
  56: [2], // Ba
  57: [3], // La
  58: [3, 4], // Ce
  59: [3], // Pr
  60: [3], // Nd
  61: [3], // Pm
  62: [3, 2], // Sm
  63: [3, 2], // Eu
  64: [3], // Gd
  65: [3], // Tb
  66: [3], // Dy
  67: [3], // Ho
  68: [3], // Er
  69: [3], // Tm
  70: [3, 2], // Yb
  71: [3], // Lu
  72: [4], // Hf
  73: [5], // Ta
  74: [6, 4], // W
  75: [7, 4], // Re
  76: [4, 8], // Os
  77: [3, 4], // Ir
  78: [2, 4], // Pt
  79: [3, 1], // Au
  80: [2, 1], // Hg
  81: [1, 3], // Tl
  82: [2, 4], // Pb
  83: [3, 5], // Bi
  84: [2, 4], // Po
  85: [-1, 1], // At
  87: [1], // Fr
  88: [2], // Ra
  89: [3], // Ac
  90: [4], // Th
  91: [5, 4], // Pa
  92: [6, 4], // U
  93: [5], // Np
  94: [4], // Pu
  95: [3], // Am
  96: [3], // Cm
};

/** Common oxidation states for an element (most representative first); empty if none curated. */
export function oxidationStates(z: number): ReadonlyArray<number> {
  return COMMON_OXIDATION[z] ?? [];
}
