import { el, mount } from './dom';
import { ELEMENTS } from '../core/elements';
import { getElementData } from '../core/element-data';
import { categoryColor } from './category';
import { elementName, t } from '../i18n';
import { selectElement } from './state';
import type { ChemElement } from '../core/types';

type TrendMode = 'category' | 'electronegativity' | 'ionization' | 'mass';

interface Pos {
  col: number;
  row: number;
}

let host: HTMLElement | null = null;
let activeZ: number | null = null;
let trend: TrendMode = 'category';

/** Position in the main grid (18 columns). null = f-block element (separate rows). */
function mainPos(e: ChemElement): Pos | null {
  if (e.z === 1) return { col: 1, row: 1 };
  if (e.z === 2) return { col: 18, row: 1 };
  if (e.group === null) return null;
  return { col: e.group, row: e.period };
}

/** Row 9 = lanthanides, row 10 = actinides; columns 3..17. */
function fBlockPos(e: ChemElement): Pos | null {
  if (e.z >= 57 && e.z <= 71) return { col: 3 + (e.z - 57), row: 9 };
  if (e.z >= 89 && e.z <= 103) return { col: 3 + (e.z - 89), row: 10 };
  return null;
}

function massNumber(mass: string): number {
  return Number(mass.replace(/[^\d.]/g, ''));
}

function trendValue(e: ChemElement, mode: TrendMode): number | null {
  if (mode === 'electronegativity') return e.electronegativity;
  if (mode === 'ionization') return getElementData(e.z).ionizationFirst;
  if (mode === 'mass') return massNumber(e.mass) || null;
  return null;
}

function trendRange(mode: TrendMode): { min: number; max: number } {
  let min = Infinity;
  let max = -Infinity;
  for (const e of ELEMENTS) {
    const v = trendValue(e, mode);
    if (v === null) continue;
    if (v < min) min = v;
    if (v > max) max = v;
  }
  return { min, max };
}

/** Blue (low) → amber (high) heatmap colour. */
function heatColor(norm: number): string {
  const hue = 210 - Math.max(0, Math.min(1, norm)) * 170;
  return `hsl(${hue}, 72%, 55%)`;
}

function cellColor(e: ChemElement, range: { min: number; max: number }): string {
  if (trend === 'category') return categoryColor(e.category);
  const v = trendValue(e, trend);
  if (v === null || !isFinite(range.min) || range.max === range.min) return '#404040';
  return heatColor((v - range.min) / (range.max - range.min));
}

/** Neighbouring atomic number for keyboard navigation, or null. */
function neighbor(z: number, dir: 'left' | 'right' | 'up' | 'down'): number | null {
  if (dir === 'left') return z > 1 ? z - 1 : null;
  if (dir === 'right') return z < 118 ? z + 1 : null;
  const e = ELEMENTS[z - 1];
  if (e.group === null) return null;
  const targetPeriod = e.period + (dir === 'down' ? 1 : -1);
  const found = ELEMENTS.find((o) => o.group === e.group && o.period === targetPeriod);
  return found ? found.z : null;
}

