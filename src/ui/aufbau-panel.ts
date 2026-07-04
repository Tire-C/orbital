import { el, mount } from './dom';
import { getConfiguration, getMadelungConfiguration } from '../core/configuration';
import { MADELUNG_ORDER, toSuperscript } from '../core/constants';
import { getElement } from '../core/elements';
import type { SubshellLetter } from '../core/types';
import { t } from '../i18n';

const L_COLS: SubshellLetter[] = ['s', 'p', 'd', 'f'];
const REDUCED = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let host: HTMLElement | null = null;
let currentZ: number | null = null;
let step = 0;
let timer: number | undefined;

/** Sottogusci del riempimento di Madelung (con conteggi) per l'elemento corrente. */
function sequence(z: number) {
  return getMadelungConfiguration(z);
}

function stopPlay(): void {
  window.clearInterval(timer);
  timer = undefined;
}

function diagram(z: number, total: number): HTMLElement {
  const seq = sequence(z);
  const maxN = Math.max(...seq.map((s) => s.n));
  const fillIndex = new Map<string, number>();
  seq.forEach((s, i) => fillIndex.set(`${s.n}${s.l}`, i));

  const grid = el('div', {
    class: 'grid gap-1.5',
    style: `grid-template-columns:repeat(4,minmax(0,1fr));`,
  });

  for (let n = 1; n <= maxN; n++) {
    for (const l of L_COLS) {
      const key = `${n}${l}`;
      const idx = fillIndex.get(key);
      const inOrder = MADELUNG_ORDER.some((o) => o.n === n && o.l === l);
      if (idx === undefined || !inOrder) {
        grid.append(el('div', { style: `grid-column:${L_COLS.indexOf(l) + 1};grid-row:${n}` }));
        continue;
      }
      const done = idx < total;
      const current = idx === total - 1;
      const sub = seq[idx];
      const box = el(
        'div',
        {
          class: `relative flex flex-col items-center justify-center rounded-md border px-2 py-1.5 transition-all ${
            current ? 'scale-105' : ''
          }`,
          style: `grid-column:${L_COLS.indexOf(l) + 1};grid-row:${n};${
            done
              ? current
                ? 'border-color:var(--color-valence);background:color-mix(in srgb,var(--color-valence) 15%,transparent)'
                : 'border-color:color-mix(in srgb,var(--color-accent) 55%,transparent);background:color-mix(in srgb,var(--color-accent) 12%,transparent)'
              : 'border-color:var(--color-lab-700);opacity:0.45'
          }`,
        },
        [
          el('span', {
            class: 'absolute right-1 top-0.5 font-mono text-[8px] text-lab-muted',
            text: String(idx + 1),
          }),
          el('span', {
            class: 'font-mono text-sm font-bold',
            style: done ? `color:${current ? 'var(--color-valence)' : 'var(--color-accent)'}` : 'color:var(--color-lab-muted)',
            text: key,
          }),
          el('span', {
            class: 'font-mono text-[9px] text-lab-muted',
            text: done ? `${sub.electrons} e⁻` : `·${sub.capacity}`,
          }),
        ]
      );
      grid.append(box);
    }
  }
  return grid;
}

function sequenceStrip(z: number, total: number): HTMLElement {
  const seq = sequence(z);
  const chips = seq.map((s, i) => {
    const done = i < total;
    return el('span', {
      class: `rounded px-1.5 py-0.5 font-mono text-xs transition-colors ${
        done ? 'text-white' : 'text-lab-700'
      }`,
      style: done
        ? i === total - 1
          ? 'background:color-mix(in srgb,var(--color-valence) 25%,transparent)'
          : 'background:color-mix(in srgb,var(--color-accent) 18%,transparent)'
        : '',
      text: `${s.n}${s.l}${toSuperscript(s.electrons)}`,
    });
  });
  return el('div', { class: 'flex flex-wrap gap-1' }, chips);
}

