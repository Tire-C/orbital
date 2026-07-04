import { getConfiguration } from '../core/configuration';
import { getElement } from '../core/elements';
import type { ChemElement, ElectronConfiguration } from '../core/types';

export type View = 'lab' | 'quiz';
export type ConfigOrder = 'display' | 'fill';

export interface Selection {
  element: ChemElement;
  config: ElectronConfiguration;
}

interface State {
  z: number | null;
  compareZ: number | null;
  atomDynamic: boolean;
  configOrder: ConfigOrder;
  view: View;
}

const state: State = {
  z: null,
  compareZ: null,
  atomDynamic: true,
  configOrder: 'display',
  view: 'lab',
};

type Listener = (s: Readonly<State>) => void;
const listeners = new Set<Listener>();

function emit(): void {
  listeners.forEach((fn) => fn(state));
}

export function subscribe(fn: Listener): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function getState(): Readonly<State> {
  return state;
}

/** Selezione primaria risolta (elemento + configurazione), o null se nulla è selezionato. */
export function getSelection(): Selection | null {
  if (state.z === null) return null;
  return { element: getElement(state.z), config: getConfiguration(state.z) };
}

export function getCompareSelection(): Selection | null {
  if (state.compareZ === null) return null;
  return { element: getElement(state.compareZ), config: getConfiguration(state.compareZ) };
}

export function selectElement(z: number): void {
  state.z = z;
  emit();
}

export function setCompare(z: number | null): void {
  state.compareZ = z;
  emit();
}

export function setAtomDynamic(dynamic: boolean): void {
  state.atomDynamic = dynamic;
  emit();
}

export function setConfigOrder(order: ConfigOrder): void {
  state.configOrder = order;
  emit();
}

export function setView(view: View): void {
  state.view = view;
  emit();
}
