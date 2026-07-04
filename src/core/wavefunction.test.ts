import { describe, expect, it } from 'vitest';
import { angular, density, radial, sampleOrbital, subshellOrbitals } from './wavefunction';

describe('real angular functions', () => {
  it('s is spherically symmetric (constant over directions)', () => {
    expect(angular(0, 0, 1, 0, 0)).toBe(1);
    expect(angular(0, 0, 0, 0, 1)).toBe(1);
    expect(angular(0, 0, 0.5, 0.5, 0.7071)).toBe(1);
  });

  it('p_z has a nodal plane at z = 0 and a maximum along z', () => {
    expect(angular(1, 0, 1, 0, 0)).toBeCloseTo(0, 10); // on the xy-plane
    expect(angular(1, 0, 0, 1, 0)).toBeCloseTo(0, 10);
    expect(Math.abs(angular(1, 0, 0, 0, 1))).toBeGreaterThan(0.9); // along z
  });

  it('d_z² is positive along z and negative in the xy-plane', () => {
    expect(angular(2, 0, 0, 0, 1)).toBeGreaterThan(0); // 3-1 = 2
    expect(angular(2, 0, 1, 0, 0)).toBeLessThan(0); // -1
  });
});

describe('hydrogenic radial function', () => {
  it('2s has one radial node (sign change), 1s has none', () => {
    // 1s is single-signed and positive near the origin
    expect(radial(1, 0, 0.1)).toBeGreaterThan(0);
    expect(radial(1, 0, 5)).toBeGreaterThan(0);
    // 2s changes sign (a radial node exists between r=1 and r=3)
    expect(Math.sign(radial(2, 0, 0.5)) !== Math.sign(radial(2, 0, 3))).toBe(true);
  });

  it('produces finite values across the range', () => {
    for (let n = 1; n <= 7; n++) {
      for (let l = 0; l < n && l <= 3; l++) {
        for (let r = 0; r <= 120; r += 7) {
          expect(Number.isFinite(radial(n, l, r))).toBe(true);
        }
      }
    }
  });
});

describe('density and sampling', () => {
  it('density is zero on the p_z node and positive off it', () => {
    expect(density(2, 1, 0, 1, 0, 0)).toBeCloseTo(0, 8); // xy-plane node
    expect(density(2, 1, 0, 0, 0, 1)).toBeGreaterThan(0);
  });

  it('sampleOrbital returns the requested number of finite points', () => {
    const { points, extent } = sampleOrbital(3, 2, 0, 1200);
    expect(points.length).toBe(1200 * 3);
    expect(extent).toBeGreaterThan(0);
    expect([...points].every(Number.isFinite)).toBe(true);
  });

  it('lists the correct number of real orbitals per subshell', () => {
    expect(subshellOrbitals(0)).toHaveLength(1);
    expect(subshellOrbitals(1)).toHaveLength(3);
    expect(subshellOrbitals(2)).toHaveLength(5);
    expect(subshellOrbitals(3)).toHaveLength(7);
  });
});
