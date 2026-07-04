import { SUBSHELL_CAPACITY } from './constants';
import type { SubshellLetter } from './types';

export interface OrbitalBox {
  up: boolean;
  down: boolean;
}

/**
 * Box-and-arrow occupancy of a subshell following Hund's rule and the Pauli
 * principle: single up-spin electrons are placed in each orbital first, then the
 * pairing (down-spin) begins. Returns capacity/2 boxes.
 */
export function orbitalBoxes(letter: SubshellLetter, electrons: number): OrbitalBox[] {
  const capacity = SUBSHELL_CAPACITY[letter];
  const count = capacity / 2;
  const boxes: OrbitalBox[] = [];
  const singles = Math.min(electrons, count);
  const pairs = Math.max(0, electrons - count);
  for (let i = 0; i < count; i++) {
    boxes.push({ up: i < singles, down: i < pairs });
  }
  return boxes;
}
