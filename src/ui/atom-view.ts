import type { ElectronConfiguration } from '../core/types';

const SVG_NS = 'http://www.w3.org/2000/svg';

interface AtomOptions {
  dynamic: boolean;
}

/**
 * Build the 2D Bohr model as a scalable SVG string.
 * When dynamic, each electron shell group carries a CSS rotation animation
 * (transform-box: view-box centres the rotation on the nucleus). CSS keyframes
 * are reliable across browsers and start automatically on insertion.
 */
export function buildAtomSvg(
  config: ElectronConfiguration,
  symbol: string,
  { dynamic }: AtomOptions
): string {
  const shells = config.shells;
  const maxShell = shells.length;
  const spacing = 34;
  const nucleusR = 18;
  const startRadius = 44;
  const size = (startRadius + Math.max(0, maxShell - 1) * spacing + 26) * 2;
  const c = size / 2;

  const parts: string[] = [];
  parts.push(
    `<svg xmlns="${SVG_NS}" viewBox="0 0 ${size} ${size}" class="h-full w-full" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${symbol}">`
  );
  parts.push(
    `<defs><radialGradient id="nuc" cx="35%" cy="35%"><stop offset="0%" stop-color="#60a5fa"/><stop offset="100%" stop-color="#1e3a8a"/></radialGradient></defs>`
  );

  shells.forEach((count, i) => {
    if (count === 0) return;
    const r = startRadius + i * spacing;
    parts.push(
      `<circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="#262626" stroke-width="1.4"/>`
    );
    const electrons: string[] = [];
    // Static mode: start every shell at the top (−90°) with equal spacing, so the
    // whole atom is mirror-symmetric about the vertical axis. Dynamic mode keeps a
    // small per-shell stagger so rotating shells stay visually distinct.
    const phase = dynamic ? i * (Math.PI / 5) : -Math.PI / 2;
    for (let e = 0; e < count; e++) {
      const ang = (e / count) * Math.PI * 2 + phase;
      const x = c + Math.cos(ang) * r;
      const y = c + Math.sin(ang) * r;
      const fill = dynamic ? '#38bdf8' : '#ffffff';
      const stroke = dynamic ? '' : ' stroke="#3b82f6" stroke-width="1"';
      electrons.push(
        `<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="4"${stroke} fill="${fill}"/>`
      );
    }
    if (dynamic) {
      const duration = 7 + i * 2.5;
      const reverse = i % 2 === 1 ? ' reverse' : '';
      const style = `transform-box:view-box;transform-origin:center;animation:orbit-rotate ${duration}s linear infinite${reverse}`;
      parts.push(`<g class="orbit-shell" style="${style}">${electrons.join('')}</g>`);
    } else {
      parts.push(`<g class="orbit-shell">${electrons.join('')}</g>`);
    }
  });

  parts.push(`<circle cx="${c}" cy="${c}" r="${nucleusR}" fill="url(#nuc)"/>`);
  parts.push(
    `<text x="${c}" y="${c}" dy="0.35em" text-anchor="middle" fill="#fff" font-family="'JetBrains Mono Variable', monospace" font-size="${nucleusR}" font-weight="700">${symbol}</text>`
  );
  parts.push('</svg>');
  return parts.join('');
}

/** Render the atom into `target`. Electron rotation (when dynamic) is driven by CSS. */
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
