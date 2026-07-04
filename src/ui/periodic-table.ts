import { el, mount } from './dom';
import { ELEMENTS } from '../core/elements';
import { categoryColor } from './category';
import { elementName, t } from '../i18n';
import { selectElement } from './state';
import type { ChemElement } from '../core/types';

interface Pos {
  col: number;
  row: number;
}

/** Posizione nella griglia principale (18 colonne). null = elemento del blocco f (righe separate). */
function mainPos(e: ChemElement): Pos | null {
  if (e.z === 1) return { col: 1, row: 1 };
  if (e.z === 2) return { col: 18, row: 1 };
  if (e.group === null) return null;
  return { col: e.group, row: e.period };
}

/** Riga 9 = lantanidi, riga 10 = attinidi; colonne 3..17. */
function fBlockPos(e: ChemElement): Pos | null {
  if (e.z >= 57 && e.z <= 71) return { col: 3 + (e.z - 57), row: 9 };
  if (e.z >= 89 && e.z <= 103) return { col: 3 + (e.z - 89), row: 10 };
  return null;
}

function cell(e: ChemElement, pos: Pos, activeZ: number | null): HTMLElement {
  const color = categoryColor(e.category);
  const active = e.z === activeZ;
  const btn = el('button', {
    type: 'button',
    class:
      'group relative flex flex-col items-center justify-center rounded-[5px] border bg-lab-900/70 transition-all hover:z-10 hover:scale-[1.15] hover:shadow-lg',
    style: `grid-column:${pos.col};grid-row:${pos.row};border-color:color-mix(in srgb, ${color} ${
      active ? '100%' : '32%'
    }, transparent);${active ? `box-shadow:0 0 0 2px ${color};` : ''}`,
    'data-z': String(e.z),
    'aria-label': t('ptable.selectAria', { name: elementName(e.z), z: e.z }),
    'aria-pressed': active ? 'true' : 'false',
  });
  btn.append(
    el('span', { class: 'absolute left-[3px] top-[1px] font-mono text-[7px] text-lab-muted', text: String(e.z) }),
    el('span', {
      class: 'font-mono text-[11px] font-bold leading-none sm:text-sm',
      style: `color:${color}`,
      text: e.symbol,
    })
  );
  btn.addEventListener('click', () => selectElement(e.z));
  return btn;
}

function placeholder(label: string, targetZ: number, pos: Pos): HTMLElement {
  const btn = el('button', {
    type: 'button',
    class:
      'flex items-center justify-center rounded-[5px] border border-dashed border-lab-600 bg-lab-900/40 font-mono text-[7px] text-lab-muted transition-colors hover:border-accent hover:text-accent sm:text-[9px]',
    style: `grid-column:${pos.col};grid-row:${pos.row}`,
    text: label,
  });
  btn.addEventListener('click', () => selectElement(targetZ));
  return btn;
}

/** Rende la tavola periodica completa nel contenitore dato, evidenziando l'elemento attivo. */
export function renderPeriodicTable(host: HTMLElement, activeZ: number | null): void {
  const grid = el('div', {
    class: 'grid gap-[3px]',
    style:
      'grid-template-columns:repeat(18,minmax(0,1fr));grid-auto-rows:1fr;min-width:640px;aspect-ratio:18/10',
    role: 'grid',
    'aria-label': t('ptable.title'),
  });

  for (const e of ELEMENTS) {
    const pos = mainPos(e) ?? fBlockPos(e);
    if (pos) grid.append(cell(e, pos, activeZ));
  }
  // Segnaposti che collegano la tavola principale alle serie f
  grid.append(placeholder('57–71', 57, { col: 3, row: 6 }));
  grid.append(placeholder('89–103', 89, { col: 3, row: 7 }));

  mount(host, grid);
}
