/**
 * Hydrogen-like atomic orbitals for the electron-cloud visualisation.
 *
 * Real spherical harmonics (l = 0..3) give the correct orbital shapes and nodal
 * planes (s, p, d, f); the hydrogenic radial function R_{n,l}(r) gives the radial
 * nodes and size. The full density |ψ|² = R² · Y² is sampled to produce a point
 * cloud. This is the standard hydrogen-like picture: shapes are qualitatively
 * element-independent and the radial scale is approximate for many-electron atoms.
 * Normalisation constants are dropped — sampling only needs the relative density.
 */

export interface OrbitalChoice {
  l: number;
  idx: number;
  label: string;
}

export interface OrbitalSample {
  /** Flat [x0,y0,z0, x1,y1,z1, ...] in Bohr-radius units. */
  points: Float32Array;
  /** Max |coordinate| among the points, for scaling to the canvas. */
  extent: number;
}

/** Real-orbital labels per subshell (cubic set), in a stable order. */
const ORBITAL_LABELS: Record<number, string[]> = {
  0: ['s'],
  1: ['p_z', 'p_x', 'p_y'],
  2: ['d_z²', 'd_xz', 'd_yz', 'd_x²−y²', 'd_xy'],
  3: ['f_z³', 'f_xz²', 'f_yz²', 'f_z(x²−y²)', 'f_xyz', 'f_x(x²−3y²)', 'f_y(3x²−y²)'],
};

export function subshellOrbitals(l: number): OrbitalChoice[] {
  return (ORBITAL_LABELS[l] ?? ['s']).map((label, idx) => ({ l, idx, label }));
}

/** Associated Laguerre polynomial L_k^alpha(x) by upward recurrence. */
function laguerre(k: number, alpha: number, x: number): number {
  if (k <= 0) return 1;
  let lPrev = 1;
  let l = 1 + alpha - x;
  for (let i = 1; i < k; i++) {
    const lNext = ((2 * i + 1 + alpha - x) * l - (i + alpha) * lPrev) / (i + 1);
    lPrev = l;
    l = lNext;
  }
  return l;
}

/** Hydrogenic radial function (up to normalisation), a0 = 1. */
export function radial(n: number, l: number, r: number): number {
  const rho = (2 * r) / n;
  return Math.exp(-rho / 2) * Math.pow(rho, l) * laguerre(n - l - 1, 2 * l + 1, rho);
}

/** Real angular function on a unit direction (x²+y²+z²=1), up to normalisation. */
export function angular(l: number, idx: number, x: number, y: number, z: number): number {
  switch (l) {
    case 0:
      return 1;
    case 1:
      return [z, x, y][idx] ?? z;
    case 2:
      return [3 * z * z - 1, x * z, y * z, x * x - y * y, x * y][idx] ?? 3 * z * z - 1;
    case 3:
      return (
        [
          z * (5 * z * z - 3),
          x * (5 * z * z - 1),
          y * (5 * z * z - 1),
          z * (x * x - y * y),
          x * y * z,
          x * (x * x - 3 * y * y),
          y * (3 * x * x - y * y),
        ][idx] ?? z * (5 * z * z - 3)
      );
    default:
      return 1;
  }
}

/** Relative probability density |ψ|² at a 3D point (drops normalisation). */
export function density(n: number, l: number, idx: number, x: number, y: number, z: number): number {
  const r = Math.sqrt(x * x + y * y + z * z);
  const rad = radial(n, l, r);
  if (r === 0) return l === 0 ? rad * rad : 0;
  const a = angular(l, idx, x / r, y / r, z / r);
  return rad * rad * a * a;
}

interface RadialCdf {
  rs: Float64Array;
  cdf: Float64Array;
}

/** Cumulative distribution of the radial probability r²R²(r). */
function buildRadialCdf(n: number, l: number): RadialCdf {
  const rMax = 2.5 * n * n + 15;
  const bins = 600;
  const dr = rMax / bins;
  const rs = new Float64Array(bins + 1);
  const cdf = new Float64Array(bins + 1);
  let acc = 0;
  for (let i = 0; i <= bins; i++) {
    const r = i * dr;
    const rad = radial(n, l, r);
    acc += rad * rad * r * r;
    rs[i] = r;
    cdf[i] = acc;
  }
  const norm = acc || 1;
  for (let i = 0; i <= bins; i++) cdf[i] /= norm;
  return { rs, cdf };
}

function sampleRadius(rc: RadialCdf): number {
  const u = Math.random();
  const { cdf, rs } = rc;
  let lo = 0;
  let hi = cdf.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (cdf[mid] < u) lo = mid + 1;
    else hi = mid;
  }
  return rs[lo];
}

function randomDirection(): { x: number; y: number; z: number } {
  const u = Math.random() * 2 - 1;
  const phi = Math.random() * Math.PI * 2;
  const s = Math.sqrt(Math.max(0, 1 - u * u));
  return { x: s * Math.cos(phi), y: s * Math.sin(phi), z: u };
}

/** Estimate the max |angular| over the sphere (for rejection sampling). */
function angularMax(l: number, idx: number): number {
  let m = 0;
  for (let i = 0; i < 4000; i++) {
    const d = randomDirection();
    const v = Math.abs(angular(l, idx, d.x, d.y, d.z));
    if (v > m) m = v;
  }
  return m * 1.05 || 1;
}

/** Sample `count` points with probability ∝ |ψ_{n,l,idx}|² (separable r × direction). */
export function sampleOrbital(n: number, l: number, idx: number, count: number): OrbitalSample {
  const rc = buildRadialCdf(n, l);
  const fmax2 = angularMax(l, idx) ** 2;
  const points = new Float32Array(count * 3);
  let extent = 1e-6;
  for (let i = 0; i < count; i++) {
    const r = sampleRadius(rc);
    let d = randomDirection();
    for (let tries = 0; tries < 100; tries++) {
      const a = angular(l, idx, d.x, d.y, d.z);
      if (a * a >= Math.random() * fmax2) break;
      d = randomDirection();
    }
    const x = r * d.x;
    const y = r * d.y;
    const z = r * d.z;
    points[i * 3] = x;
    points[i * 3 + 1] = y;
    points[i * 3 + 2] = z;
    const m = Math.max(Math.abs(x), Math.abs(y), Math.abs(z));
    if (m > extent) extent = m;
  }
  return { points, extent };
}