function exceptionNote(z: number): HTMLElement | null {
  const cfg = getConfiguration(z);
  if (!cfg.isException) return null;
  const e = getElement(z);
  const madelung = getMadelungConfiguration(z)
    .filter((s) => (cfg.nobleCore ? s : true))
    .map((s) => `${s.n}${s.l}${toSuperscript(s.electrons)}`);
  const actualStr = cfg.display.map((s) => `${s.n}${s.l}${toSuperscript(s.electrons)}`).join(' ');
  const madStr = madelung.join(' ');

  return el(
    'div',
    { class: 'mt-4 rounded-lg border border-amber-500/30 bg-amber-500/5 p-4' },
    [
      el('h4', {
        class: 'mb-1 text-xs font-bold uppercase tracking-wide text-amber-400',
        text: t('aufbau.exceptionTitle'),
      }),
      el('p', { class: 'mb-3 text-xs leading-relaxed text-lab-muted', text: t('aufbau.exceptionBody', { symbol: e.symbol }) }),
      el('div', { class: 'grid gap-2 text-xs sm:grid-cols-2' }, [
        el('div', { class: 'rounded border border-lab-700 bg-lab-950/50 p-2' }, [
          el('span', { class: 'block text-[10px] uppercase text-lab-muted', text: t('aufbau.madelung') }),
          el('span', { class: 'font-mono text-lab-muted line-through', text: madStr }),
        ]),
        el('div', { class: 'rounded border border-accent/30 bg-accent/5 p-2' }, [
          el('span', { class: 'block text-[10px] uppercase text-lab-muted', text: t('aufbau.actual') }),
          el('span', { class: 'font-mono text-accent', text: actualStr }),
        ]),
      ]),
    ]
  );
}

function controlBtn(label: string, onClick: () => void, disabled = false): HTMLButtonElement {
  const b = el('button', {
    type: 'button',
    class: 'btn-ghost rounded-lg px-3 py-1.5 text-xs font-bold uppercase tracking-wide',
    disabled,
  });
  b.textContent = label;
  b.addEventListener('click', onClick);
  return b;
}

function draw(): void {
  if (!host) return;
  if (currentZ === null) {
    mount(
      host,
      el('p', { class: 'py-8 text-center text-sm text-lab-muted', text: t('aufbau.pickPrompt') })
    );
    return;
  }
  const total = step;
  const seqLen = sequence(currentZ).length;

  const playing = timer !== undefined;
  const controls = el('div', { class: 'flex flex-wrap items-center gap-2' }, [
    controlBtn(t('aufbau.prev'), () => setStep(step - 1), step <= 1),
    controlBtn(playing ? t('aufbau.pause') : t('aufbau.play'), togglePlay),
    controlBtn(t('aufbau.next'), () => setStep(step + 1), step >= seqLen),
    el('span', {
      class: 'ml-auto font-mono text-xs text-lab-muted',
      text: t('aufbau.stepOf', { k: total, n: seqLen }),
    }),
  ]);

  const nodes: Array<HTMLElement | null> = [
    el('p', { class: 'mb-4 text-xs leading-relaxed text-lab-muted', text: t('aufbau.explain') }),
    controls,
    el('div', { class: 'mt-4 grid gap-4 lg:grid-cols-[auto_1fr]' }, [
      el('div', { class: 'mx-auto w-full max-w-[260px]' }, [diagram(currentZ, total)]),
      el('div', {}, [
        el('span', {
          class: 'mb-2 block text-[10px] font-bold uppercase tracking-wide text-lab-muted',
          text: t('aufbau.orderLabel'),
        }),
        sequenceStrip(currentZ, total),
      ]),
    ]),
    exceptionNote(currentZ),
  ];
  mount(host, ...nodes.filter((n): n is HTMLElement => n !== null));
}

function setStep(next: number): void {
  if (currentZ === null) return;
  const seqLen = sequence(currentZ).length;
  step = Math.max(1, Math.min(seqLen, next));
  draw();
}

function togglePlay(): void {
  if (currentZ === null) return;
  if (timer !== undefined) {
    stopPlay();
    draw();
    return;
  }
  const seqLen = sequence(currentZ).length;
  if (REDUCED()) {
    step = seqLen;
    draw();
    return;
  }
  step = 0;
  timer = window.setInterval(() => {
    step += 1;
    if (step >= seqLen) {
      step = seqLen;
      stopPlay();
    }
    draw();
  }, 420);
  draw();
}

/** Rende / aggiorna il pannello Aufbau per l'elemento selezionato (o il prompt se nullo). */
export function renderAufbau(target: HTMLElement, z: number | null): void {
  host = target;
  if (z !== currentZ) {
    stopPlay();
    currentZ = z;
    step = z === null ? 0 : sequence(z).length;
  }
  draw();
}