function cell(e: ChemElement, pos: Pos, range: { min: number; max: number }): HTMLElement {
  const color = cellColor(e, range);
  const active = e.z === activeZ;
  const btn = el('button', {
    type: 'button',
    class:
      'group relative flex flex-col items-center justify-center rounded-[5px] border bg-lab-900/70 transition-all hover:z-10 hover:scale-[1.15] hover:shadow-lg',
    style: `grid-column:${pos.col};grid-row:${pos.row};border-color:color-mix(in srgb, ${color} ${
      active ? '100%' : '38%'
    }, transparent);${active ? `box-shadow:0 0 0 2px ${color};` : ''}`,
    'data-z': String(e.z),
    tabindex: active ? '0' : '-1',
    'aria-label': t('ptable.selectAria', { name: elementName(e.z), z: e.z }),
    'aria-pressed': active ? 'true' : 'false',
  });
  btn.append(
    el('span', { class: 'absolute left-[3px] top-[1px] font-mono text-[7px] text-lab-muted', text: String(e.z) }),
    el('span', {
      class: 'font-mono text-[11px] font-bold leading-none sm:text-sm',
      style: `color:${trend === 'category' ? color : '#fff'}`,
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
    tabindex: '-1',
    text: label,
  });
  btn.addEventListener('click', () => selectElement(targetZ));
  return btn;
}

function modeButton(mode: TrendMode, label: string): HTMLButtonElement {
  const b = el('button', {
    type: 'button',
    class: `rounded-lg border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide transition-colors ${
      trend === mode ? 'border-accent bg-accent text-white' : 'border-lab-700 text-lab-muted hover:text-white'
    }`,
    'aria-pressed': trend === mode ? 'true' : 'false',
    text: label,
  }) as HTMLButtonElement;
  b.addEventListener('click', () => {
    trend = mode;
    draw();
  });
  return b;
}

function legend(): HTMLElement | null {
  if (trend === 'category') return null;
  return el('div', { class: 'mt-3 flex items-center gap-2' }, [
    el('span', { class: 'text-[10px] uppercase text-lab-muted', text: t('ptable.legendLow') }),
    el('div', {
      class: 'h-2 w-40 rounded-full',
      style: 'background:linear-gradient(90deg, hsl(210,72%,55%), hsl(125,72%,55%), hsl(40,72%,55%))',
    }),
    el('span', { class: 'text-[10px] uppercase text-lab-muted', text: t('ptable.legendHigh') }),
  ]);
}

function draw(): void {
  if (!host) return;
  const range = trendRange(trend);

  const grid = el('div', {
    class: 'grid gap-[3px]',
    style:
      'grid-template-columns:repeat(18,minmax(0,1fr));grid-auto-rows:1fr;min-width:640px;aspect-ratio:18/10',
    role: 'grid',
    'aria-label': t('ptable.title'),
  });

  for (const e of ELEMENTS) {
    const pos = mainPos(e) ?? fBlockPos(e);
    if (pos) grid.append(cell(e, pos, range));
  }
  grid.append(placeholder('57–71', 57, { col: 3, row: 6 }));
  grid.append(placeholder('89–103', 89, { col: 3, row: 7 }));

  // Keyboard navigation between cells (focus moves; Enter/Space selects natively).
  grid.addEventListener('keydown', (ev) => {
    const key = (ev as KeyboardEvent).key;
    const dir =
      key === 'ArrowLeft' ? 'left' : key === 'ArrowRight' ? 'right' : key === 'ArrowUp' ? 'up' : key === 'ArrowDown' ? 'down' : null;
    if (!dir) return;
    const focused = (ev.target as HTMLElement)?.closest<HTMLElement>('[data-z]');
    if (!focused) return;
    const z = Number(focused.dataset.z);
    const target = neighbor(z, dir);
    if (target === null) return;
    ev.preventDefault();
    grid.querySelector<HTMLElement>(`[data-z="${target}"]`)?.focus();
  });

  const selector = el('div', { class: 'mb-4 flex flex-wrap items-center gap-2' }, [
    el('span', { class: 'text-[10px] font-bold uppercase tracking-wide text-lab-muted', text: t('ptable.colorBy') }),
    modeButton('category', t('ptable.trendCategory')),
    modeButton('electronegativity', t('ptable.trendEN')),
    modeButton('ionization', t('ptable.trendIonization')),
    modeButton('mass', t('ptable.trendMass')),
  ]);

  const legendEl = legend();
  const children: HTMLElement[] = [selector, el('div', { class: 'overflow-x-auto' }, [grid])];
  if (legendEl) children.push(legendEl);
  mount(host, ...children);
}

/** Render the full periodic table with a trend-colouring selector and keyboard navigation. */
export function renderPeriodicTable(target: HTMLElement, active: number | null): void {
  host = target;
  activeZ = active;
  draw();
}
