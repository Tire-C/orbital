import { el, mount } from './dom';
import { orbitalBoxes } from '../core/orbital';
import type { ElectronConfiguration, SubshellLetter } from '../core/types';
import { t } from '../i18n';

function arrowText(box: { up: boolean; down: boolean }): string {
  if (box.up && box.down) return '↑↓';
  if (box.up) return '↑';
  return '';
}

function subshellRow(
  n: number,
  l: SubshellLetter,
  electrons: number,
  isValence: boolean
): HTMLElement {
  const boxes = orbitalBoxes(l, electrons);
  return el('div', { class: 'flex items-center gap-3' }, [
    el('span', {
      class: `w-10 shrink-0 font-mono text-sm font-bold ${isValence ? 'text-valence' : 'text-accent'}`,
      text: `${n}${l}`,
    }),
    el(
      'div',
      { class: 'flex gap-1' },
      boxes.map((b) =>
        el('div', {
          class: `flex h-7 w-7 items-center justify-center rounded border font-mono text-xs ${
            b.up || b.down
              ? isValence
                ? 'border-valence/50 bg-valence/10 text-valence'
                : 'border-accent/40 bg-accent/10 text-accent'
              : 'border-lab-700 bg-lab-900 text-lab-700'
          }`,
          text: arrowText(b),
        })
      )
    ),
  ]);
}

function shapePaths(l: SubshellLetter, gid: string): string {
  const f = `fill="url(#${gid})"`;
  switch (l) {
    case 's':
      return `<circle cx="24" cy="24" r="15" ${f}/>`;
    case 'p':
      return `<g ${f}><ellipse cx="24" cy="13" rx="8" ry="11"/><ellipse cx="24" cy="35" rx="8" ry="11"/></g>`;
    case 'd':
      return `<g ${f}><ellipse cx="24" cy="24" rx="7" ry="13" transform="rotate(45 24 24)"/><ellipse cx="24" cy="24" rx="7" ry="13" transform="rotate(-45 24 24)"/></g>`;
    case 'f':
      return `<g ${f}><ellipse cx="24" cy="24" rx="6" ry="12"/><ellipse cx="24" cy="24" rx="6" ry="12" transform="rotate(60 24 24)"/><ellipse cx="24" cy="24" rx="6" ry="12" transform="rotate(120 24 24)"/></g>`;
  }
}

function shapeCard(l: SubshellLetter, label: string, present: boolean): HTMLElement {
  const color = present ? '#3b82f6' : '#404040';
  const gid = `og-${l}`; // unique per card to avoid document-wide id collisions
  return el('div', {
    class: `flex flex-col items-center gap-1 rounded-lg border p-3 ${
      present ? 'border-accent/40 bg-accent/5' : 'border-lab-800 opacity-50'
    }`,
    html: `<svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true"><defs><radialGradient id="${gid}" cx="40%" cy="40%"><stop offset="0%" stop-color="${color}"/><stop offset="100%" stop-color="${present ? '#1e3a8a' : '#171717'}"/></radialGradient></defs>${shapePaths(l, gid)}</svg><span class="mt-1 text-center text-[10px] text-lab-muted">${label}</span>`,
  });
}

/** Render the orbital box diagram (Hund) and the s/p/d/f shape gallery. */
export function renderOrbitals(host: HTMLElement, config: ElectronConfiguration): void {
  const rows = config.display.map((s) =>
    subshellRow(s.n, s.l, s.electrons, s.n === config.valenceShellN)
  );
  const presentLetters = new Set(config.display.map((s) => s.l));

  const diagram = el('div', {}, [
    el('h4', {
      class: 'mb-3 text-xs font-bold uppercase tracking-wide text-white',
      text: t('orbitals.diagram'),
    }),
    el('div', { class: 'flex flex-col gap-2' }, rows),
    el('p', { class: 'mt-3 text-[11px] leading-relaxed text-lab-muted', text: t('orbitals.hundNote') }),
  ]);

  const shapes = el('div', {}, [
    el('h4', {
      class: 'mb-3 text-xs font-bold uppercase tracking-wide text-white',
      text: t('orbitals.shapes'),
    }),
    el('div', { class: 'grid grid-cols-4 gap-2' }, [
      shapeCard('s', t('orbitals.shapeS'), presentLetters.has('s')),
      shapeCard('p', t('orbitals.shapeP'), presentLetters.has('p')),
      shapeCard('d', t('orbitals.shapeD'), presentLetters.has('d')),
      shapeCard('f', t('orbitals.shapeF'), presentLetters.has('f')),
    ]),
  ]);

  mount(host, el('div', { class: 'grid gap-6 lg:grid-cols-2' }, [diagram, shapes]));
}
