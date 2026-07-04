import { describe, expect, it } from 'vitest';
import { formatConfiguration, getConfiguration, getMadelungConfiguration } from './configuration';
import { ELEMENTS } from './elements';
import { EXCEPTIONS } from './exceptions';
import { normalizeText, resolveQuery, suggest } from './search';
import { ELEMENT_NAMES } from '../i18n/element-names';
import { LOCALES } from '../i18n/locale';

/** "3d10 4s1" -> compact comparison of the part beyond the core, in display order. */
function outerString(z: number): string {
  const cfg = getConfiguration(z);
  return cfg.outer.map((s) => `${s.n}${s.l}${s.electrons}`).join(' ');
}

describe('element dataset', () => {
  it('contains 118 elements with sequential Z', () => {
    expect(ELEMENTS).toHaveLength(118);
    ELEMENTS.forEach((e, i) => expect(e.z).toBe(i + 1));
  });

  it('has unique symbols', () => {
    const symbols = new Set(ELEMENTS.map((e) => e.symbol));
    expect(symbols.size).toBe(118);
  });

  it('has correct periods for the f-block (Ce-Yb = 6, Th-No = 7)', () => {
    for (let z = 58; z <= 70; z++) expect(ELEMENTS[z - 1].period).toBe(6);
    for (let z = 90; z <= 102; z++) expect(ELEMENTS[z - 1].period).toBe(7);
  });

  it('has 118 names per language, without duplicates', () => {
    for (const locale of LOCALES) {
      const names = ELEMENT_NAMES[locale];
      expect(names).toHaveLength(118);
      expect(new Set(names.map(normalizeText)).size).toBe(118);
    }
  });
});

describe('electron configuration invariants', () => {
  it('electron sum equals Z for all 118 elements (fillOrder, display and shells)', () => {
    for (let z = 1; z <= 118; z++) {
      const cfg = getConfiguration(z);
      const sumFill = cfg.fillOrder.reduce((a, s) => a + s.electrons, 0);
      const sumDisplay = cfg.display.reduce((a, s) => a + s.electrons, 0);
      const sumShells = cfg.shells.reduce((a, b) => a + b, 0);
      expect(sumFill, `Z=${z}`).toBe(z);
      expect(sumDisplay, `Z=${z}`).toBe(z);
      expect(sumShells, `Z=${z}`).toBe(z);
    }
  });

  it('no subshell exceeds its capacity or drops below zero', () => {
    for (let z = 1; z <= 118; z++) {
      for (const s of getConfiguration(z).fillOrder) {
        expect(s.electrons).toBeGreaterThan(0);
        expect(s.electrons).toBeLessThanOrEqual(s.capacity);
      }
    }
  });

  it('rejects out-of-range Z', () => {
    expect(() => getConfiguration(0)).toThrow(RangeError);
    expect(() => getConfiguration(119)).toThrow(RangeError);
    expect(() => getConfiguration(2.5)).toThrow(RangeError);
  });
});

describe('reference configurations (NIST)', () => {
  const expected: Record<number, string> = {
    1: '1s1', // H
    2: '1s2', // He
    6: '2s2 2p2', // C
    8: '2s2 2p4', // O
    11: '3s1', // Na
    17: '3s2 3p5', // Cl
    19: '4s1', // K
    20: '4s2', // Ca
    24: '3d5 4s1', // Cr (exception)
    26: '3d6 4s2', // Fe
    29: '3d10 4s1', // Cu (exception)
    41: '4d4 5s1', // Nb (exception)
    42: '4d5 5s1', // Mo (exception)
    44: '4d7 5s1', // Ru (exception)
    45: '4d8 5s1', // Rh (exception)
    46: '4d10', // Pd (exception, no 5s)
    47: '4d10 5s1', // Ag (exception)
    57: '5d1 6s2', // La (exception: no 4f)
    58: '4f1 5d1 6s2', // Ce (exception)
    64: '4f7 5d1 6s2', // Gd (exception)
    78: '4f14 5d9 6s1', // Pt (exception)
    79: '4f14 5d10 6s1', // Au (exception)
    80: '4f14 5d10 6s2', // Hg (regular)
    89: '6d1 7s2', // Ac (exception: no 5f)
    90: '6d2 7s2', // Th (exception: no 5f)
    91: '5f2 6d1 7s2', // Pa (exception)
    92: '5f3 6d1 7s2', // U (exception)
    103: '5f14 7s2 7p1', // Lr (exception: 7p instead of 6d)
    118: '5f14 6d10 7s2 7p6', // Og (predicted)
  };

  for (const [zStr, conf] of Object.entries(expected)) {
    const z = Number(zStr);
    it(`Z=${z} -> [core] ${conf}`, () => {
      expect(outerString(z)).toBe(conf);
    });
  }

  it('uses the correct noble-gas core', () => {
    expect(getConfiguration(1).nobleCore).toBeNull();
    expect(getConfiguration(2).nobleCore).toBeNull();
    expect(getConfiguration(3).nobleCore?.symbol).toBe('He');
    expect(getConfiguration(29).nobleCore?.symbol).toBe('Ar');
    expect(getConfiguration(79).nobleCore?.symbol).toBe('Xe');
    expect(getConfiguration(92).nobleCore?.symbol).toBe('Rn');
    expect(getConfiguration(118).nobleCore?.symbol).toBe('Rn');
  });

  it('formats the condensed notation with Unicode superscripts', () => {
    expect(formatConfiguration(getConfiguration(29))).toBe('[Ar] 3d¹⁰ 4s¹');
    expect(formatConfiguration(getConfiguration(8))).toBe('[He] 2s² 2p⁴');
    expect(formatConfiguration(getConfiguration(1))).toBe('1s¹');
    expect(formatConfiguration(getConfiguration(26), { noble: false })).toBe(
      '1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁶ 4s²'
    );
    expect(formatConfiguration(getConfiguration(26), { order: 'fill', noble: false })).toBe(
      '1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d⁶'
    );
  });
});

