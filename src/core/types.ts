/** Subshell letter (orbital angular momentum). */
export type SubshellLetter = 's' | 'p' | 'd' | 'f';

/** Standard state at 25 °C. */
export type StandardState = 'solid' | 'liquid' | 'gas';

/** Extended physical properties (see element-data.ts). */
export interface ElementData {
  state: StandardState | null;
  meltK: number | null;
  boilK: number | null;
  /** g/cm³ for solids/liquids, g/L for gases. */
  density: number | null;
  /** First ionization energy, kJ/mol. */
  ionizationFirst: number | null;
  /** Electron affinity, kJ/mol. */
  electronAffinity: number | null;
  /** Year or discoverer (as recorded by the source dataset). */
  discovery: string | null;
}

/** Chemical category (neutral key, translated by the i18n layer). */
export type Category =
  | 'alkali-metal'
  | 'alkaline-earth'
  | 'transition-metal'
  | 'post-transition'
  | 'metalloid'
  | 'nonmetal'
  | 'halogen'
  | 'noble-gas'
  | 'lanthanide'
  | 'actinide';

export interface ChemElement {
  z: number;
  symbol: string;
  /** Abbreviated IUPAC 2021 standard atomic weight, or "[A]" (mass number of the most stable isotope). */
  mass: string;
  category: Category;
  /** Group 1-18; null for the inner series (lanthanides/actinides), whose group-3 assignment is debated. */
  group: number | null;
  period: number;
  block: SubshellLetter;
  /** Pauling electronegativity; null when undefined/unmeasured. */
  electronegativity: number | null;
}

export interface Subshell {
  n: number;
  l: SubshellLetter;
  electrons: number;
  capacity: number;
}

export interface NobleCore {
  z: number;
  symbol: string;
}

export interface ElectronConfiguration {
  z: number;
  /** Occupied subshells in filling (Madelung) order, with exceptions applied. */
  fillOrder: Subshell[];
  /** Occupied subshells sorted by increasing n then l (NIST display convention). */
  display: Subshell[];
  /** Electrons per shell, index = n-1 (K, L, M, ...); trailing zeros removed. */
  shells: number[];
  /** Preceding noble gas for the condensed notation; null for H and He. */
  nobleCore: NobleCore | null;
  /** Subshells beyond the core, in display order. */
  outer: Subshell[];
  /** Subshells beyond the core, in filling order. */
  outerFillOrder: Subshell[];
  /** n of the outermost occupied shell. */
  valenceShellN: number;
  /** Electrons in the outermost shell (teaching definition; see UI note for transition metals). */
  valenceElectrons: number;
  /** Unpaired electrons estimated with Hund's rule applied to each subshell. */
  unpaired: number;
  /** true when the real configuration deviates from the Madelung rule. */
  isException: boolean;
  /** true for Z >= 104: theoretically predicted configuration, not measured. */
  isPredicted: boolean;
}
