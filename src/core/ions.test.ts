import { describe, expect, it } from 'vitest';
import { formatIon, getIonConfiguration, ionLabel } from './ions';
import { orbitalBoxes } from './orbital';
import { oxidationStates } from './oxidation';

describe('ion configurations', () => {
  it('cations remove from the highest shell first', () => {
    expect(formatIon(getIonConfiguration(26, 2))).toBe('[Ar] 3d⁶'); // Fe2+
    expect(formatIon(getIonConfiguration(26, 3))).toBe('[Ar] 3d⁵'); // Fe3+
    expect(formatIon(getIonConfiguration(29, 1))).toBe('[Ar] 3d¹⁰'); // Cu+
    expect(formatIon(getIonConfiguration(29, 2))).toBe('[Ar] 3d⁹'); // Cu2+
    expect(formatIon(getIonConfiguration(82, 2)).endsWith('6s²')).toBe(true); // Pb2+ keeps 6s
  });

  it('isoelectronic ions use the noble-gas symbol', () => {
    expect(formatIon(getIonConfiguration(11, 1))).toBe('[Ne]'); // Na+
    expect(formatIon(getIonConfiguration(8, -2))).toBe('[Ne]'); // O2-
    expect(formatIon(getIonConfiguration(17, -1))).toBe('[Ar]'); // Cl-
    expect(formatIon(getIonConfiguration(20, 2))).toBe('[Ar]'); // Ca2+
  });

  it('electron count matches Z - charge', () => {
    for (const [z, c] of [
      [26, 3],
      [8, -2],
      [13, 3],
      [7, -3],
    ] as const) {
      expect(getIonConfiguration(z, c).electrons).toBe(z - c);
    }
  });

  it('formats ion labels with superscripts', () => {
    expect(ionLabel('Fe', 3)).toBe('Fe³⁺');
    expect(ionLabel('O', -2)).toBe('O²⁻');
    expect(ionLabel('Na', 1)).toBe('Na⁺');
  });
});

describe('orbital box occupancy (Hund / Pauli)', () => {
  it('fills singly before pairing', () => {
    expect(orbitalBoxes('s', 1)).toEqual([{ up: true, down: false }]);
    expect(orbitalBoxes('p', 3)).toEqual([
      { up: true, down: false },
      { up: true, down: false },
      { up: true, down: false },
    ]);
    expect(orbitalBoxes('p', 4)).toEqual([
      { up: true, down: true },
      { up: true, down: false },
      { up: true, down: false },
    ]);
    expect(orbitalBoxes('d', 10).every((b) => b.up && b.down)).toBe(true);
  });
});

describe('oxidation states', () => {
  it('returns curated common states', () => {
    expect(oxidationStates(26)).toEqual([2, 3]);
    expect(oxidationStates(8)).toEqual([-2]);
    expect(oxidationStates(2)).toEqual([]); // He: none
  });
});