describe('shells, valence, unpaired electrons', () => {
  it('shell distribution', () => {
    expect(getConfiguration(19).shells).toEqual([2, 8, 8, 1]); // K
    expect(getConfiguration(26).shells).toEqual([2, 8, 14, 2]); // Fe
    expect(getConfiguration(46).shells).toEqual([2, 8, 18, 18]); // Pd: no 5th shell
    expect(getConfiguration(92).shells).toEqual([2, 8, 18, 32, 21, 9, 2]); // U
  });

  it('valence shell and outer electrons', () => {
    expect(getConfiguration(8).valenceShellN).toBe(2);
    expect(getConfiguration(8).valenceElectrons).toBe(6);
    expect(getConfiguration(26).valenceShellN).toBe(4);
    expect(getConfiguration(26).valenceElectrons).toBe(2);
    expect(getConfiguration(46).valenceShellN).toBe(4);
    expect(getConfiguration(46).valenceElectrons).toBe(18);
  });

  it('unpaired electrons (Hund per subshell)', () => {
    expect(getConfiguration(1).unpaired).toBe(1); // H
    expect(getConfiguration(2).unpaired).toBe(0); // He
    expect(getConfiguration(7).unpaired).toBe(3); // N: 2p3
    expect(getConfiguration(24).unpaired).toBe(6); // Cr: 3d5 4s1
    expect(getConfiguration(26).unpaired).toBe(4); // Fe: 3d6
    expect(getConfiguration(46).unpaired).toBe(0); // Pd: 4d10 -> diamagnetic
  });

  it('exception and prediction flags', () => {
    for (const z of Object.keys(EXCEPTIONS).map(Number)) {
      expect(getConfiguration(z).isException, `Z=${z}`).toBe(true);
    }
    expect(getConfiguration(26).isException).toBe(false);
    expect(getConfiguration(103).isPredicted).toBe(false);
    expect(getConfiguration(104).isPredicted).toBe(true);
  });

  it('base Madelung configuration differs only where expected', () => {
    const madelungLa = getMadelungConfiguration(57)
      .map((s) => `${s.n}${s.l}${s.electrons}`)
      .join(' ');
    expect(madelungLa.endsWith('6s2 4f1')).toBe(true); // base: 4f1, reality is 5d1
  });
});

describe('multilingual search', () => {
  it('resolves by atomic number, symbol and name in every language', () => {
    expect(resolveQuery('26')).toBe(26);
    expect(resolveQuery('Fe')).toBe(26);
    expect(resolveQuery('ferro')).toBe(26); // it
    expect(resolveQuery('iron')).toBe(26); // en
    expect(resolveQuery('fer')).toBe(26); // fr
    expect(resolveQuery('hierro')).toBe(26); // es
    expect(resolveQuery('Hélium')).toBe(2); // accents
    expect(resolveQuery('helium')).toBe(2); // without accents
    expect(resolveQuery('oro')).toBe(79); // it/es
    expect(resolveQuery('119')).toBeNull();
    expect(resolveQuery('xyz')).toBeNull();
    expect(resolveQuery('')).toBeNull();
  });

  it('suggests by prefix with priority to the exact symbol', () => {
    const hits = suggest('fe');
    expect(hits[0]).toBe(26); // exact symbol Fe
    expect(hits).toContain(100); // Fermium
    expect(suggest('au')[0]).toBe(79);
    expect(suggest('7')[0]).toBe(7);
    expect(suggest('')).toEqual([]);
  });
});
