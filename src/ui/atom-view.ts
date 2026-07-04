import type { ElectronConfiguration } from '../core/types';

const SVG_NS = 'http://www.w3.org/2000/svg';

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

interface AtomOptions {
  dynamic: boolean;
  /** Forza il rendering statico (per lo snapshot PNG). */
  forceStatic?: boolean;
}

/**
 * Costruisce il modello di Bohr 2D come stringa SVG scalabile.
 * Le orbite ruotano solo se dynamic && !prefers-reduced-motion.
 */
export function buildAtomSvg(
  config: ElectronConfiguration,
  symbol: string,
  { dynamic, forceStatic = false }: AtomOptions
): string {
  const shells = config.shells;
  const maxShell = shells.length;
  const spacing = 34;
  const nucleusR = 18;
  const startRadius = 44;
  const size = (startRadius + Math.max(0, maxShell - 1) * spacing + 26) * 2;
  const c = size / 2;
  const animate = dynamic && !forceStatic && !prefersReducedMotion();

  const parts: string[] = [];
  parts.push(
    `<svg xmlns="${SVG_NS}" viewBox="0 0 ${size} ${size}" class="h-full w-full" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${symbol}">`
  );
  parts.push(
    `<defs><radialGradient id="nuc" cx="35%" cy="35%"><stop offset="0%" stop-color="#60a5fa"/><stop offset="100%" stop-color="#1e3a8a"/></radialGradient></defs>`
  );

  // Orbite + elettroni
  shells.forEach((count, i) => {
    if (count === 0) return;
    const r = startRadius + i * spacing;
    parts.push(
      `<circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="#262626" stroke-width="1.4"/>`
    );
    const electrons: string[] = [];
    const phase = i * (Math.PI / 5);
    for (let e = 0; e < count; e++) {
      const ang = (e / count) * Math.PI * 2 + phase;
      const x = c + Math.cos(ang) * r;
      const y = c + Math.sin(ang) * r;
      const fill = animate ? '#38bdf8' : '#ffffff';
      const stroke = animate ? '' : ' stroke="#3b82f6" stroke-width="1"';
      electrons.push(`<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="4"${stroke} fill="${fill}"/>`);
    }
    if (animate) {
      const dur = 6 + i * 3;
      parts.push(
        `<g><animateTransform attributeName="transform" type="rotate" from="0 ${c} ${c}" to="360 ${c} ${c}" dur="${dur}s" repeatCount="indefinite"/>${electrons.join('')}</g>`
      );
    } else {
      parts.push(`<g>${electrons.join('')}</g>`);
    }
  });

  // Nucleo
  parts.push(`<circle cx="${c}" cy="${c}" r="${nucleusR}" fill="url(#nuc)"/>`);
  parts.push(
    `<text x="${c}" y="${c}" dy="0.35em" text-anchor="middle" fill="#fff" font-family="'JetBrains Mono Variable', monospace" font-size="${nucleusR}" font-weight="700">${symbol}</text>`
  );
  parts.push('</svg>');
  return parts.join('');
}

export function renderAtom(
  target: HTMLElement,
  config: ElectronConfiguration,
  symbol: string,
  dynamic: boolean
): void {
  target.innerHTML = buildAtomSvg(config, symbol, { dynamic });
  const svg = target.firstElementChild;
  if (svg) svg.classList.add('animate-fade-in');
}
