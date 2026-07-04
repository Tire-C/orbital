import {
  FIRST_PREDICTED_Z,
  L_SORT,
  MADELUNG_ORDER,
  MAX_Z,
  MIN_Z,
  NOBLE_GASES,
  SUBSHELL_CAPACITY,
  toSuperscript,
} from './constants';
import { EXCEPTIONS } from './exceptions';
import type { ElectronConfiguration, Subshell, SubshellLetter } from './types';

function madelungIndex(n: number, l: SubshellLetter): number {
  return MADELUNG_ORDER.findIndex((o) => o.n === n && o.l === l);
}

/** Base Madelung filling, without exceptions. Only includes subshells that get touched. */
function baseFill(z: number): Map<string, Subshell> {
  const occ = new Map<string, Subshell>();
  let remaining = z;
  for (const orb of MADELUNG_ORDER) {
    if (remaining <= 0) break;
    const electrons = Math.min(remaining, orb.capacity);
    occ.set(`${orb.n}${orb.l}`, { n: orb.n, l: orb.l, electrons, capacity: orb.capacity });
    remaining -= electrons;
  }
  return occ;
}

/**
 * Compute the ground-state electron configuration for 1 <= Z <= 118.
 * Madelung filling + experimental exceptions (NIST); for Z >= 104 the
 * configurations are theoretical predictions (isPredicted flag).
 */
export function getConfiguration(z: number): ElectronConfiguration {
  if (!Number.isInteger(z) || z < MIN_Z || z > MAX_Z) {
    throw new RangeError(`Atomic number out of range (1-118): ${z}`);
  }

  const occ = baseFill(z);

  const exception = EXCEPTIONS[z];
  if (exception) {
    for (const [key, electrons] of Object.entries(exception)) {
      const n = Number(key[0]);
      const l = key[1] as SubshellLetter;
      occ.set(key, { n, l, electrons, capacity: SUBSHELL_CAPACITY[l] });
    }
  }

  // Ordered lists, without empty subshells
  const fillOrder: Subshell[] = [];
  for (const orb of MADELUNG_ORDER) {
    const s = occ.get(`${orb.n}${orb.l}`);
    if (s && s.electrons > 0) fillOrder.push({ ...s });
  }
  const display = [...fillOrder].sort((a, b) => a.n - b.n || L_SORT[a.l] - L_SORT[b.l]);

  // Shells (K..Q), without trailing zeros
  const shellsRaw: number[] = [];
  for (const s of fillOrder) {
    shellsRaw[s.n - 1] = (shellsRaw[s.n - 1] ?? 0) + s.electrons;
  }
  const shells = shellsRaw.map((v) => v ?? 0);
  while (shells.length > 0 && shells[shells.length - 1] === 0) shells.pop();

  // Noble-gas core (the largest one with Z' < Z)
  const nobleCore = [...NOBLE_GASES].reverse().find((g) => g.z < z) ?? null;
  let coreLastIndex = -1;
  if (nobleCore) {
    let t = nobleCore.z;
    for (let i = 0; i < MADELUNG_ORDER.length; i++) {
      t -= MADELUNG_ORDER[i].capacity;
      if (t <= 0) {
        coreLastIndex = i;
        break;
      }
    }
  }
  const isOuter = (s: Subshell) => madelungIndex(s.n, s.l) > coreLastIndex;
  const outerFillOrder = fillOrder.filter(isOuter);
  const outer = display.filter(isOuter);

  const valenceShellN = shells.length;
  const valenceElectrons = shells[valenceShellN - 1] ?? 0;

  // Unpaired electrons: Hund's rule applied to each partially filled subshell
  let unpaired = 0;
  for (const s of fillOrder) {
    if (s.electrons > 0 && s.electrons < s.capacity) {
      const half = s.capacity / 2;
      unpaired += s.electrons <= half ? s.electrons : s.capacity - s.electrons;
    }
  }

  return {
    z,
    fillOrder,
    display,
    shells,
    nobleCore,
    outer,
    outerFillOrder,
    valenceShellN,
    valenceElectrons,
    unpaired,
    isException: Boolean(exception),
    isPredicted: z >= FIRST_PREDICTED_Z,
  };
}

export interface FormatOptions {
  /** 'display' = by increasing n (NIST convention); 'fill' = filling order (Aufbau). */
  order?: 'display' | 'fill';
  /** true = condensed notation with the noble-gas core. */
  noble?: boolean;
}

/** Text representation with Unicode superscripts, e.g. "[Ar] 3d¹⁰ 4s¹". */
export function formatConfiguration(cfg: ElectronConfiguration, opts: FormatOptions = {}): string {
  const { order = 'display', noble = true } = opts;
  const parts: string[] = [];
  let subshells: Subshell[];
  if (noble && cfg.nobleCore) {
    parts.push(`[${cfg.nobleCore.symbol}]`);
    subshells = order === 'display' ? cfg.outer : cfg.outerFillOrder;
  } else {
    subshells = order === 'display' ? cfg.display : cfg.fillOrder;
  }
  for (const s of subshells) {
    parts.push(`${s.n}${s.l}${toSuperscript(s.electrons)}`);
  }
  return parts.join(' ');
}

/** Base Madelung configuration (without exceptions), for the teaching comparison in the Aufbau panel. */
export function getMadelungConfiguration(z: number): Subshell[] {
  if (!Number.isInteger(z) || z < MIN_Z || z > MAX_Z) {
    throw new RangeError(`Atomic number out of range (1-118): ${z}`);
  }
  const occ = baseFill(z);
  const list: Subshell[] = [];
  for (const orb of MADELUNG_ORDER) {
    const s = occ.get(`${orb.n}${orb.l}`);
    if (s && s.electrons > 0) list.push({ ...s });
  }
  return list;
}
