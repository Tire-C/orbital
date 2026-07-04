import { describe, expect, it } from 'vitest';
import { formatConfiguration, getConfiguration, getMadelungConfiguration } from './configuration';
import { ELEMENTS } from './elements';
import { EXCEPTIONS } from './exceptions';
import { normalizeText, resolveQuery, suggest } from './search';
import { ELEMENT_NAMES } from '../i18n/element-names';
import { LOCALES } from '../i18n/locale';

/** "3d10 4s1" -> confronto compatto della parte oltre il core, in ordine di visualizzazione. */
function outerString(z: number): string {
  const cfg = getConfiguration(z);
  return cfg.outer.map((s) => `${s.n}${s.l}${s.electrons}`).join(' ');
}

describe('dataset elementi', () => {
  it('contiene 118 elementi con Z sequenziali', () => {
    expect(ELEMENTS).toHaveLength(118);
    ELEMENTS.forEach((e, i) => expect(e.z).toBe(i + 1));
  });

  it('ha simboli unici', () => {
    const symbols = new Set(ELEMENTS.map((e) => e.symbol));
    expect(symbols.size).toBe(118);
  });

  it('ha periodi corretti anche per le serie f (Ce-Yb = 6, Th-No = 7)', () => {
    for (let z = 58; z <= 70; z++) expect(ELEMENTS[z - 1].period).toBe(6);
    for (let z = 90; z <= 102; z++) expect(ELEMENTS[z - 1].period).toBe(7);
  });

  it('ha 118 nomi per ognuna delle 4 lingue, senza duplicati', () => {
    for (const locale of LOCALES) {
      const names = ELEMENT_NAMES[locale];
      expect(names).toHaveLength(118);
      expect(new Set(names.map(normalizeText)).size).toBe(118);
    }
  });
});

