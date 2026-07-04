import { getConfiguration } from './configuration';
import { L_SORT, MADELUNG_ORDER, NOBLE_GASES, toSuperscript } from './constants';
import type { Subshell } from './types';

export interface IonConfiguration {
  charge: number;
  electrons: number;
  /** Occupied subshells sorted by increasing n then l. */
  display: Subshell[];
  /** Electrons per shell (K, L, M, ...), trailing zeros removed. */
  shells: number[];
  /** Noble-gas core symbol for the condensed notation, or null. */
  coreSymbol: string | null;
  /** Subshells beyond the noble-gas core, in display order. */
  outer: Subshell[];
}

/**
 * Electron configuration of an ion. Cations lose electrons from the highest n
 * first (then highest l); anions gain electrons continuing the Madelung order.
 */
export function getIonConfiguration(z: number, charge: number): IonConfiguration {
  const occ = new Map<string, Subshell>();
  for (const s of getConfiguration(z).fillOrder) occ.set(`${s.n}${s.l}`, { ...s });

  if (charge > 0) {
    let toRemove = charge;
    const order = [...occ.values()].sort((a, b) => b.n - a.n || L_SORT[b.l] - L_SORT[a.l]);
    for (const s of order) {
      if (toRemove <= 0) break;
      const take = Math.min(toRemove, s.electrons);
      s.electrons -= take;
      toRemove -= take;
      if (s.electrons === 0) occ.delete(`${s.n}${s.l}`);
    }
  } else if (charge < 0) {
    let toAdd = -charge;
    for (const orb of MADELUNG_ORDER) {
      if (toAdd <= 0) break;
      const key = `${orb.n}${orb.l}`;
      const cur = occ.get(key)?.electrons ?? 0;
      const space = orb.capacity - cur;
      if (space <= 0) continue;
      const add = Math.min(space, toAdd);
      occ.set(key, { n: orb.n, l: orb.l, electrons: cur + add, capacity: orb.capacity });
      toAdd -= add;
    }
  }

  const display = [...occ.values()]
    .filter((s) => s.electrons > 0)
    .sort((a, b) => a.n - b.n || L_SORT[a.l] - L_SORT[b.l]);

  const electrons = display.reduce((a, s) => a + s.electrons, 0);

  const shells: number[] = [];
  for (const s of display) shells[s.n - 1] = (shells[s.n - 1] ?? 0) + s.electrons;
  for (let i = 0; i < shells.length; i++) shells[i] = shells[i] ?? 0;
  while (shells.length && shells[shells.length - 1] === 0) shells.pop();

  // Condensed notation: largest noble gas whose electron count <= the ion's
  // (<= so an ion isoelectronic with a noble gas shows e.g. [Ne] with no remainder).
  const core = [...NOBLE_GASES].reverse().find((g) => g.z <= electrons) ?? null;
  let outer = display;
  if (core) {
    let remaining = core.z;
    outer = [];
    for (const s of display) {
      if (remaining >= s.electrons) {
        remaining -= s.electrons;
      } else if (remaining > 0) {
        outer.push({ ...s, electrons: s.electrons - remaining });
        remaining = 0;
      } else {
        outer.push(s);
      }
    }
  }

  return {
    charge,
    electrons,
    display,
    shells,
    coreSymbol: core ? core.symbol : null,
    outer,
  };
}

export function formatIon(ion: IonConfiguration): string {
  const parts: string[] = [];
  if (ion.coreSymbol) parts.push(`[${ion.coreSymbol}]`);
  const list = ion.coreSymbol ? ion.outer : ion.display;
  for (const s of list) parts.push(`${s.n}${s.l}${toSuperscript(s.electrons)}`);
  return parts.join(' ') || '(none)';
}

/** Human-readable ion label, e.g. "Fe³⁺", "O²⁻". */
export function ionLabel(symbol: string, charge: number): string {
  if (charge === 0) return symbol;
  const mag = Math.abs(charge);
  const sign = charge > 0 ? '⁺' : '⁻';
  return `${symbol}${mag > 1 ? toSuperscript(mag) : ''}${sign}`;
}
