import { el, mount } from './dom';
import { sampleOrbital, subshellOrbitals, type OrbitalSample } from '../core/wavefunction';
import { t } from '../i18n';
import type { ElectronConfiguration } from '../core/types';

type Quality = 'low' | 'medium' | 'high';

const QUALITY_KEY = 'orbitalpro.cloudQuality';
const COUNTS: Record<Quality, number> = { low: 1500, medium: 5000, high: 14000 };
const CANVAS_SIZE: Record<Quality, number> = { low: 480, medium: 640, high: 800 };
const SUBSHELL_LETTER = ['s', 'p', 'd', 'f'];
const L_NUM: Record<string, number> = { s: 0, p: 1, d: 2, f: 3 };
const TILT = 0.5;
const tiltCos = Math.cos(TILT);
const tiltSin = Math.sin(TILT);

let host: HTMLElement | null = null;
let controlsHost: HTMLElement | null = null;
let config: ElectronConfiguration | null = null;
let currentZ: number | null = null;
let selN = 1;
let selL = 0;
let selIdx = 0;
let quality: Quality = readQuality();
let sample: OrbitalSample | null = null;
let cacheKey = '';
let canvas: HTMLCanvasElement | null = null;
let ctx: CanvasRenderingContext2D | null = null;
let rafId = 0;
let angle = 0;
let lastDraw = 0;

function detectQuality(): Quality {
  const cores = navigator.hardwareConcurrency || 4;
  const mem = (navigator as { deviceMemory?: number }).deviceMemory ?? 4;
  if (cores <= 4 || mem <= 4) return 'low';
  if (cores <= 8) return 'medium';
  return 'high';
}

function readQuality(): Quality {
  try {
    const s = localStorage.getItem(QUALITY_KEY);
    if (s === 'low' || s === 'medium' || s === 'high') return s;
  } catch {
    /* ignore */
  }
  return detectQuality();
}

function ensureSample(): void {
  const key = `${selN}-${selL}-${selIdx}-${quality}`;
  if (key === cacheKey && sample) return;
  sample = sampleOrbital(selN, selL, selIdx, COUNTS[quality]);
  cacheKey = key;
}

function draw(): void {
  if (!ctx || !canvas || !sample) return;
  const w = canvas.width;
  const h = canvas.height;
  const cx = w / 2;
  const cy = h / 2;
  const scale = (w / 2 - w * 0.07) / sample.extent;
  const ca = Math.cos(angle);
  const sa = Math.sin(angle);
  const pts = sample.points;
  const n = pts.length / 3;

  ctx.clearRect(0, 0, w, h);
  for (let i = 0; i < n; i++) {
    const x = pts[i * 3];
    const y = pts[i * 3 + 1];
    const z = pts[i * 3 + 2];
    const x1 = x * ca + z * sa;
    const z1 = -x * sa + z * ca;
    const y2 = y * tiltCos - z1 * tiltSin;
    const z2 = y * tiltSin + z1 * tiltCos;
    const sx = cx + x1 * scale;
    const sy = cy - y2 * scale;
    const depth = Math.max(0, Math.min(1, (z2 / sample.extent + 1) / 2));
    ctx.globalAlpha = 0.1 + depth * 0.65;
    ctx.fillStyle = depth > 0.66 ? '#e0f2fe' : '#38bdf8';
    const s = 0.6 + depth * 1.9;
    ctx.fillRect(sx - s / 2, sy - s / 2, s, s);
  }

  ctx.globalAlpha = 1;
  const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, w * 0.05);
  g.addColorStop(0, '#bfdbfe');
  g.addColorStop(1, 'rgba(30,58,138,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(cx, cy, w * 0.05, 0, Math.PI * 2);
  ctx.fill();
}

function loop(now: number): void {
  if (document.hidden) {
    rafId = requestAnimationFrame(loop);
    return;
  }
  const minDt = quality === 'high' ? 22 : 33;
  if (now - lastDraw >= minDt) {
    lastDraw = now;
    angle += quality === 'high' ? 0.006 : 0.008;
    draw();
  }
  rafId = requestAnimationFrame(loop);
}

function stopLoop(): void {
  if (rafId) cancelAnimationFrame(rafId);
  rafId = 0;
}

