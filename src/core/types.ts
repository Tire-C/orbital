/** Lettera del sottoguscio (momento angolare orbitale). */
export type SubshellLetter = 's' | 'p' | 'd' | 'f';

/** Categoria chimica (chiave neutra, tradotta dal layer i18n). */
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
  /** Peso atomico standard IUPAC 2021 abbreviato, oppure "[A]" (numero di massa dell'isotopo più stabile). */
  mass: string;
  category: Category;
  /** Gruppo 1–18; null per le serie interne (lantanidi/attinidi), la cui attribuzione al gruppo 3 è dibattuta. */
  group: number | null;
  period: number;
  block: SubshellLetter;
  /** Elettronegatività di Pauling; null se non definita/misurata. */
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
  /** Sottogusci occupati in ordine di riempimento (Madelung), eccezioni applicate. */
  fillOrder: Subshell[];
  /** Sottogusci occupati ordinati per n crescente poi l (convenzione di visualizzazione NIST). */
  display: Subshell[];
  /** Elettroni per guscio, indice = n-1 (K, L, M, ...); senza zeri finali. */
  shells: number[];
  /** Gas nobile precedente per la notazione abbreviata; null per H e He. */
  nobleCore: NobleCore | null;
  /** Sottogusci oltre il core, in ordine di visualizzazione. */
  outer: Subshell[];
  /** Sottogusci oltre il core, in ordine di riempimento. */
  outerFillOrder: Subshell[];
  /** n del guscio più esterno occupato. */
  valenceShellN: number;
  /** Elettroni nel guscio più esterno (definizione didattica; per i metalli di transizione vedi nota UI). */
  valenceElectrons: number;
  /** Elettroni spaiati stimati con la regola di Hund applicata a ogni sottoguscio. */
  unpaired: number;
  /** true se la configurazione reale devia dalla regola di Madelung. */
  isException: boolean;
  /** true per Z >= 104: configurazione prevista teoricamente, non misurata. */
  isPredicted: boolean;
}