describe('invarianti della configurazione elettronica', () => {
  it('la somma degli elettroni è Z per tutti i 118 elementi (fillOrder, display e gusci)', () => {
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

  it('nessun sottoguscio supera la propria capacità né scende sotto zero', () => {
    for (let z = 1; z <= 118; z++) {
      for (const s of getConfiguration(z).fillOrder) {
        expect(s.electrons).toBeGreaterThan(0);
        expect(s.electrons).toBeLessThanOrEqual(s.capacity);
      }
    }
  });

  it('rifiuta Z fuori intervallo', () => {
    expect(() => getConfiguration(0)).toThrow(RangeError);
    expect(() => getConfiguration(119)).toThrow(RangeError);
    expect(() => getConfiguration(2.5)).toThrow(RangeError);
  });
});

describe('configurazioni di riferimento (NIST)', () => {
  const expected: Record<number, string> = {
    1: '1s1', // H
    2: '1s2', // He
    6: '2s2 2p2', // C
    8: '2s2 2p4', // O
    11: '3s1', // Na
    17: '3s2 3p5', // Cl
    19: '4s1', // K
    20: '4s2', // Ca
    24: '3d5 4s1', // Cr (eccezione)
    26: '3d6 4s2', // Fe
    29: '3d10 4s1', // Cu (eccezione)
    41: '4d4 5s1', // Nb (eccezione)
    42: '4d5 5s1', // Mo (eccezione)
    44: '4d7 5s1', // Ru (eccezione)
    45: '4d8 5s1', // Rh (eccezione)
    46: '4d10', // Pd (eccezione, nessun 5s)
    47: '4d10 5s1', // Ag (eccezione)
    57: '5d1 6s2', // La (eccezione: niente 4f)
    58: '4f1 5d1 6s2', // Ce (eccezione)
    64: '4f7 5d1 6s2', // Gd (eccezione)
    78: '4f14 5d9 6s1', // Pt (eccezione)
    79: '4f14 5d10 6s1', // Au (eccezione)
    80: '4f14 5d10 6s2', // Hg (regolare)
    89: '6d1 7s2', // Ac (eccezione: niente 5f)
    90: '6d2 7s2', // Th (eccezione: niente 5f)
    91: '5f2 6d1 7s2', // Pa (eccezione)
    92: '5f3 6d1 7s2', // U (eccezione)
    103: '5f14 7s2 7p1', // Lr (eccezione: 7p invece di 6d)
    118: '5f14 6d10 7s2 7p6', // Og (prevista)
  };

  for (const [zStr, conf] of Object.entries(expected)) {
    const z = Number(zStr);
    it(`Z=${z} -> [core] ${conf}`, () => {
      expect(outerString(z)).toBe(conf);
    });
  }

  it('usa il core del gas nobile corretto', () => {
    expect(getConfiguration(1).nobleCore).toBeNull();
    expect(getConfiguration(2).nobleCore).toBeNull();
    expect(getConfiguration(3).nobleCore?.symbol).toBe('He');
    expect(getConfiguration(29).nobleCore?.symbol).toBe('Ar');
    expect(getConfiguration(79).nobleCore?.symbol).toBe('Xe');
    expect(getConfiguration(92).nobleCore?.symbol).toBe('Rn');
    expect(getConfiguration(118).nobleCore?.symbol).toBe('Rn');
  });

  it('formatta la notazione abbreviata con apici Unicode', () => {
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

describe('gusci, valenza, elettroni spaiati', () => {
  it('distribuzione nei gusci', () => {
    expect(getConfiguration(19).shells).toEqual([2, 8, 8, 1]); // K
    expect(getConfiguration(26).shells).toEqual([2, 8, 14, 2]); // Fe
    expect(getConfiguration(46).shells).toEqual([2, 8, 18, 18]); // Pd: niente 5° guscio
    expect(getConfiguration(92).shells).toEqual([2, 8, 18, 32, 21, 9, 2]); // U
  });

  it('guscio di valenza ed elettroni esterni', () => {
    expect(getConfiguration(8).valenceShellN).toBe(2);
    expect(getConfiguration(8).valenceElectrons).toBe(6);
    expect(getConfiguration(26).valenceShellN).toBe(4);
    expect(getConfiguration(26).valenceElectrons).toBe(2);
    expect(getConfiguration(46).valenceShellN).toBe(4);
    expect(getConfiguration(46).valenceElectrons).toBe(18);
  });

  it('elettroni spaiati (regola di Hund per sottoguscio)', () => {
    expect(getConfiguration(1).unpaired).toBe(1); // H
    expect(getConfiguration(2).unpaired).toBe(0); // He
    expect(getConfiguration(7).unpaired).toBe(3); // N: 2p3
    expect(getConfiguration(24).unpaired).toBe(6); // Cr: 3d5 4s1
    expect(getConfiguration(26).unpaired).toBe(4); // Fe: 3d6
    expect(getConfiguration(46).unpaired).toBe(0); // Pd: 4d10 -> diamagnetico
  });

  it('flag eccezione e previsione', () => {
    for (const z of Object.keys(EXCEPTIONS).map(Number)) {
      expect(getConfiguration(z).isException, `Z=${z}`).toBe(true);
    }
    expect(getConfiguration(26).isException).toBe(false);
    expect(getConfiguration(103).isPredicted).toBe(false);
    expect(getConfiguration(104).isPredicted).toBe(true);
  });

  it('la configurazione di Madelung base differisce solo dove atteso', () => {
    const madelungLa = getMadelungConfiguration(57)
      .map((s) => `${s.n}${s.l}${s.electrons}`)
      .join(' ');
    expect(madelungLa.endsWith('6s2 4f1')).toBe(true); // base: 4f1, la realtà è 5d1
  });
});

describe('ricerca multilingua', () => {
  it('risolve per numero atomico, simbolo e nome in ogni lingua', () => {
    expect(resolveQuery('26')).toBe(26);
    expect(resolveQuery('Fe')).toBe(26);
    expect(resolveQuery('ferro')).toBe(26); // it
    expect(resolveQuery('iron')).toBe(26); // en
    expect(resolveQuery('fer')).toBe(26); // fr
    expect(resolveQuery('hierro')).toBe(26); // es
    expect(resolveQuery('Hélium')).toBe(2); // accenti
    expect(resolveQuery('helium')).toBe(2); // senza accenti
    expect(resolveQuery('oro')).toBe(79); // it/es
    expect(resolveQuery('119')).toBeNull();
    expect(resolveQuery('xyz')).toBeNull();
    expect(resolveQuery('')).toBeNull();
  });

  it('suggerisce per prefisso con priorità al simbolo esatto', () => {
    const hits = suggest('fe');
    expect(hits[0]).toBe(26); // simbolo esatto Fe
    expect(hits).toContain(100); // Fermio/Fermium
    expect(suggest('au')[0]).toBe(79);
    expect(suggest('7')[0]).toBe(7);
    expect(suggest('')).toEqual([]);
  });
});