function startLoop(): void {
  stopLoop();
  draw(); // draw the first frame immediately (visible even before the loop ticks)
  // Low quality is a static cloud (lightest). Medium/High is an explicit opt-in to
  // the animated view, so it rotates regardless of the OS reduced-motion setting.
  if (quality === 'low') return;
  rafId = requestAnimationFrame(loop);
}

/** Stop the rotation loop (called when the cloud leaves the DOM). */
export function stopElectronCloud(): void {
  stopLoop();
}

/** The current cloud canvas, for the PNG export. */
export function getCloudCanvas(): HTMLCanvasElement | null {
  return canvas;
}

function chip(label: string, active: boolean, onClick: () => void): HTMLButtonElement {
  const b = el('button', {
    type: 'button',
    class: `rounded border px-2 py-0.5 font-mono text-[10px] transition-colors ${
      active ? 'border-accent bg-accent text-white' : 'border-lab-700 text-lab-muted hover:text-white'
    }`,
    'aria-pressed': active ? 'true' : 'false',
    text: label,
  }) as HTMLButtonElement;
  b.addEventListener('click', onClick);
  return b;
}

function refreshControls(): void {
  if (!controlsHost || !config) return;

  const subshells = config.display.map((s) => ({ n: s.n, l: L_NUM[s.l] ?? 0 }));
  const subshellRow = el(
    'div',
    { class: 'flex flex-wrap justify-center gap-1' },
    subshells.map((s) =>
      chip(`${s.n}${SUBSHELL_LETTER[s.l]}`, s.n === selN && s.l === selL, () => {
        selN = s.n;
        selL = s.l;
        selIdx = 0;
        ensureSample();
        refreshControls();
        startLoop();
      })
    )
  );

  const orbitalRow = el(
    'div',
    { class: 'flex flex-wrap justify-center gap-1' },
    subshellOrbitals(selL).map((o) =>
      chip(o.label, o.idx === selIdx, () => {
        selIdx = o.idx;
        ensureSample();
        refreshControls();
        startLoop();
      })
    )
  );

  const qualityRow = el('div', { class: 'flex flex-wrap items-center justify-center gap-1' }, [
    el('span', { class: 'mr-1 text-[9px] uppercase text-lab-muted', text: t('atom.quality') }),
    chip(t('atom.qualityLow'), quality === 'low', () => setQuality('low')),
    chip(t('atom.qualityMedium'), quality === 'medium', () => setQuality('medium')),
    chip(t('atom.qualityHigh'), quality === 'high', () => setQuality('high')),
  ]);

  mount(controlsHost, el('div', { class: 'space-y-1.5' }, [subshellRow, orbitalRow, qualityRow]));
}

function setQuality(q: Quality): void {
  quality = q;
  try {
    localStorage.setItem(QUALITY_KEY, q);
  } catch {
    /* ignore */
  }
  if (host && config) renderElectronCloud(host, config); // rebuild at the new canvas size
}

/** Render the electron-cloud view for the element's orbital (default: last-filled subshell). */
export function renderElectronCloud(target: HTMLElement, cfg: ElectronConfiguration): void {
  host = target;
  config = cfg;
  if (cfg.z !== currentZ) {
    currentZ = cfg.z;
    const last = cfg.fillOrder[cfg.fillOrder.length - 1];
    selN = last.n;
    selL = L_NUM[last.l] ?? 0;
    selIdx = 0;
    cacheKey = '';
  }

  const size = CANVAS_SIZE[quality];
  canvas = el('canvas', {
    width: String(size),
    height: String(size),
    class: 'mx-auto block h-auto w-full max-w-[340px]',
    role: 'img',
    'aria-label': t('atom.modeCloud'),
  }) as HTMLCanvasElement;
  ctx = canvas.getContext('2d');

  controlsHost = el('div', { class: 'mt-3 w-full' });
  const caption = el('p', {
    class: 'mt-2 max-w-[340px] text-center text-[10px] leading-tight text-lab-600',
    text: t('atom.cloudDisclaimer'),
  });

  mount(target, el('div', { class: 'flex w-full flex-col items-center' }, [canvas, controlsHost, caption]));

  ensureSample();
  refreshControls();
  startLoop();
}
